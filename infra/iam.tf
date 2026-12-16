resource "aws_iam_user" "deploy" {
  name = "incaendo-web-deploy"
}

resource "aws_iam_policy" "deploy" {
  name        = "incaendo-web-deploy-policy"
  description = "Minimal permissions for CI/CD to deploy the Incaendo website"
  policy      = data.aws_iam_policy_document.deploy.json
}

data "aws_iam_policy_document" "deploy" {
  statement {
    sid    = "S3Sync"
    effect = "Allow"

    actions = [
      "s3:PutObject",
      "s3:GetObject",
      "s3:DeleteObject",
      "s3:ListBucket",
    ]

    resources = [
      aws_s3_bucket.website.arn,
      "${aws_s3_bucket.website.arn}/*",
    ]
  }

  statement {
    sid    = "CloudFrontInvalidate"
    effect = "Allow"

    actions = [
      "cloudfront:CreateInvalidation",
      "cloudfront:GetInvalidation",
    ]

    resources = [aws_cloudfront_distribution.website.arn]
  }
}

resource "aws_iam_user_policy_attachment" "deploy" {
  user       = aws_iam_user.deploy.name
  policy_arn = aws_iam_policy.deploy.arn
}

resource "aws_iam_policy" "deploy_lambda" {
  name        = "incaendo-web-deploy-lambda-policy"
  description = "Permissions for CI/CD to update Lambda function code"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid    = "LambdaUpdate"
      Effect = "Allow"
      Action = [
        "lambda:UpdateFunctionCode",
        "lambda:GetFunction",
      ]
      Resource = [
        aws_lambda_function.ingest_lead.arn,
        aws_lambda_function.send_follow_up.arn,
      ]
    }]
  })
}

resource "aws_iam_user_policy_attachment" "deploy_lambda" {
  user       = aws_iam_user.deploy.name
  policy_arn = aws_iam_policy.deploy_lambda.arn
}
