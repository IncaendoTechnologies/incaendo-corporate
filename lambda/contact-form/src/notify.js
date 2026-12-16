// Queues the thank-you email after a submission was saved. Two guards:
//   - one email per address per cooldown, so the form cannot be used to
//     send repeated mail to someone else's address;
//   - the queue message holds only the name and email.
// Nothing here may break a submission that was already saved.

import { createHash } from 'node:crypto'

const whole = (value, min, max, fallback) => {
  const number = Number.parseInt(value, 10)
  return Number.isFinite(number)
    ? Math.min(max, Math.max(min, number))
    : fallback
}

export function readEmailSettings(env = process.env) {
  return {
    queueUrl: env.EMAIL_QUEUE_URL || '',
    table: env.EMAIL_DEDUPE_TABLE || '',
    // SQS allows 0 to 900 seconds of delay.
    delaySeconds: whole(env.EMAIL_DELAY_SECONDS, 0, 900, 60),
    cooldownSeconds: whole(env.EMAIL_COOLDOWN_SECONDS, 60, 86400, 3600),
  }
}

let awsPromise

// AWS SDK v3 is part of the Lambda Node.js runtime; imported lazily so tests
// run without it.
function awsClients() {
  awsPromise ??= (async () => {
    const [{ DynamoDBClient, PutItemCommand, DeleteItemCommand }, sqsModule] =
      await Promise.all([
        import('@aws-sdk/client-dynamodb'),
        import('@aws-sdk/client-sqs'),
      ])
    const dynamo = new DynamoDBClient({})
    const sqs = new sqsModule.SQSClient({})

    return {
      // True when this address has not been mailed within the cooldown.
      async claim(table, key, nowSeconds, expiresAt) {
        try {
          await dynamo.send(
            new PutItemCommand({
              TableName: table,
              Item: { pk: { S: key }, expiresAt: { N: String(expiresAt) } },
              // DynamoDB removes expired items late, so check the time too.
              ConditionExpression:
                'attribute_not_exists(pk) OR expiresAt < :now',
              ExpressionAttributeValues: { ':now': { N: String(nowSeconds) } },
            }),
          )
          return true
        } catch (error) {
          if (error.name === 'ConditionalCheckFailedException') return false
          throw error
        }
      },
      release: (table, key) =>
        dynamo.send(
          new DeleteItemCommand({ TableName: table, Key: { pk: { S: key } } }),
        ),
      enqueue: (queueUrl, body, delaySeconds) =>
        sqs.send(
          new sqsModule.SendMessageCommand({
            QueueUrl: queueUrl,
            MessageBody: body,
            DelaySeconds: delaySeconds,
          }),
        ),
    }
  })().catch((error) => {
    awsPromise = undefined
    throw error
  })
  return awsPromise
}

export function createNotifier({
  settings = readEmailSettings(),
  clients = awsClients,
  now = Date.now,
} = {}) {
  /** Resolves 'disabled', 'duplicate' or 'queued'. Throws if queuing fails. */
  return async function queueThankYou({ email, name }) {
    if (!settings.queueUrl) return 'disabled'

    const aws = await clients()

    // Without a table there is no once-per-cooldown guard: every call mails.
    if (!settings.table) {
      await aws.enqueue(
        settings.queueUrl,
        JSON.stringify({ email, name }),
        settings.delaySeconds,
      )
      return 'queued'
    }

    const key = createHash('sha256')
      .update(email.trim().toLowerCase())
      .digest('hex')
    const nowSeconds = Math.floor(now() / 1000)

    const fresh = await aws.claim(
      settings.table,
      key,
      nowSeconds,
      nowSeconds + settings.cooldownSeconds,
    )
    if (!fresh) return 'duplicate'

    try {
      await aws.enqueue(
        settings.queueUrl,
        JSON.stringify({ email, name }),
        settings.delaySeconds,
      )
    } catch (error) {
      // Free the address so a retry by the visitor is not blocked.
      await aws.release(settings.table, key).catch(() => {})
      throw error
    }
    return 'queued'
  }
}
