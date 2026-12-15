// Sends the thank-you email for each message the queue delivers.
// Configuration: EMAIL_FROM (an address on a verified SES domain) and,
// optionally, EMAIL_REPLY_TO.

import { renderThankYou } from './email-template.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

async function sendWithSes({ from, replyTo, to, subject, text, html }) {
  const { SESv2Client, SendEmailCommand } =
    await import('@aws-sdk/client-sesv2')
  await new SESv2Client({}).send(
    new SendEmailCommand({
      FromEmailAddress: from,
      Destination: { ToAddresses: [to] },
      ReplyToAddresses: replyTo ? [replyTo] : undefined,
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: 'UTF-8' },
          Body: {
            Text: { Data: text, Charset: 'UTF-8' },
            Html: { Data: html, Charset: 'UTF-8' },
          },
        },
      },
    }),
  )
}

export function createEmailHandler({
  send = sendWithSes,
  env = process.env,
  log = console,
} = {}) {
  return async function handler(event) {
    const batchItemFailures = []

    for (const record of event.Records ?? []) {
      let message
      try {
        message = JSON.parse(record.body)
      } catch {
        message = null
      }

      // A message that can never work is dropped, not retried.
      if (!message || !EMAIL.test(String(message.email ?? ''))) {
        log.error('[contact] email failed: unreadable message')
        continue
      }

      try {
        if (!env.EMAIL_FROM) throw new Error('EMAIL_FROM is not set')
        await send({
          from: env.EMAIL_FROM,
          replyTo: env.EMAIL_REPLY_TO || undefined,
          to: message.email,
          ...renderThankYou({ name: message.name }),
        })
      } catch (error) {
        // No address in the log. The queue retries, then parks the message.
        log.error('[contact] email failed', error.name, error.message)
        batchItemFailures.push({ itemIdentifier: record.messageId })
      }
    }

    return { batchItemFailures }
  }
}

export const handler = createEmailHandler()
