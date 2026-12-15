// Protected contact form route: browser -> /api/contact (Lambda) -> HubSpot.
//
// It is used when PUBLIC_CONTACT_API_URL is set; the Cloudflare bot check is
// added when PUBLIC_TURNSTILE_SITE_KEY is set too. Without the URL the form
// keeps posting straight to HubSpot's public endpoint (hubspot-form.js), so
// this can be deployed before the AWS side exists.

import { SUBMIT_FAILED_MESSAGE } from './hubspot-form.js'

export const CONTACT_API_URL = import.meta.env.PUBLIC_CONTACT_API_URL || ''
export const TURNSTILE_SITE_KEY =
  import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || ''
export const USE_CONTACT_API = Boolean(CONTACT_API_URL)
export const USE_TURNSTILE = Boolean(USE_CONTACT_API && TURNSTILE_SITE_KEY)

export const BOT_CHECK_MESSAGE =
  'We couldn’t complete the security check. Please try again.'

export function buildContactApiPayload(formData, turnstileToken = '') {
  const value = (name) => String(formData.get(name) ?? '').trim()
  const cookie = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]*)/)

  return {
    name: value('name'),
    email: value('email'),
    phone: value('phone'),
    message: value('message'),
    website: value('website'),
    privacyConsent: formData.has('privacyConsent'),
    turnstileToken,
    pageUri: window.location.href,
    pageName: document.title,
    hutk: cookie ? decodeURIComponent(cookie[1]) : '',
  }
}

/**
 * CloudFront signs requests to the Lambda, and for a POST the browser has to
 * supply the SHA-256 of the body.
 */
export async function bodyHashHeader(body) {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(body),
  )
  const hex = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
  return { 'x-amz-content-sha256': hex }
}

export async function describeContactApiError(response) {
  const body = await response.json().catch(() => null)
  console.error(
    '[contact-form] submission failed',
    response.status,
    body?.code ?? '',
  )

  let message = SUBMIT_FAILED_MESSAGE
  if (response.status === 429) {
    message = 'Too many attempts. Please wait a few minutes and try again.'
  } else if (body?.code === 'BOT_CHECK_FAILED') {
    message = BOT_CHECK_MESSAGE
  }

  return { message, fieldErrors: body?.fieldErrors ?? {} }
}
