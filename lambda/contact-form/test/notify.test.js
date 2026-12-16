import assert from 'node:assert/strict'
import { test } from 'node:test'

import { createNotifier, readEmailSettings } from '../src/notify.js'

const SETTINGS = {
  queueUrl: 'https://sqs.example/queue',
  table: 'dedupe',
  delaySeconds: 60,
  cooldownSeconds: 3600,
}

// An in-memory stand-in for DynamoDB and SQS.
function fakeAws({ failEnqueue = false } = {}) {
  const claimed = new Map()
  const sent = []
  return {
    claimed,
    sent,
    clients: async () => ({
      claim: async (table, key, nowSeconds, expiresAt) => {
        if ((claimed.get(key) ?? 0) >= nowSeconds) return false
        claimed.set(key, expiresAt)
        return true
      },
      release: async (table, key) => claimed.delete(key),
      enqueue: async (url, body, delay) => {
        if (failEnqueue) throw new Error('queue down')
        sent.push({ url, body: JSON.parse(body), delay })
      },
    }),
  }
}

test('queues one message with the configured delay', async () => {
  const aws = fakeAws()
  const notify = createNotifier({ settings: SETTINGS, clients: aws.clients })

  assert.equal(await notify({ email: 'a@b.com', name: 'Rahul' }), 'queued')
  assert.deepEqual(aws.sent, [
    {
      url: SETTINGS.queueUrl,
      body: { email: 'a@b.com', name: 'Rahul' },
      delay: 60,
    },
  ])
})

test('does not mail the same address twice in the cooldown', async () => {
  const aws = fakeAws()
  let now = 1_000_000
  const notify = createNotifier({
    settings: SETTINGS,
    clients: aws.clients,
    now: () => now,
  })

  assert.equal(await notify({ email: 'A@B.com', name: 'x' }), 'queued')
  assert.equal(await notify({ email: ' a@b.com ', name: 'y' }), 'duplicate')
  assert.equal(aws.sent.length, 1)

  now += 3601 * 1000
  assert.equal(await notify({ email: 'a@b.com', name: 'x' }), 'queued')
})

test('frees the address when queuing fails, then reports it', async () => {
  const aws = fakeAws({ failEnqueue: true })
  const notify = createNotifier({ settings: SETTINGS, clients: aws.clients })

  await assert.rejects(notify({ email: 'a@b.com', name: 'x' }), /queue down/)
  assert.equal(aws.claimed.size, 0)
})

test('does nothing when email is not configured', async () => {
  const notify = createNotifier({
    settings: { ...SETTINGS, queueUrl: '' },
    clients: () => assert.fail('must not touch AWS'),
  })

  assert.equal(await notify({ email: 'a@b.com', name: 'x' }), 'disabled')
})

test('reads and limits the settings', () => {
  assert.deepEqual(
    readEmailSettings({
      EMAIL_QUEUE_URL: 'q',
      EMAIL_DEDUPE_TABLE: 't',
      EMAIL_DELAY_SECONDS: '5000',
      EMAIL_COOLDOWN_SECONDS: 'abc',
    }),
    { queueUrl: 'q', table: 't', delaySeconds: 900, cooldownSeconds: 3600 },
  )
  assert.equal(readEmailSettings({}).delaySeconds, 60)
  assert.equal(readEmailSettings({ EMAIL_DELAY_SECONDS: '0' }).delaySeconds, 0)
})

test('without a table every submission is queued', async () => {
  const aws = fakeAws()
  const notify = createNotifier({
    settings: { ...SETTINGS, table: '' },
    clients: aws.clients,
  })

  assert.equal(await notify({ email: 'a@b.com', name: 'x' }), 'queued')
  assert.equal(await notify({ email: 'a@b.com', name: 'x' }), 'queued')
  assert.equal(aws.sent.length, 2)
  assert.equal(aws.claimed.size, 0)
})
