# Contact form through AWS Lambda

## Phase 1 (this setup): AWS only, no bot check, thank-you email

```
Browser -> CloudFront /api/contact -> Lambda (form) -> HubSpot (private token)
                                          |
                                          +-> SQS (delay) -> Lambda (email) -> SES
```

Phase 2 (later) adds a bot check and a per-visitor rate limit; the code for
Cloudflare Turnstile is already in place and switched on by two settings
(`bot_check = "turnstile"` and `PUBLIC_TURNSTILE_SITE_KEY`).

The website uses the Lambda route only when `PUBLIC_CONTACT_API_URL` is set at
build time. Without it the form posts directly to HubSpot, as before.

## What is in the repository

| Path                         | Purpose                                                            |
| ---------------------------- | ------------------------------------------------------------------ |
| `lambda/contact-form/src/`   | The two Lambda functions (form and email)                          |
| `lambda/contact-form/test/`  | `node --test lambda/contact-form/test/*.test.js`                   |
| `infra/contact_api.tf`       | Form Lambda, Function URL, alarm                                   |
| `infra/contact_email.tf`     | Queue, email Lambda, SES domain (only with `enable_contact_email`) |
| `src/scripts/contact-api.js` | Browser side of the protected route                                |

## AWS services created

Lambda (2), IAM roles, CloudWatch logs and alarm, SNS (alert email), SSM
Parameter Store (read only by the Lambda), SQS (queue and a parking queue),
SES (sender domain). CloudFront already exists and gains one `/api/contact`
route. No WAF, no DynamoDB (unless `email_once_per_hour = true`).

## Deploy (needs AWS credentials for the account, region ap-south-1)

1. **HubSpot:** create a new form with the properties `full_name`, `email`,
   `phone`, `project_details`; keep CAPTCHA **off**. Create a private app with
   the `forms` scope. Note the form ID and the token.
2. `cd infra && terraform init && terraform plan`. Read the plan: it must only
   add things, and must not remove anything (for example a web ACL added by
   hand in the console).
3. `terraform apply -var enable_contact_email=true -var email_from=info@incaendo.com -var ses_domain=incaendo.com -var alert_email=<address>`
   (confirm the subscription email AWS sends).
4. **DNS:** add the records printed as `ses_dkim_records`; wait until SES shows
   the domain as verified.
5. **SES:** request **production access**. In the sandbox mail goes only to
   verified addresses, 200 a day, 1 a second.
6. **Systems Manager > Parameter Store** (ap-south-1): create
   `/incaendo-web/contact-form`, type SecureString, tier Standard:

   ```json
   { "hubspotToken": "...", "hubspotFormId": "..." }
   ```

   Add `"hubspotPortalId"` and `"hubspotRegion"` only for another HubSpot
   account (testing).

7. **GitHub repository variable** `PUBLIC_CONTACT_API_URL` = `/api/contact`,
   then deploy the website.
8. **Test** on the deployed site with your own address: the lead appears in
   HubSpot and the email arrives after the delay.
9. Disable the old public HubSpot form
   (`f9e71662-d369-42b4-a9f4-15faf91bf131`), then confirm that posting to it
   fails. Until then, direct fake submissions are still possible.

Settings: `email_delay_seconds` (0 to 900, default 60), `email_reply_to`,
`email_once_per_hour` (off). Email wording: `lambda/contact-form/src/email-template.js`
(placeholder until approved).

## Phase 1 limits

No bot check and no per-visitor rate limit. Protection is the hidden field,
server-side validation, the private token, the fixed email text (never the
visitor's message), the SES sandbox cap until production access, and the
alarms. Anyone can still submit with a script; they can also make the form
send a thank-you to an address that is not theirs.

## Phase 2

`terraform apply -var bot_check=turnstile`, add `"turnstileSecret"` to the
parameter, set the GitHub variable `PUBLIC_TURNSTILE_SITE_KEY`, redeploy.

## Rollback

Delete the GitHub variable and redeploy (works while the old form is still
enabled). `terraform apply -var enable_contact_email=false` removes the email
pieces.

## Cost

Chosen to stay within free tiers at contact-form traffic; SES charges per
email. Free tiers are shared with the rest of the account; check current AWS
pricing.

## Before launch

- Approve the email wording.
- If Cloudflare Turnstile is turned on, mention it in the Privacy Policy.
