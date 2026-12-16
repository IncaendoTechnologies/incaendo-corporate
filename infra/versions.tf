terraform {
  required_version = ">= 1.5"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    archive = {
      source  = "hashicorp/archive"
      version = "~> 2.0"
    }
  }

  backend "s3" {
    bucket  = "incaendo-terraform-state"
    key     = "incaendo-web/terraform.tfstate"
    region  = "ap-south-1"
    encrypt = true
  }
}
