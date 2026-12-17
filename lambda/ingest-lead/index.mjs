import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs'
import { SSMClient, GetParameterCommand } from '@aws-sdk/client-ssm'

const sqs = new SQSClient()
const ssm = new SSMClient()

const SSM_PREFIX = process.env.SSM_PREFIX || '/incaendo-web/production'
const SQS_QUEUE_URL = process.env.SQS_QUEUE_URL
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'https://www.incaendo.com'
const FOLLOW_UP_DELAY_SECONDS = parseInt(process.env.FOLLOW_UP_DELAY_SECONDS || '600', 10)
const SALES_NOTIFY_DELAY_SECONDS = parseInt(process.env.SALES_NOTIFY_DELAY_SECONDS || '300', 10)

let cachedSecrets = null

async function getSecrets() {
  if (cachedSecrets) return cachedSecrets

  const [turnstileRes, hubspotRes] = await Promise.all([
    ssm.send(
      new GetParameterCommand({
        Name: `${SSM_PREFIX}/turnstile-secret-key`,
        WithDecryption: true,
      }),
    ),
    ssm.send(
      new GetParameterCommand({
        Name: `${SSM_PREFIX}/hubspot-api-key`,
        WithDecryption: true,
      }),
    ),
  ])

  cachedSecrets = {
    turnstileSecret: turnstileRes.Parameter.Value,
    hubspotApiKey: hubspotRes.Parameter.Value,
  }
  return cachedSecrets
}

function corsHeaders(origin) {
  const allowed = origin === ALLOWED_ORIGIN
  return {
    'Access-Control-Allow-Origin': allowed ? origin : '',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  }
}

function respond(statusCode, body, origin) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(origin),
    },
    body: JSON.stringify(body),
  }
}

const NAME_PATTERN = /^\p{L}[\p{L}\p{M} .''-]{1,79}$/u
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/

async function verifyTurnstile(token, secret, ip) {
  const res = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    },
  )
  const data = await res.json()
  return data.success === true
}

async function createHubSpotContact(apiKey, { name, email, phone, message }) {
  const parts = name.trim().split(/\s+/)
  const firstName = parts[0]
  const lastName = parts.length > 1 ? parts.slice(1).join(' ') : ''

  const res = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      properties: {
        firstname: firstName,
        lastname: lastName,
        email,
        phone,
        message: message || '',
      },
    }),
  })

  if (!res.ok && res.status !== 409) {
    const body = await res.text()
    console.error('[hubspot] create contact failed', res.status, body)
  }
}

export async function handler(event) {
  const origin = event.headers?.origin || event.headers?.Origin || ''

  if (event.httpMethod === 'OPTIONS') {
    return respond(204, '', origin)
  }

  if (event.httpMethod !== 'POST') {
    return respond(405, { error: 'method not allowed' }, origin)
  }

  let body
  try {
    body = JSON.parse(event.body)
  } catch {
    return respond(400, { error: 'invalid request' }, origin)
  }

  const { name, email, phone, message, turnstileToken, website } = body

  if (typeof website === 'string' && website.trim()) {
    return respond(200, { ok: true }, origin)
  }

  if (!turnstileToken) {
    return respond(403, { error: 'verification required' }, origin)
  }

  const secrets = await getSecrets()
  const ip =
    event.requestContext?.identity?.sourceIp ||
    event.headers?.['X-Forwarded-For']?.split(',')[0]?.trim()

  const tokenValid = await verifyTurnstile(
    turnstileToken,
    secrets.turnstileSecret,
    ip,
  )
  if (!tokenValid) {
    return respond(403, { error: 'verification failed' }, origin)
  }

  const trimmedName = typeof name === 'string' ? name.trim() : ''
  const trimmedEmail = typeof email === 'string' ? email.trim() : ''
  const trimmedPhone = typeof phone === 'string' ? phone.trim() : ''
  const trimmedMessage = typeof message === 'string' ? message.trim() : ''

  if (!trimmedName || !NAME_PATTERN.test(trimmedName)) {
    return respond(400, { error: 'invalid name' }, origin)
  }
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    return respond(400, { error: 'invalid email' }, origin)
  }
  if (!trimmedPhone || trimmedPhone.replace(/\D/g, '').length < 6) {
    return respond(400, { error: 'invalid phone' }, origin)
  }

  try {
    await createHubSpotContact(secrets.hubspotApiKey, {
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      message: trimmedMessage,
    })
  } catch (err) {
    console.error('[hubspot] network error', err.message)
  }

  if (SQS_QUEUE_URL) {
    await Promise.all([
      sqs.send(
        new SendMessageCommand({
          QueueUrl: SQS_QUEUE_URL,
          MessageBody: JSON.stringify({
            type: 'follow-up',
            name: trimmedName,
            email: trimmedEmail,
          }),
          DelaySeconds: FOLLOW_UP_DELAY_SECONDS,
        }),
      ),
      sqs.send(
        new SendMessageCommand({
          QueueUrl: SQS_QUEUE_URL,
          MessageBody: JSON.stringify({
            type: 'sales-notification',
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
            message: trimmedMessage,
          }),
          DelaySeconds: SALES_NOTIFY_DELAY_SECONDS,
        }),
      ),
    ])
  }

  return respond(200, { ok: true }, origin)
}
