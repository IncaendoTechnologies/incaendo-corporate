variable "aws_region" {
  description = "Primary AWS region for S3 bucket"
  type        = string
  default     = "ap-south-1"
}

variable "domain_name" {
  description = "Primary domain name (with www prefix)"
  type        = string
  default     = "www.incaendo.com"
}

variable "root_domain" {
  description = "Root domain used for certificate SANs"
  type        = string
  default     = "incaendo.com"
}

variable "s3_bucket_name" {
  description = "S3 bucket name for website content"
  type        = string
  default     = "incaendo-web-production"
}

variable "api_domain_name" {
  description = "Custom domain for the leads API (API Gateway)"
  type        = string
  default     = "api.incaendo.com"
}

variable "ses_from_email" {
  description = "Verified SES sender address for follow-up emails"
  type        = string
  default     = "hello@incaendo.com"
}

variable "ses_from_name" {
  description = "Display name for follow-up emails"
  type        = string
  default     = "Incaendo Technologies"
}
