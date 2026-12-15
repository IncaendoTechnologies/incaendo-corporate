# Contact form API: CloudFront /api/contact -> Lambda -> HubSpot.
# Setup steps: docs/contact-lambda-setup.md

locals {
  contact_api_name  = "incaendo-web-contact"
  contact_parameter = "/incaendo-web/contact-form"
  email_enabled     = var.enable_contact_email

  # Extra permissions for the form Lambda; empty while email is off.
  email_statements = concat(
    [for queue in aws_sqs_queue.contact_email : {
      Effect   = "Allow"
      Action   = "sqs:SendMessage"
      Resource = queue.arn
    }],
    [for table in aws_dynamodb_table.contact_email : {
      Effect   = "Allow"
      Action   = ["dynamodb:PutItem", "dynamodb:DeleteItem"]
      Resource = table.arn
    }],
  )
  contact_api_files = [
    "lambda/contact-form/src/config.js",
    "lambda/contact-form/src/email-template.js",
    "lambda/contact-form/src/email.js",
    "lambda/contact-form/src/handler.js",
    "lambda/contact-form/src/hubspot.js",
    "lambda/contact-form/src/notify.js",
    "lambda/contact-form/src/turnstile.js",
    "lambda/contact-form/src/validate.js",
    "src/scripts/hubspot-form.js",
  ]
}

data "archive_file" "contact_api" {
  type        = "zip"
  output_path = "${path.module}/.build/contact-api.zip"

  dynamic "source" {
    for_each = local.contact_api_files
    content {
      filename = source.value
      content  = file("${path.module}/../${source.value}")
    }
  }

  source {
    filename = "package.json"
    content  = jsonencode({ type = "module" })
  }
}

# The settings are a SecureString created by hand (see the setup guide), so the
# values never reach git or the Terraform state.
data "aws_caller_identity" "current" {}

resource "aws_iam_role" "contact_api" {
  name = local.contact_api_name

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Action    = "sts:AssumeRole"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy" "contact_api" {
  name = local.contact_api_name
  role = aws_iam_role.contact_api.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = concat([
      {
        Effect   = "Allow"
        Action   = "ssm:GetParameter"
        Resource = "arn:aws:ssm:${var.aws_region}:${data.aws_caller_identity.current.account_id}:parameter${local.contact_parameter}"
      },
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "${aws_cloudwatch_log_group.contact_api.arn}:*"
      },
      ],
      local.email_statements,
    )
  })
}

resource "aws_cloudwatch_log_group" "contact_api" {
  name              = "/aws/lambda/${local.contact_api_name}"
  retention_in_days = 30
}

resource "aws_lambda_function" "contact_api" {
  function_name    = local.contact_api_name
  role             = aws_iam_role.contact_api.arn
  runtime          = "nodejs22.x"
  handler          = "lambda/contact-form/src/handler.handler"
  filename         = data.archive_file.contact_api.output_path
  source_code_hash = data.archive_file.contact_api.output_base64sha256
  memory_size      = 256
  timeout          = 20

  environment {
    variables = merge(
      {
        CONFIG_PARAMETER = local.contact_parameter
        BOT_CHECK        = var.bot_check
      },
      local.email_enabled ? {
        EMAIL_QUEUE_URL     = aws_sqs_queue.contact_email[0].url
        EMAIL_DELAY_SECONDS = tostring(var.email_delay_seconds)
      } : {},
      local.email_enabled && var.email_once_per_hour ? {
        EMAIL_DEDUPE_TABLE = aws_dynamodb_table.contact_email[0].name
      } : {},
    )
  }

  depends_on = [aws_cloudwatch_log_group.contact_api]
}

# Function URL that only this CloudFront distribution may call.
resource "aws_lambda_function_url" "contact_api" {
  function_name      = aws_lambda_function.contact_api.function_name
  authorization_type = "AWS_IAM"
}

resource "aws_cloudfront_origin_access_control" "contact_api" {
  name                              = local.contact_api_name
  origin_access_control_origin_type = "lambda"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_lambda_permission" "contact_api_url" {
  statement_id  = "AllowCloudFrontUrl"
  action        = "lambda:InvokeFunctionUrl"
  function_name = aws_lambda_function.contact_api.function_name
  principal     = "cloudfront.amazonaws.com"
  source_arn    = aws_cloudfront_distribution.website.arn
}

resource "aws_lambda_permission" "contact_api_invoke" {
  statement_id  = "AllowCloudFrontInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.contact_api.function_name
  principal     = "cloudfront.amazonaws.com"
  source_arn    = aws_cloudfront_distribution.website.arn
}

resource "aws_cloudfront_function" "contact_viewer_ip" {
  name    = "incaendo-contact-viewer-ip"
  runtime = "cloudfront-js-2.0"
  publish = true
  code    = file("${path.module}/functions/contact-viewer-ip.js")
}

# A failed submission is a lost lead, so raise an alarm on the first one.
resource "aws_cloudwatch_log_metric_filter" "contact_failures" {
  name           = "${local.contact_api_name}-failures"
  log_group_name = aws_cloudwatch_log_group.contact_api.name
  pattern        = "?\"submission failed\" ?\"email queue failed\""

  metric_transformation {
    name      = "ContactSubmissionFailures"
    namespace = "IncaendoWeb"
    value     = "1"
  }
}

resource "aws_sns_topic" "contact_alerts" {
  name = "${local.contact_api_name}-alerts"
}

resource "aws_sns_topic_subscription" "contact_alerts" {
  count     = var.alert_email == "" ? 0 : 1
  topic_arn = aws_sns_topic.contact_alerts.arn
  protocol  = "email"
  endpoint  = var.alert_email
}

resource "aws_cloudwatch_metric_alarm" "contact_failures" {
  alarm_name          = "${local.contact_api_name}-failures"
  namespace           = "IncaendoWeb"
  metric_name         = "ContactSubmissionFailures"
  statistic           = "Sum"
  period              = 300
  evaluation_periods  = 1
  threshold           = 1
  comparison_operator = "GreaterThanOrEqualToThreshold"
  treat_missing_data  = "notBreaching"
  alarm_actions       = [aws_sns_topic.contact_alerts.arn]
}
