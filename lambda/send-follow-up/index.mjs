import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2'

const ses = new SESv2Client()

const FROM_EMAIL = process.env.SES_FROM_EMAIL || 'hello@incaendo.com'
const FROM_NAME = process.env.SES_FROM_NAME || 'Incaendo Technologies'

function buildEmailHtml(name) {
  const firstName = name.split(/\s+/)[0]
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1e293b;background:#f8f7f4">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;padding:40px 24px">
    <tr><td>
      <p style="font-size:16px;line-height:1.6;margin:0 0 16px">
        Hi ${firstName},
      </p>
      <p style="font-size:16px;line-height:1.6;margin:0 0 16px">
        Thank you for reaching out to Incaendo Technologies. We have received
        your enquiry and our team is reviewing your requirements.
      </p>
      <p style="font-size:16px;line-height:1.6;margin:0 0 16px">
        You can expect to hear from us within 24 hours. In the meantime, feel
        free to explore our recent work at
        <a href="https://www.incaendo.com/projects/" style="color:#c2410c">incaendo.com/projects</a>.
      </p>
      <p style="font-size:16px;line-height:1.6;margin:0 0 4px">
        Best regards,
      </p>
      <p style="font-size:16px;line-height:1.6;margin:0 0 32px">
        <strong>Team Incaendo</strong>
      </p>
      <hr style="border:none;border-top:1px solid #e2e0db;margin:0 0 16px">
      <p style="font-size:12px;color:#94a3b8;line-height:1.5;margin:0">
        Incaendo Technologies Pvt. Ltd.<br>
        <a href="https://www.incaendo.com" style="color:#94a3b8">www.incaendo.com</a>
      </p>
    </td></tr>
  </table>
</body>
</html>`
}

export async function handler(event) {
  for (const record of event.Records) {
    const { name, email } = JSON.parse(record.body)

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
                Data: buildEmailHtml(name),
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
