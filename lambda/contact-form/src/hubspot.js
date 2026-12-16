import {
  HUBSPOT_FIELD_MAP,
  HUBSPOT_PORTAL_ID,
  HUBSPOT_REGION,
} from '../../../src/scripts/hubspot-form.js'

/** Authenticated ("secure") form submission with a private app token. */
export function submitToHubSpot({
  values,
  context,
  token,
  formId,
  portalId = HUBSPOT_PORTAL_ID,
  region = HUBSPOT_REGION,
  fetchImpl,
}) {
  const host =
    region && region !== 'na1'
      ? `https://api-${region}.hsforms.com`
      : 'https://api.hsforms.com'
  const fields = Object.entries(HUBSPOT_FIELD_MAP)
    .filter(([formName]) => values[formName])
    .map(([formName, name]) => ({
      objectTypeId: '0-1',
      name,
      value: values[formName],
    }))

  return fetchImpl(
    `${host}/submissions/v3/integration/secure/submit/${portalId}/${formId}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields, context }),
      signal: AbortSignal.timeout(7000),
    },
  )
}
