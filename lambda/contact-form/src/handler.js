// POST /api/contact: check the request, then forward it to HubSpot.
//
// CloudFront replaces 403 and 404 responses with the website's 404 page
// (custom_error_response), so this handler never returns those two.

import { isIP } from 'node:net'

import { loadConfig } from './config.js'
import { submitToHubSpot } from './hubspot.js'
import { createNotifier } from './notify.js'
import { verifyTurnstile } from './turnstile.js'
import { validateInquiry } from './validate.js'

const MAX_BODY_BYTES = 20_000

const reply = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  },
  body: JSON.stringify(body),
})

const parseBody = (event) => {
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body ?? '', 'base64').toString('utf8')
    : (event.body ?? '')
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return null
  try {
    const body = JSON.parse(raw)
    return body && typeof body === 'object' ? body : null
  } catch {
    return null
  }
}

// Set by the CloudFront function (infra/functions/contact-viewer-ip.js).
const visitorIp = (event) => {
  const ip = event.headers?.['x-viewer-ip'] ?? ''
  return isIP(ip) ? ip : ''
}

const hubSpotContext = (body, ip) => {
  const context = {}
  const { pageUri, pageName, hutk } = body
  if (typeof pageUri === 'string' && /^https?:\/\//.test(pageUri)) {
    context.pageUri = pageUri.slice(0, 2000)
  }
  if (typeof pageName === 'string') context.pageName = pageName.slice(0, 200)
  if (typeof hutk === 'string' && /^[a-f0-9]{32}$/i.test(hutk)) {
    context.hutk = hutk
  }
  if (ip) context.ipAddress = ip
  return context
}

export function createHandler({
  getConfig = loadConfig,
  fetchImpl = fetch,
  notify = createNotifier(),
  log = console,
} = {}) {
  return async function handler(event) {
    if (event.requestContext?.http?.method !== 'POST') {
      return reply(405, { code: 'METHOD_NOT_ALLOWED' })
    }

    try {
      const config = await getConfig()

      const body = parseBody(event)
      if (!body) return reply(400, { code: 'BAD_REQUEST' })

      // Honeypot filled: a bot. Answer like a success and forward nothing.
      if (body.website) return reply(200, { ok: true })

      const { values, fieldErrors } = validateInquiry(body)
      if (Object.keys(fieldErrors).length) {
        return reply(422, { code: 'INVALID_FIELDS', fieldErrors })
      }

      const ip = visitorIp(event)
      if (config.botCheck === 'turnstile') {
        const human = await verifyTurnstile({
          token: body.turnstileToken,
          secret: config.turnstileSecret,
          ip,
          fetchImpl,
        })
        if (!human) return reply(400, { code: 'BOT_CHECK_FAILED' })
      }

      const response = await submitToHubSpot({
        values,
        context: hubSpotContext(body, ip),
        token: config.hubspotToken,
        formId: config.hubspotFormId,
        portalId: config.hubspotPortalId,
        region: config.hubspotRegion,
        fetchImpl,
      })
      if (response.ok) {
        // The lead is saved. A problem with the email must not fail the form.
        try {
          await notify({ email: values.email, name: values.name })
        } catch (error) {
          log.error('[contact] email queue failed', error.name)
        }
        return reply(200, { ok: true })
      }

      const errors = (await response.json().catch(() => null))?.errors ?? []
      const types = errors.map((error) => error?.errorType)
      if (types.includes('INVALID_EMAIL') || types.includes('BLOCKED_EMAIL')) {
        return reply(422, {
          code: 'INVALID_FIELDS',
          fieldErrors: { email: 'Enter a valid work email address.' },
        })
      }

      // Status and error types only: no visitor data in the logs.
      log.error('[contact] submission failed', response.status, types)
      return reply(502, { code: 'SUBMIT_FAILED' })
    } catch (error) {
      log.error('[contact] submission failed', error.name, error.message)
      return reply(502, { code: 'SUBMIT_FAILED' })
    }
  }
}

export const handler = createHandler()
