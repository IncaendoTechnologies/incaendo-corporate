const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

/** Resolves true only when Cloudflare confirms an unused, unexpired token. */
export async function verifyTurnstile({ token, secret, ip, fetchImpl }) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false

  const body = new URLSearchParams({ secret, response: token })
  if (ip) body.set('remoteip', ip)

  const response = await fetchImpl(VERIFY_URL, {
    method: 'POST',
    body,
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`Turnstile HTTP ${response.status}`)

  return (await response.json()).success === true
}
