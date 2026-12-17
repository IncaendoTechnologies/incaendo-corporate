// Lead submission integration for the website contact / project inquiry form.
//
// Submissions go to our own API Gateway endpoint (api.incaendo.com/leads),
// which routes to a Lambda that verifies a Cloudflare Turnstile token,
// validates inputs, creates the contact in HubSpot via a server-side API key,
// and queues a delayed follow-up email.
//
// The browser never touches HubSpot directly — the API key stays server-side.

export const SUBMIT_URL = 'https://api.incaendo.com/leads'

export const HUBSPOT_PORTAL_ID = '247936160'
export const HUBSPOT_REGION = 'na2'

// HubSpot tracking code loader for this portal/region (sets `hubspotutk`).
export const HUBSPOT_TRACKING_SCRIPT_URL = `https://js${
  HUBSPOT_REGION && HUBSPOT_REGION !== 'na1' ? `-${HUBSPOT_REGION}` : ''
}.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`

export const SUBMIT_FAILED_MESSAGE =
  'Please check your connection and try again.'

export function buildPayload(formData, form) {
  const get = (key) => {
    const raw = formData.get(key)
    return typeof raw === 'string' ? raw.trim() : ''
  }

  const tokenInput = form
    ? form.querySelector('[name="cf-turnstile-response"]')
    : document.querySelector('[name="cf-turnstile-response"]')

  return {
    name: get('name'),
    email: get('email'),
    phone: get('phone'),
    message: get('message'),
    website: get('website'),
    turnstileToken: tokenInput?.value || '',
  }
}

export async function describeSubmitError(response) {
  console.error('[contact-form] submission failed', response.status)

  return {
    message: SUBMIT_FAILED_MESSAGE,
    fieldErrors: {},
  }
}
