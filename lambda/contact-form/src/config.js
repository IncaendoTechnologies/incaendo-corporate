// Settings live in one SecureString in AWS SSM Parameter Store (free), never
// in the repository:
//   { "hubspotToken": "...", "hubspotFormId": "..." }
// plus "turnstileSecret" once the bot check is on (BOT_CHECK=turnstile).
// The form ID is kept here too, so the protected form cannot be posted to
// directly by someone who only reads the website's code. "hubspotPortalId" and
// "hubspotRegion" are optional, for a different HubSpot account (testing).

const REQUIRED = ['hubspotToken', 'hubspotFormId']
const CACHE_MS = 5 * 60 * 1000

let cached
let cachedAt = 0

export async function loadConfig() {
  if (cached && Date.now() - cachedAt < CACHE_MS) return cached

  // Provided by the Lambda Node.js runtime; imported lazily so tests run
  // without the AWS SDK installed.
  const { SSMClient, GetParameterCommand } = await import('@aws-sdk/client-ssm')

  const { Parameter } = await new SSMClient({}).send(
    new GetParameterCommand({
      Name: process.env.CONFIG_PARAMETER,
      WithDecryption: true,
    }),
  )
  const secrets = JSON.parse(Parameter.Value)
  // The bot check is switched on by an explicit setting, so a forgotten secret
  // can never turn it off silently.
  const botCheck = process.env.BOT_CHECK === 'turnstile' ? 'turnstile' : 'off'
  const required =
    botCheck === 'turnstile' ? [...REQUIRED, 'turnstileSecret'] : REQUIRED
  const missing = required.filter((key) => !secrets[key])
  if (missing.length) throw new Error(`Setting is missing: ${missing}`)

  cached = { ...secrets, botCheck }
  cachedAt = Date.now()
  return cached
}
