# SSM Parameter Store placeholders for secrets.
#
# Terraform creates the parameters with dummy values. Set the real values
# manually via the AWS console or CLI — they are never stored in code or
# in Terraform state:
#
#   aws ssm put-parameter \
#     --name "/incaendo-web/production/turnstile-secret-key" \
#     --type SecureString \
#     --value "YOUR_TURNSTILE_SECRET" \
#     --overwrite
#
#   aws ssm put-parameter \
#     --name "/incaendo-web/production/hubspot-api-key" \
#     --type SecureString \
#     --value "YOUR_HUBSPOT_PRIVATE_APP_TOKEN" \
#     --overwrite

resource "aws_ssm_parameter" "turnstile_secret_key" {
  name  = "/incaendo-web/production/turnstile-secret-key"
  type  = "SecureString"
  value = "PLACEHOLDER"

  lifecycle {
    ignore_changes = [value]
  }
}

resource "aws_ssm_parameter" "hubspot_api_key" {
  name  = "/incaendo-web/production/hubspot-api-key"
  type  = "SecureString"
  value = "PLACEHOLDER"

  lifecycle {
    ignore_changes = [value]
  }
}
