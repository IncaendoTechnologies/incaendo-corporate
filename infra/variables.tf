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

variable "alert_email" {
  description = "Email told about failed contact submissions (empty: none)"
  type        = string
  default     = ""
}

variable "enable_contact_email" {
  description = "Create the thank-you email pieces (queue, Lambda, table, SES). Needs email_from and ses_domain"
  type        = bool
  default     = false
}

variable "email_from" {
  description = "Sender of the thank-you email, on the verified SES domain"
  type        = string
  default     = ""
}

variable "email_reply_to" {
  description = "Reply-To address of the thank-you email (empty: none)"
  type        = string
  default     = ""
}

variable "ses_domain" {
  description = "Domain to verify in SES, for example incaendo.com"
  type        = string
  default     = ""
}

variable "email_delay_seconds" {
  description = "Seconds between the submission and the email (0 to 900)"
  type        = number
  default     = 60

  validation {
    condition     = var.email_delay_seconds >= 0 && var.email_delay_seconds <= 900
    error_message = "The delay must be between 0 and 900 seconds."
  }
}

variable "bot_check" {
  description = "Bot check in the form Lambda: off, or turnstile (needs turnstileSecret in the parameter)"
  type        = string
  default     = "off"

  validation {
    condition     = contains(["off", "turnstile"], var.bot_check)
    error_message = "bot_check must be off or turnstile."
  }
}

variable "email_once_per_hour" {
  description = "Mail one address at most once an hour (creates a small DynamoDB table). Off by default"
  type        = bool
  default     = false
}
