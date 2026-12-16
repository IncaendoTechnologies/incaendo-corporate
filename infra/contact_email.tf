# Thank-you email after a contact submission:
#   form Lambda -> SQS (delay) -> email Lambda -> SES
# Everything here is created only when enable_contact_email is true.

locals {
  email_name = "${local.contact_api_name}-email"
}

# Messages that failed three times are parked here instead of being lost.
resource "aws_sqs_queue" "contact_email_dlq" {
  count                     = local.email_enabled ? 1 : 0
  name                      = "${local.email_name}-dlq"
  message_retention_seconds = 1209600
  sqs_managed_sse_enabled   = true
}

resource "aws_sqs_queue" "contact_email" {
  count = local.email_enabled ? 1 : 0
  name  = local.email_name

  # Longer than the email Lambda's timeout, so a message is not handed out twice.
  visibility_timeout_seconds = 180
  message_retention_seconds  = 86400
  sqs_managed_sse_enabled    = true

  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.contact_email_dlq[0].arn
    maxReceiveCount     = 3
  })
}

# One row per address mailed recently; DynamoDB deletes old rows by itself.
# Provisioned at the smallest size, which stays inside the always-free tier.
resource "aws_dynamodb_table" "contact_email" {
  count          = local.email_enabled && var.email_once_per_hour ? 1 : 0
  name           = local.email_name
  billing_mode   = "PROVISIONED"
  read_capacity  = 1
  write_capacity = 1
  hash_key       = "pk"

  attribute {
    name = "pk"
    type = "S"
  }

  ttl {
    attribute_name = "expiresAt"
    enabled        = true
  }
}

# The sending domain. Add the DKIM records from the outputs to the DNS.
resource "aws_sesv2_email_identity" "domain" {
  count          = local.email_enabled ? 1 : 0
  email_identity = var.ses_domain
}

resource "aws_cloudwatch_log_group" "contact_email" {
  count             = local.email_enabled ? 1 : 0
  name              = "/aws/lambda/${local.email_name}"
  retention_in_days = 30
}

# Same alarm as the form: a failed email is raised on the first one.
resource "aws_cloudwatch_log_metric_filter" "contact_email_failures" {
  count          = local.email_enabled ? 1 : 0
  name           = "${local.email_name}-failures"
  log_group_name = aws_cloudwatch_log_group.contact_email[0].name
  pattern        = "\"email failed\""

  metric_transformation {
    name      = "ContactSubmissionFailures"
    namespace = "IncaendoWeb"
    value     = "1"
  }
}

resource "aws_iam_role" "contact_email" {
  count = local.email_enabled ? 1 : 0
  name  = local.email_name

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Action    = "sts:AssumeRole"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy" "contact_email" {
  count = local.email_enabled ? 1 : 0
  name  = local.email_name
  role  = aws_iam_role.contact_email[0].id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = ["sqs:ReceiveMessage", "sqs:DeleteMessage", "sqs:GetQueueAttributes"]
        Resource = aws_sqs_queue.contact_email[0].arn
      },
      {
        Effect   = "Allow"
        Action   = "ses:SendEmail"
        Resource = aws_sesv2_email_identity.domain[0].arn
      },
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "${aws_cloudwatch_log_group.contact_email[0].arn}:*"
      },
    ]
  })
}

resource "aws_lambda_function" "contact_email" {
  count            = local.email_enabled ? 1 : 0
  function_name    = local.email_name
  role             = aws_iam_role.contact_email[0].arn
  runtime          = "nodejs22.x"
  handler          = "lambda/contact-form/src/email.handler"
  filename         = data.archive_file.contact_api.output_path
  source_code_hash = data.archive_file.contact_api.output_base64sha256
  memory_size      = 128
  timeout          = 30

  environment {
    variables = {
      EMAIL_FROM     = var.email_from
      EMAIL_REPLY_TO = var.email_reply_to
    }
  }

  lifecycle {
    precondition {
      condition     = var.email_from != "" && var.ses_domain != ""
      error_message = "email_from and ses_domain are required when enable_contact_email is true."
    }
  }

  depends_on = [aws_cloudwatch_log_group.contact_email]
}

resource "aws_lambda_event_source_mapping" "contact_email" {
  count                   = local.email_enabled ? 1 : 0
  event_source_arn        = aws_sqs_queue.contact_email[0].arn
  function_name           = aws_lambda_function.contact_email[0].arn
  batch_size              = 5
  function_response_types = ["ReportBatchItemFailures"]
}

# Any message in the parked queue means an email was not sent.
resource "aws_cloudwatch_metric_alarm" "contact_email_parked" {
  count               = local.email_enabled ? 1 : 0
  alarm_name          = "${local.email_name}-parked"
  namespace           = "AWS/SQS"
  metric_name         = "ApproximateNumberOfMessagesVisible"
  statistic           = "Maximum"
  period              = 300
  evaluation_periods  = 1
  threshold           = 1
  comparison_operator = "GreaterThanOrEqualToThreshold"
  treat_missing_data  = "notBreaching"
  alarm_actions       = [aws_sns_topic.contact_alerts.arn]

  dimensions = {
    QueueName = aws_sqs_queue.contact_email_dlq[0].name
  }
}
