import assert from 'node:assert/strict'
import { test } from 'node:test'

// Fails if a file has a syntax error or an import path that does not resolve,
// the same way the Lambda would on start-up.
test('both Lambda entry points load', async () => {
  const form = await import('../src/handler.js')
  const email = await import('../src/email.js')

  assert.equal(typeof form.handler, 'function')
  assert.equal(typeof email.handler, 'function')
})
