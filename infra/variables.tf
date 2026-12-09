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