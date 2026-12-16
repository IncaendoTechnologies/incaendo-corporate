import assert from 'node:assert/strict'
import { test } from 'node:test'

import { createEmailHandler } from '../src/email.js'
import { renderThankYou } from '../src/email-template.js'

const ENV = {
  EMAIL_FROM: 'info@example.com',
  EMAIL_REPLY_TO: 'help@example.com',
}

const record = (messageId, body) => ({
  messageId,
  body: typeof body === 'string' ? body : JSON.stringify(body),
})

function setup({ failFor = [], env = ENV } = {}) {
  const sent = []
  const logs = []
  const handler = createEmailHandler({
    env,
    log: { error: (...args) => logs.push(args.join(' ')) },
    send: async (mail) => {
      if (failFor.includes(mail.to)) throw new Error('ses down')
      sent.push(mail)
    },
  })
  return { handler, sent, logs }
}

test('sends the thank-you email from the configured sender', async () => {
  const { handler, sent } = setup()
  const result = await handler({
    Records: [
      record('1', { email: 'rahul@example.com', name: 'Rahul Sharma' }),
    ],
  })

  assert.deepEqual(result, { batchItemFailures: [] })
  assert.equal(sent[0].to, 'rahul@example.com')
  assert.equal(sent[0].from, 'info@example.com')
  assert.equal(sent[0].replyTo, 'help@example.com')
  assert.match(sent[0].text, /^Hi Rahul,/)
})

test('retries only the messages that failed', async () => {
  const { handler, sent, logs } = setup({ failFor: ['b@example.com'] })
  const result = await handler({
    Records: [
      record('1', { email: 'a@example.com', name: 'A' }),
      record('2', { email: 'b@example.com', name: 'B' }),
    ],
  })

  assert.deepEqual(result.batchItemFailures, [{ itemIdentifier: '2' }])
  assert.equal(sent.length, 1)
  assert.doesNotMatch(logs.join(), /@example\.com/)
})

test('drops unreadable messages instead of retrying them forever', async () => {
  const { handler, sent, logs } = setup()
  const result = await handler({
    Records: [record('1', 'not json'), record('2', { email: 'nope' })],
  })

  assert.deepEqual(result.batchItemFailures, [])
  assert.equal(sent.length, 0)
  assert.equal(logs.length, 2)
})

test('fails the message when the sender address is not configured', async () => {
  const { handler, sent } = setup({ env: {} })
  const result = await handler({
    Records: [record('1', { email: 'a@example.com', name: 'A' })],
  })

  assert.deepEqual(result.batchItemFailures, [{ itemIdentifier: '1' }])
  assert.equal(sent.length, 0)
})

test('escapes the name and never includes the visitor message', () => {
  const { html, text } = renderThankYou({
    name: '<script>alert(1)</script> Smith',
    message: 'secret',
  })

  assert.doesNotMatch(html, /<script>/)
  assert.match(html, /&lt;script&gt;/)
  assert.doesNotMatch(html + text, /secret/)
})

test('falls back to a plain greeting without a usable name', () => {
  assert.match(renderThankYou({ name: '\n\t ' }).text, /^Hi there,/)
  assert.match(renderThankYou({}).text, /^Hi there,/)
})
