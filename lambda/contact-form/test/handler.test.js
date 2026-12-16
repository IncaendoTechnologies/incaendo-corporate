import assert from 'node:assert/strict'
import { test } from 'node:test'

import { createHandler } from '../src/handler.js'

const CONFIG = {
  botCheck: 'turnstile',
  turnstileSecret: 'turnstile-secret',
  hubspotToken: 'hubspot-token',
  hubspotFormId: 'protected-form',
}

const VALID = {
  name: 'Rahul Sharma',
  email: 'rahul@example.com',
  phone: '+91 98765 43210',
  message: 'We need a web application.',
  privacyConsent: true,
  turnstileToken: 'token',
}

const event = (body, { method = 'POST' } = {}) => ({
  requestContext: { http: { method } },
  headers: {
    'x-viewer-ip': '203.0.113.7',
  },
  body: typeof body === 'string' ? body : JSON.stringify(body),
})

const json = (status, body) => new Response(JSON.stringify(body), { status })

// Stands in for Cloudflare and HubSpot and records what was sent to them.
function setup({
  human = true,
  hubspot = () => json(200, {}),
  config = CONFIG,
  notify = async () => 'queued',
} = {}) {
  const calls = []
  const logs = []
  const handler = createHandler({
    getConfig: async () => config,
    notify,
    log: { error: (...args) => logs.push(args.join(' ')) },
    fetchImpl: async (url, options) => {
      calls.push({ url, options })
      return url.includes('siteverify')
        ? json(200, { success: human })
        : hubspot()
    },
  })
  return { handler, calls, logs }
}

const hubSpotCalls = (calls) => calls.filter((c) => c.url.includes('hsforms'))

test('forwards a valid inquiry to the protected form with the token', async () => {
  const { handler, calls } = setup()
  const result = await handler(event(VALID))

  assert.equal(result.statusCode, 200)
  const [sent] = hubSpotCalls(calls)
  assert.match(sent.url, /secure\/submit\/\d+\/protected-form$/)
  assert.equal(sent.options.headers.Authorization, 'Bearer hubspot-token')
  const payload = JSON.parse(sent.options.body)
  assert.deepEqual(
    payload.fields.map((f) => f.name),
    ['full_name', 'email', 'phone', 'project_details'],
  )
  assert.equal(payload.context.ipAddress, '203.0.113.7')
})

test('rejects a failed bot check without calling HubSpot', async () => {
  const { handler, calls } = setup({ human: false })
  const result = await handler(event(VALID))

  assert.equal(result.statusCode, 400)
  assert.equal(hubSpotCalls(calls).length, 0)
})

test('rejects a request without a token, as sent from Postman', async () => {
  const { handler, calls } = setup()
  const result = await handler(event({ ...VALID, turnstileToken: undefined }))

  assert.equal(result.statusCode, 400)
  assert.equal(calls.length, 0)
})

test('pretends success for a filled honeypot and sends nothing', async () => {
  const { handler, calls } = setup()
  const result = await handler(event({ ...VALID, website: 'http://spam' }))

  assert.equal(result.statusCode, 200)
  assert.equal(calls.length, 0)
})

test('reports invalid fields', async () => {
  const { handler, calls } = setup()
  const result = await handler(
    event({
      name: '<b>x</b>',
      email: 'nope',
      phone: '123',
      message: 'a'.repeat(3001),
    }),
  )

  assert.equal(result.statusCode, 422)
  assert.deepEqual(Object.keys(JSON.parse(result.body).fieldErrors), [
    'name',
    'email',
    'phone',
    'message',
    'privacyConsent',
  ])
  assert.equal(calls.length, 0)
})

test('rejects bad JSON, oversized bodies and other methods', async () => {
  const { handler } = setup()

  assert.equal((await handler(event('{'))).statusCode, 400)
  assert.equal((await handler(event('x'.repeat(20_001)))).statusCode, 400)
  assert.equal((await handler(event(VALID, { method: 'GET' }))).statusCode, 405)
})

test('answers 502 and logs no visitor data when HubSpot fails', async () => {
  const { handler, logs } = setup({
    hubspot: () => json(401, { errors: [{ errorType: 'AUTH' }] }),
  })
  const result = await handler(event(VALID))

  assert.equal(result.statusCode, 502)
  assert.equal(logs.length, 1)
  assert.doesNotMatch(logs[0], /rahul|98765/i)
})

test('maps a blocked email to the email field', async () => {
  const { handler } = setup({
    hubspot: () => json(400, { errors: [{ errorType: 'BLOCKED_EMAIL' }] }),
  })
  const result = await handler(event(VALID))

  assert.equal(result.statusCode, 422)
  assert.ok(JSON.parse(result.body).fieldErrors.email)
})

test('can target another HubSpot account from the settings', async () => {
  const { handler, calls } = setup({
    config: { ...CONFIG, hubspotPortalId: '111', hubspotRegion: 'eu1' },
  })
  await handler(event(VALID))

  assert.match(
    hubSpotCalls(calls)[0].url,
    /^https:\/\/api-eu1\.hsforms\.com\/.*\/secure\/submit\/111\/protected-form$/,
  )
})

test('queues the thank-you email only after HubSpot accepted the lead', async () => {
  const queued = []
  const { handler } = setup({ notify: async (who) => queued.push(who) })
  await handler(event(VALID))

  assert.deepEqual(queued, [
    { email: 'rahul@example.com', name: 'Rahul Sharma' },
  ])
})

test('sends no email when the bot check, fields or HubSpot fail', async () => {
  const queued = []
  const notify = async (who) => queued.push(who)

  await setup({ human: false, notify }).handler(event(VALID))
  await setup({ notify }).handler(event({ ...VALID, email: 'bad' }))
  await setup({ notify }).handler(event({ ...VALID, website: 'spam' }))
  await setup({ notify, hubspot: () => json(500, {}) }).handler(event(VALID))

  assert.deepEqual(queued, [])
})

test('a broken email queue does not fail a saved submission', async () => {
  const { handler, logs } = setup({
    notify: async () => {
      throw new Error('queue down')
    },
  })
  const result = await handler(event(VALID))

  assert.equal(result.statusCode, 200)
  assert.match(logs.join(), /email queue failed/)
})

test('with the bot check off, a valid inquiry needs no token', async () => {
  const { handler, calls } = setup({
    config: { ...CONFIG, botCheck: 'off', turnstileSecret: undefined },
  })
  const result = await handler(event({ ...VALID, turnstileToken: undefined }))

  assert.equal(result.statusCode, 200)
  assert.equal(calls.filter((c) => c.url.includes('siteverify')).length, 0)
  assert.equal(hubSpotCalls(calls).length, 1)
})

test('with the bot check off, the other checks still apply', async () => {
  const { handler, calls } = setup({ config: { ...CONFIG, botCheck: 'off' } })

  assert.equal(
    (await handler(event({ ...VALID, email: 'bad' }))).statusCode,
    422,
  )
  assert.equal(
    (await handler(event({ ...VALID, website: 'x' }))).statusCode,
    200,
  )
  assert.equal(calls.length, 0)
})
