# Contact form workflow and AWS services

How a contact form submission travels from the visitor to the thank-you email,
which AWS service does each job, and what it costs.

Setup and deploy steps: [`contact-lambda-setup.md`](contact-lambda-setup.md).

## 1. The flow, from form to thank-you email

```
Visitor fills the form and clicks Send
        |
        v
Browser checks the fields, sends the data to /api/contact
        |
        v
CloudFront ------------------> routes /api/contact to the form Lambda
        |
        v
Form Lambda (handler.js)
   1. request is a POST and small enough
   2. hidden "website" field empty (bot trap)
   3. fields valid (validate.js)
   4. [phase 2 only] bot check (turnstile.js)
   5. settings and token read from SSM (config.js)
   6. lead saved in HubSpot with a private token (hubspot.js)
   7. thank-you message put in SQS with a delay (notify.js)
   8. visitor gets "Inquiry sent" at once
        |
        |   (delay, 60 seconds by default)
        v
SQS queue ---------------> email Lambda (email.js)
        |
        v
SES -------------------> thank-you email to the visitor
```

Every error is written to CloudWatch; a failure raises an alarm and SNS sends
an email to the alert address.

### Step by step

| #   | What happens                                          | Who does it          | File                                        |
| --- | ----------------------------------------------------- | -------------------- | ------------------------------------------- |
| 1   | Visitor fills the form (page or pop-up)               | Browser              | `src/components/ContactForm.astro`          |
| 2   | Fields checked in the browser                         | Browser              | `src/components/ContactForm.astro`          |
| 3   | Data sent to `/api/contact`                           | Browser              | `src/scripts/contact-api.js`                |
| 4   | Request routed to the Lambda                          | CloudFront           | `infra/cloudfront.tf`                       |
| 5   | Request and body size checked                         | Form Lambda          | `lambda/contact-form/src/handler.js`        |
| 6   | Hidden-field bot trap checked                         | Form Lambda          | `lambda/contact-form/src/handler.js`        |
| 7   | Name, email, phone, message, consent checked again    | Form Lambda          | `lambda/contact-form/src/validate.js`       |
| 8   | HubSpot token and form ID read                        | Form Lambda + SSM    | `lambda/contact-form/src/config.js`         |
| 9   | Lead saved in HubSpot                                 | Form Lambda          | `lambda/contact-form/src/hubspot.js`        |
| 10  | Email request (name + email only) queued with a delay | Form Lambda + SQS    | `lambda/contact-form/src/notify.js`         |
| 11  | Visitor sees "Inquiry sent"                           | Browser              | `src/components/ContactForm.astro`          |
| 12  | After the delay the queue starts the email Lambda     | SQS                  | `infra/contact_email.tf`                    |
| 13  | Email written (fixed text, never the visitor message) | Email Lambda         | `lambda/contact-form/src/email-template.js` |
| 14  | Email sent                                            | Email Lambda + SES   | `lambda/contact-form/src/email.js`          |
| 15  | Failed email retried 3 times, then parked and alarmed | SQS, CloudWatch, SNS | `infra/contact_email.tf`                    |

If the email part fails, the lead is already saved and the visitor still sees
success.

## 2. AWS services: use, importance, how it works

| Service                 | What it does                           | Why we need it                                                          | How it works here                                                                              | Defined in                                                   |
| ----------------------- | -------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **CloudFront**          | Serves the website and routes requests | The website already uses it; one route lets the form reach the Lambda   | `/api/contact` goes to the form Lambda; a small function adds the visitor IP                   | `infra/cloudfront.tf`, `infra/functions/`                    |
| **Lambda (form)**       | Runs our code when a request arrives   | Keeps the HubSpot token off the browser and checks the data on a server | Validates, saves the lead in HubSpot, queues the email                                         | `infra/contact_api.tf`, `lambda/contact-form/src/handler.js` |
| **Lambda (email)**      | Sends the thank-you email              | Keeps the email work away from the form, so the visitor never waits     | Started by the queue; reads name and email from the message; calls SES                         | `infra/contact_email.tf`, `lambda/contact-form/src/email.js` |
| **SQS**                 | Holds a message for a set time         | Gives the delay without making the visitor wait; retries failed emails  | Message waits 60 s, then starts the email Lambda; after 3 failures it moves to a parking queue | `infra/contact_email.tf`                                     |
| **SES**                 | Sends email                            | Sends the thank-you mail from our own domain                            | Email Lambda hands it the address and text; the domain is verified with DNS records            | `infra/contact_email.tf`                                     |
| **IAM**                 | Decides who can do what                | Each Lambda gets only the permissions it needs                          | Form Lambda: read settings, write queue, write logs. Email Lambda: read queue, send email      | `infra/contact_api.tf`, `infra/contact_email.tf`             |
| **SSM Parameter Store** | Keeps secrets encrypted                | The HubSpot token must not be in code or git                            | The form Lambda reads one parameter, `/incaendo-web/contact-form`; created by hand             | `infra/contact_api.tf`                                       |
| **CloudWatch**          | Logs and alarms                        | Without it a failed lead would go unnoticed                             | Errors are logged (no visitor data) and a metric filter raises an alarm                        | `infra/contact_api.tf`, `infra/contact_email.tf`             |
| **SNS**                 | Sends alarm emails                     | Tells us when something fails                                           | The alarm publishes to a topic that emails the alert address                                   | `infra/contact_api.tf`                                       |

Outside AWS: **HubSpot** stores the leads. **Cloudflare Turnstile** (bot check)
is written but switched off (`bot_check = off`); it is the phase 2 option.

## 3. Cost

At contact-form traffic (a few hundred submissions a month) almost everything
stays inside free tiers. Prices change; check the AWS pricing pages.

| Service                         | Free                                                  | When it can cost                                                        |
| ------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------- |
| CloudFront                      | Free tier each month                                  | Very high traffic                                                       |
| Lambda                          | 1 million requests and 400,000 GB-s a month           | Beyond the free tier ($0.20 per million requests)                       |
| SQS                             | 1 million requests a month                            | Beyond that (about $0.40 per million)                                   |
| SES                             | Free tier is closed to new accounts (since July 2026) | About **$0.10 per 1,000 emails**. This is the one regular cost          |
| IAM                             | Always free                                           | Never                                                                   |
| SSM Parameter Store             | Standard parameters are free                          | "Advanced" tier is paid; use **Standard**                               |
| CloudWatch                      | Free tier for logs and alarms                         | Large log volume                                                        |
| SNS                             | Free tier (email deliveries included)                 | Large volume                                                            |
| HubSpot Free                    | 1,000 contacts                                        | Needs a paid plan for more                                              |
| AWS WAF (not used)              | Not free                                              | About $6-8 a month plus per-request fees; only if a rate limit is added |
| Cloudflare Turnstile (not used) | Free                                                  | Never                                                                   |

Example: 300 submissions a month is about 300 emails, so SES costs about
$0.03 a month.

## 4. Security in this phase

| Protection                                             | Status                 |
| ------------------------------------------------------ | ---------------------- |
| HubSpot token only in SSM, never in the browser or git | Yes                    |
| Server-side validation                                 | Yes                    |
| Hidden-field bot trap                                  | Yes                    |
| Email text fixed, no visitor message or links          | Yes                    |
| Errors logged without visitor data, alarm on failure   | Yes                    |
| SES sandbox cap (200 a day) until production access    | Yes                    |
| Bot check (Turnstile or AWS WAF CAPTCHA)               | **No, phase 2**        |
| Per-visitor rate limit                                 | **No**                 |
| One email per address per hour                         | **No** (optional, off) |

Until a bot check is added, a script can still submit the form, and the thank-you
email can be sent to an address that is not the sender's. The old public
HubSpot form must be disabled after the new route works.

## 5. Switches

| Setting                  | Where              | Effect                                                 |
| ------------------------ | ------------------ | ------------------------------------------------------ |
| `PUBLIC_CONTACT_API_URL` | GitHub variable    | Not set: the form posts straight to HubSpot, as before |
| `enable_contact_email`   | Terraform variable | Off: no queue, no email Lambda, no SES                 |
| `email_delay_seconds`    | Terraform variable | Delay before the email (0 to 900, default 60)          |
| `bot_check`              | Terraform variable | `off` now, `turnstile` in phase 2                      |
| `email_once_per_hour`    | Terraform variable | Optional guard (adds a small DynamoDB table)           |

## 6. Not yet tested

Tested locally: 27 Lambda tests, the form in a browser (page and pop-up),
Terraform validation, and the Lambda package. **Not yet tested on real AWS:**
the CloudFront route, SES (domain, production access, email delivery) and a
real HubSpot token. Run `terraform plan` first and read it before `apply`.
