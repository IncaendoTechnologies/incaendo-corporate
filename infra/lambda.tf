data "aws_caller_identity" "current" {}

# -----------------------------------------------------------------------------
# IAM role shared by both lead-pipeline Lambda functions
# -----------------------------------------------------------------------------

resource "aws_iam_role" "lead_lambda" {
  name = "incaendo-lead-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy_attachment" "lead_lambda_basic" {
  role       = aws_iam_role.lead_lambda.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_policy" "lead_lambda" {
  name = "incaendo-lead-lambda-policy"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "SQSSend"
        Effect = "Allow"
        Action = ["sqs:SendMessage"]
        Resource = [aws_sqs_queue.lead_follow_up.arn]
      },
      {
        Sid    = "SQSConsume"
        Effect = "Allow"
        Action = [
          "sqs:ReceiveMessage",
          "sqs:DeleteMessage",
          "sqs:GetQueueAttributes",
        ]
        Resource = [aws_sqs_queue.lead_follow_up.arn]
      },
      {
        Sid    = "SSMRead"
        Effect = "Allow"
        Action = ["ssm:GetParameter"]
        Resource = [
          "arn:aws:ssm:${var.aws_region}:${data.aws_caller_identity.current.account_id}:parameter/incaendo-web/production/*"
        ]
      },
      {
        Sid    = "SESSend"
        Effect = "Allow"
        Action = ["ses:SendEmail"]
        Resource = ["*"]
        Condition = {
          StringEquals = {
            "ses:FromAddress" = var.ses_from_email
          }
        }
      },
    ]
  })
}

resource "aws_iam_role_policy_attachment" "lead_lambda_custom" {
  role       = aws_iam_role.lead_lambda.name
  policy_arn = aws_iam_policy.lead_lambda.arn
}

# -----------------------------------------------------------------------------
# ingest-lead Lambda
# -----------------------------------------------------------------------------

data "archive_file" "ingest_lead" {
  type        = "zip"
  source_dir  = "${path.module}/../lambda/ingest-lead"
  output_path = "${path.module}/.build/ingest-lead.zip"
}

resource "aws_lambda_function" "ingest_lead" {
  function_name    = "incaendo-ingest-lead"
  role             = aws_iam_role.lead_lambda.arn
  handler          = "index.handler"
  runtime          = "nodejs20.x"
  timeout          = 15
  memory_size      = 128
  filename                       = data.archive_file.ingest_lead.output_path
  source_code_hash               = data.archive_file.ingest_lead.output_base64sha256
  reserved_concurrent_executions = 10

  environment {
    variables = {
      SQS_QUEUE_URL            = aws_sqs_queue.lead_follow_up.url
      SSM_PREFIX               = "/incaendo-web/production"
      ALLOWED_ORIGIN           = "https://${var.domain_name}"
      FOLLOW_UP_DELAY_SECONDS  = "600"
    }
  }

  lifecycle {
    ignore_changes = [filename, source_code_hash]
  }
}

# -----------------------------------------------------------------------------
# send-follow-up Lambda
# -----------------------------------------------------------------------------

data "archive_file" "send_follow_up" {
  type        = "zip"
  source_dir  = "${path.module}/../lambda/send-follow-up"
  output_path = "${path.module}/.build/send-follow-up.zip"
}

resource "aws_lambda_function" "send_follow_up" {
  function_name                  = "incaendo-send-follow-up"
  role                           = aws_iam_role.lead_lambda.arn
  handler                        = "index.handler"
  runtime                        = "nodejs20.x"
  timeout                        = 15
  memory_size                    = 128
  filename                       = data.archive_file.send_follow_up.output_path
  source_code_hash               = data.archive_file.send_follow_up.output_base64sha256
  reserved_concurrent_executions = 5

  environment {
    variables = {
      SES_FROM_EMAIL = var.ses_from_email
      SES_FROM_NAME  = var.ses_from_name
    }
  }

  lifecycle {
    ignore_changes = [filename, source_code_hash]
  }
}

resource "aws_cloudwatch_log_group" "ingest_lead" {
  name              = "/aws/lambda/incaendo-ingest-lead"
  retention_in_days = 30
}

resource "aws_cloudwatch_log_group" "send_follow_up" {
  name              = "/aws/lambda/incaendo-send-follow-up"
  retention_in_days = 30
}

resource "aws_lambda_event_source_mapping" "send_follow_up_sqs" {
  event_source_arn = aws_sqs_queue.lead_follow_up.arn
  function_name    = aws_lambda_function.send_follow_up.arn
  batch_size       = 1
  enabled          = true
}
