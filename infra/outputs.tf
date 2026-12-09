output "s3_bucket_name" {
  description = "Name of the S3 bucket hosting the website"
  value       = aws_s3_bucket.website.id
}

output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID (used by GitHub Actions for cache invalidation)"
  value       = aws_cloudfront_distribution.website.id
}

output "cloudfront_domain_name" {
  description = "CloudFront domain name — add as CNAME for www.incaendo.com in GoDaddy"
  value       = aws_cloudfront_distribution.website.domain_name
}

output "acm_validation_records" {
  description = "DNS records to add in GoDaddy for certificate validation"
  value = {
    for dvo in aws_acm_certificate.website.domain_validation_options : dvo.domain_name => {
      type  = dvo.resource_record_type
      name  = dvo.resource_record_name
      value = dvo.resource_record_value
    }
  }
}

output "deploy_user" {
  description = "IAM user for CI/CD deployments"
  value       = aws_iam_user.deploy.name
}

output "godaddy_dns_instructions" {
  description = "DNS records to add in GoDaddy after deployment"
  value       = "Add CNAME: www.incaendo.com -> ${aws_cloudfront_distribution.website.domain_name} | Set up domain forwarding: incaendo.com -> https://www.incaendo.com (301 redirect)"
}
