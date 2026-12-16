resource "aws_sqs_queue" "lead_follow_up_dlq" {
  name                      = "incaendo-lead-follow-up-dlq"
  message_retention_seconds = 172800 # 2 days
}

resource "aws_sqs_queue" "lead_follow_up" {
  name                       = "incaendo-lead-follow-up"
  message_retention_seconds  = 172800 # 2 days — flush unprocessed messages
  visibility_timeout_seconds = 90
  receive_wait_time_seconds  = 0

  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.lead_follow_up_dlq.arn
    maxReceiveCount     = 5
  })
}
