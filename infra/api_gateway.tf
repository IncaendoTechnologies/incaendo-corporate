# -----------------------------------------------------------------------------
# REST API for lead submissions
# -----------------------------------------------------------------------------

resource "aws_api_gateway_rest_api" "leads" {
  name        = "incaendo-leads-api"
  description = "Lead submission endpoint for the Incaendo website contact form"

  endpoint_configuration {
    types = ["REGIONAL"]
  }
}

resource "aws_api_gateway_resource" "leads" {
  rest_api_id = aws_api_gateway_rest_api.leads.id
  parent_id   = aws_api_gateway_rest_api.leads.root_resource_id
  path_part   = "leads"
}

# -----------------------------------------------------------------------------
# POST /leads -> ingest-lead Lambda
# -----------------------------------------------------------------------------

resource "aws_api_gateway_request_validator" "body" {
  rest_api_id                 = aws_api_gateway_rest_api.leads.id
  name                        = "validate-body"
  validate_request_body       = true
  validate_request_parameters = false
}

resource "aws_api_gateway_model" "lead" {
  rest_api_id  = aws_api_gateway_rest_api.leads.id
  name         = "LeadSubmission"
  content_type = "application/json"

  schema = jsonencode({
    "$schema" = "http://json-schema.org/draft-04/schema#"
    type      = "object"
    required  = ["name", "email", "phone", "turnstileToken"]
    properties = {
      name           = { type = "string", minLength = 2, maxLength = 80 }
      email          = { type = "string", maxLength = 254 }
      phone          = { type = "string", maxLength = 40 }
      message        = { type = "string", maxLength = 3000 }
      website        = { type = "string", maxLength = 200 }
      turnstileToken = { type = "string", maxLength = 4096 }
    }
    additionalProperties = false
  })
}

resource "aws_api_gateway_method" "leads_post" {
  rest_api_id          = aws_api_gateway_rest_api.leads.id
  resource_id          = aws_api_gateway_resource.leads.id
  http_method          = "POST"
  authorization        = "NONE"
  request_validator_id = aws_api_gateway_request_validator.body.id

  request_models = {
    "application/json" = aws_api_gateway_model.lead.name
  }
}

resource "aws_api_gateway_integration" "leads_post" {
  rest_api_id             = aws_api_gateway_rest_api.leads.id
  resource_id             = aws_api_gateway_resource.leads.id
  http_method             = aws_api_gateway_method.leads_post.http_method
  integration_http_method = "POST"
  type                    = "AWS_PROXY"
  uri                     = aws_lambda_function.ingest_lead.invoke_arn
}

resource "aws_lambda_permission" "api_gateway" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.ingest_lead.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_api_gateway_rest_api.leads.execution_arn}/*/*"
}

# -----------------------------------------------------------------------------
# OPTIONS /leads (CORS preflight)
# -----------------------------------------------------------------------------

resource "aws_api_gateway_method" "leads_options" {
  rest_api_id   = aws_api_gateway_rest_api.leads.id
  resource_id   = aws_api_gateway_resource.leads.id
  http_method   = "OPTIONS"
  authorization = "NONE"
}

resource "aws_api_gateway_integration" "leads_options" {
  rest_api_id = aws_api_gateway_rest_api.leads.id
  resource_id = aws_api_gateway_resource.leads.id
  http_method = aws_api_gateway_method.leads_options.http_method
  type        = "MOCK"

  request_templates = {
    "application/json" = "{\"statusCode\": 200}"
  }
}

resource "aws_api_gateway_method_response" "leads_options_200" {
  rest_api_id = aws_api_gateway_rest_api.leads.id
  resource_id = aws_api_gateway_resource.leads.id
  http_method = aws_api_gateway_method.leads_options.http_method
  status_code = "200"

  response_parameters = {
    "method.response.header.Access-Control-Allow-Origin"  = true
    "method.response.header.Access-Control-Allow-Methods" = true
    "method.response.header.Access-Control-Allow-Headers" = true
    "method.response.header.Access-Control-Max-Age"       = true
  }

  response_models = {
    "application/json" = "Empty"
  }
}

resource "aws_api_gateway_integration_response" "leads_options_200" {
  rest_api_id = aws_api_gateway_rest_api.leads.id
  resource_id = aws_api_gateway_resource.leads.id
  http_method = aws_api_gateway_method.leads_options.http_method
  status_code = aws_api_gateway_method_response.leads_options_200.status_code

  response_parameters = {
    "method.response.header.Access-Control-Allow-Origin"  = "'https://www.incaendo.com'"
    "method.response.header.Access-Control-Allow-Methods" = "'POST,OPTIONS'"
    "method.response.header.Access-Control-Allow-Headers" = "'Content-Type'"
    "method.response.header.Access-Control-Max-Age"       = "'86400'"
  }
}

# -----------------------------------------------------------------------------
# Deployment + stage
# -----------------------------------------------------------------------------

resource "aws_api_gateway_deployment" "leads" {
  rest_api_id = aws_api_gateway_rest_api.leads.id

  triggers = {
    redeployment = sha1(jsonencode([
      aws_api_gateway_resource.leads.id,
      aws_api_gateway_method.leads_post.id,
      aws_api_gateway_integration.leads_post.id,
      aws_api_gateway_method.leads_options.id,
      aws_api_gateway_integration.leads_options.id,
      aws_api_gateway_request_validator.body.id,
      aws_api_gateway_model.lead.id,
    ]))
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_cloudwatch_log_group" "api_access" {
  name              = "/aws/apigateway/incaendo-leads-api"
  retention_in_days = 30
}

resource "aws_api_gateway_stage" "production" {
  deployment_id = aws_api_gateway_deployment.leads.id
  rest_api_id   = aws_api_gateway_rest_api.leads.id
  stage_name    = "production"

  access_log_settings {
    destination_arn = aws_cloudwatch_log_group.api_access.arn
    format = jsonencode({
      requestId      = "$context.requestId"
      ip             = "$context.identity.sourceIp"
      requestTime    = "$context.requestTime"
      httpMethod     = "$context.httpMethod"
      path           = "$context.path"
      status         = "$context.status"
      responseLength = "$context.responseLength"
      latency        = "$context.integrationLatency"
    })
  }
}

resource "aws_api_gateway_method_settings" "leads_throttle" {
  rest_api_id = aws_api_gateway_rest_api.leads.id
  stage_name  = aws_api_gateway_stage.production.stage_name
  method_path = "*/*"

  settings {
    throttling_burst_limit = 10
    throttling_rate_limit  = 5
    logging_level          = "ERROR"
  }
}

# -----------------------------------------------------------------------------
# API Gateway CloudWatch role (per-region account setting)
# -----------------------------------------------------------------------------

resource "aws_iam_role" "api_gateway_cloudwatch" {
  name = "incaendo-api-gateway-cloudwatch"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "apigateway.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy_attachment" "api_gateway_cloudwatch" {
  role       = aws_iam_role.api_gateway_cloudwatch.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonAPIGatewayPushToCloudWatchLogs"
}

resource "aws_api_gateway_account" "main" {
  cloudwatch_role_arn = aws_iam_role.api_gateway_cloudwatch.arn
}

# -----------------------------------------------------------------------------
# Custom domain: api.incaendo.com
# -----------------------------------------------------------------------------

resource "aws_acm_certificate" "api" {
  domain_name       = var.api_domain_name
  validation_method = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_api_gateway_domain_name" "api" {
  domain_name              = var.api_domain_name
  regional_certificate_arn = aws_acm_certificate.api.arn

  endpoint_configuration {
    types = ["REGIONAL"]
  }

  depends_on = [aws_acm_certificate.api]
}

resource "aws_api_gateway_base_path_mapping" "api" {
  api_id      = aws_api_gateway_rest_api.leads.id
  stage_name  = aws_api_gateway_stage.production.stage_name
  domain_name = aws_api_gateway_domain_name.api.domain_name
}
