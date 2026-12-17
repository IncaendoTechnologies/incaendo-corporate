import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2'

const ses = new SESv2Client()

const FROM_EMAIL = process.env.SES_FROM_EMAIL || 'hello@incaendo.com'
const FROM_NAME = process.env.SES_FROM_NAME || 'Incaendo Technologies'
const SALES_EMAIL = process.env.SALES_EMAIL || 'sales@incaendo.com'

function buildFollowUpHtml(name) {
  const firstName = name.split(/\s+/)[0]
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f8f7f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f7f4;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:8px;overflow:hidden;">
          <tr>
            <td style="background:#fdede3;padding:28px 40px;text-align:center;">
              <img src="https://www.incaendo.com/assets/email/incaendo-logo.png" alt="Incaendo Technologies" width="200" style="display:block;margin:0 auto;max-width:200px;height:auto;" />
            </td>
          </tr>
          <tr>
            <td style="background:#ee5d10;height:4px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:40px 40px 24px;">
              <p style="font-size:20px;font-weight:600;color:#0f2136;margin:0 0 20px;line-height:1.3;">Hi ${firstName},</p>
              <p style="font-size:16px;color:#0f2136;line-height:1.7;margin:0 0 16px;">Thank you for reaching out to us! We're excited to learn more about your project and explore how we can bring your vision to life.</p>
              <p style="font-size:16px;color:#0f2136;line-height:1.7;margin:0 0 16px;">Your enquiry has been received and our team is already reviewing your requirements. Our team will get back to you within <strong>4 hours</strong>.</p>
              <p style="font-size:16px;color:#0f2136;line-height:1.7;margin:0 0 28px;">In the meantime, here's a glimpse of what we do best:</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;">
                <tr>
                  <td style="padding:14px 16px;background:#fdede3;border-radius:6px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                      <td width="32" valign="top" style="padding-right:12px;"><span style="font-size:20px;">&#9889;</span></td>
                      <td>
                        <p style="margin:0;font-size:14px;color:#0f2136;font-weight:600;">Custom software solutions</p>
                        <p style="margin:4px 0 0;font-size:13px;color:#4b5b6e;line-height:1.5;">Scalable web and mobile applications tailored to your business needs</p>
                      </td>
                    </tr></table>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
                <tr>
                  <td style="padding:14px 16px;background:#fdede3;border-radius:6px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                      <td width="32" valign="top" style="padding-right:12px;"><span style="font-size:20px;">&#128640;</span></td>
                      <td>
                        <p style="margin:0;font-size:14px;color:#0f2136;font-weight:600;">Product engineering</p>
                        <p style="margin:4px 0 0;font-size:13px;color:#4b5b6e;line-height:1.5;">From concept to launch — we build products that users love</p>
                      </td>
                    </tr></table>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
                <tr>
                  <td style="padding:14px 16px;background:#fdede3;border-radius:6px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
                      <td width="32" valign="top" style="padding-right:12px;"><span style="font-size:20px;">&#127919;</span></td>
                      <td>
                        <p style="margin:0;font-size:14px;color:#0f2136;font-weight:600;">Enterprise-grade quality</p>
                        <p style="margin:4px 0 0;font-size:13px;color:#4b5b6e;line-height:1.5;">Trusted by brands like SpiceJet, PolicyBazaar, and Landmark Group</p>
                      </td>
                    </tr></table>
                  </td>
                </tr>
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 32px;">
                <tr>
                  <td align="center" style="background:#c24c12;border-radius:6px;">
                    <a href="https://www.incaendo.com/projects/" target="_blank" style="display:inline-block;padding:14px 32px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;letter-spacing:0.3px;">Explore our work &rarr;</a>
                  </td>
                </tr>
              </table>
              <p style="font-size:16px;color:#0f2136;line-height:1.7;margin:0 0 4px;">We look forward to working with you!</p>
              <p style="font-size:16px;color:#0f2136;line-height:1.7;margin:0 0 0;">Warm regards,</p>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0 0;">
                <tr>
                  <td style="border-left:3px solid #ee5d10;padding-left:16px;">
                    <p style="margin:0;font-size:15px;font-weight:600;color:#0f2136;">Team Incaendo</p>
                    <p style="margin:2px 0 0;font-size:13px;color:#b5450b;"><a href="https://www.incaendo.com" style="color:#b5450b;text-decoration:none;">www.incaendo.com</a></p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background:#fdede3;padding:24px 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0 0 4px;font-size:13px;font-weight:500;color:#0f2136;">Incaendo Technologies Pvt. Ltd.</p>
                    <p style="margin:0;font-size:12px;color:#4b5b6e;line-height:1.5;">Sector 2, Noida, UP 201301 &middot; +91 88829 90456</p>
                  </td>
                  <td align="right" valign="middle">
                    <a href="https://www.linkedin.com/company/incaendo/" style="display:inline-block;width:32px;height:32px;background:#f2ede7;border-radius:50%;text-align:center;line-height:32px;text-decoration:none;" title="LinkedIn"><span style="font-size:14px;color:#0f2136;">in</span></a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
          <tr>
            <td style="padding:16px 40px;text-align:center;">
              <p style="margin:0;font-size:11px;color:#94a3b8;line-height:1.5;">You received this email because you submitted an enquiry on <a href="https://www.incaendo.com" style="color:#94a3b8;">incaendo.com</a>. This is a one-time message &mdash; we won't email you again unless you ask.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildSalesNotificationHtml({ name, email, phone, message }) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safePhone = escapeHtml(phone)
  const safeMessage = message ? escapeHtml(message) : ''
  const messageRow = safeMessage
    ? `<tr><td colspan="2" style="padding:4px 0;"><hr style="border:none;border-top:1px solid #e9ecef;margin:0;"></td></tr>
       <tr>
         <td width="90" style="padding:6px 0;font-size:13px;color:#6b7280;font-weight:500;vertical-align:top;">Message</td>
         <td style="padding:6px 0;font-size:14px;color:#374151;line-height:1.5;font-style:italic;">&ldquo;${safeMessage}&rdquo;</td>
       </tr>`
    : ''

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f0f2f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f2f5;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e2e5e9;">
          <tr>
            <td style="background:#0f2136;padding:20px 32px;">
              <p style="margin:0;font-size:18px;font-weight:700;color:#ffffff;letter-spacing:0.3px;">&#128276; New Lead Received</p>
            </td>
          </tr>
          <tr>
            <td style="background:#ee5d10;height:3px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:28px 32px 20px;">
              <p style="font-size:15px;color:#0f2136;line-height:1.6;margin:0 0 20px;">Hi Prerna,</p>
              <p style="font-size:15px;color:#0f2136;line-height:1.6;margin:0 0 24px;">We just got a new lead from the website. Here are the details:</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f9fa;border-radius:8px;border:1px solid #e9ecef;margin:0 0 24px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="90" style="padding:6px 0;font-size:13px;color:#6b7280;font-weight:500;vertical-align:top;">Name</td>
                        <td style="padding:6px 0;font-size:15px;color:#0f2136;font-weight:600;">${safeName}</td>
                      </tr>
                      <tr><td colspan="2" style="padding:4px 0;"><hr style="border:none;border-top:1px solid #e9ecef;margin:0;"></td></tr>
                      <tr>
                        <td width="90" style="padding:6px 0;font-size:13px;color:#6b7280;font-weight:500;vertical-align:top;">Email</td>
                        <td style="padding:6px 0;font-size:15px;color:#0f2136;"><a href="mailto:${safeEmail}" style="color:#c24c12;text-decoration:none;">${safeEmail}</a></td>
                      </tr>
                      <tr><td colspan="2" style="padding:4px 0;"><hr style="border:none;border-top:1px solid #e9ecef;margin:0;"></td></tr>
                      <tr>
                        <td width="90" style="padding:6px 0;font-size:13px;color:#6b7280;font-weight:500;vertical-align:top;">Phone</td>
                        <td style="padding:6px 0;font-size:15px;color:#0f2136;"><a href="tel:${safePhone}" style="color:#c24c12;text-decoration:none;">${safePhone}</a></td>
                      </tr>
                      ${messageRow}
                    </table>
                  </td>
                </tr>
              </table>
              <p style="font-size:15px;color:#0f2136;line-height:1.6;margin:0 0 20px;"><strong>Please reach out to them at the earliest.</strong> The lead has also been added to HubSpot.</p>
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 8px;">
                <tr>
                  <td align="center" style="background:#16a34a;border-radius:6px;">
                    <a href="tel:${safePhone}" style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;letter-spacing:0.3px;">&#9742; Call now: ${safePhone}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px;border-top:1px solid #e9ecef;">
              <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.5;">This is an automated notification from the Incaendo website lead pipeline. The enquirer will also receive a follow-up email from us.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export async function handler(event) {
  for (const record of event.Records) {
    const data = JSON.parse(record.body)
    const { type = 'follow-up' } = data

    if (type === 'sales-notification') {
      const { name, email, phone, message } = data
      await ses.send(
        new SendEmailCommand({
          FromEmailAddress: `${FROM_NAME} <${FROM_EMAIL}>`,
          Destination: { ToAddresses: [SALES_EMAIL] },
          Content: {
            Simple: {
              Subject: {
                Data: `New lead: ${name}`,
                Charset: 'UTF-8',
              },
              Body: {
                Html: {
                  Data: buildSalesNotificationHtml({ name, email, phone, message }),
                  Charset: 'UTF-8',
                },
              },
            },
          },
        }),
      )
      console.log(`[sales-notification] sent to ${SALES_EMAIL} for lead ${email}`)
    } else {
      const { name, email } = data
      await ses.send(
        new SendEmailCommand({
          FromEmailAddress: `${FROM_NAME} <${FROM_EMAIL}>`,
          Destination: { ToAddresses: [email] },
          Content: {
            Simple: {
              Subject: {
                Data: 'Thank you for reaching out to Incaendo',
                Charset: 'UTF-8',
              },
              Body: {
                Html: {
                  Data: buildFollowUpHtml(name),
                  Charset: 'UTF-8',
                },
              },
            },
          },
        }),
      )
      console.log(`[send-follow-up] email sent to ${email}`)
    }
  }
}
