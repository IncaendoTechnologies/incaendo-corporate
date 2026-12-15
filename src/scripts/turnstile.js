// Cloudflare Turnstile (bot check). The script is loaded only once someone
// starts using a form. A token works once and expires after 5 minutes.

const SCRIPT_URL =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const TOKEN_WAIT_MS = 15000

let scriptPromise

function loadScript() {
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => resolve(window.turnstile)
    script.onerror = () => {
      // Let the next attempt try again.
      scriptPromise = undefined
      script.remove()
      reject(new Error('Turnstile could not be loaded.'))
    }
    document.head.appendChild(script)
  })
  return scriptPromise
}

export function createTurnstile(container, siteKey) {
  let widgetId
  let mounting

  const mount = () => {
    mounting ??= loadScript()
      .then((turnstile) => {
        widgetId = turnstile.render(container, {
          sitekey: siteKey,
          // Stays invisible unless the visitor has to tick a box.
          appearance: 'interaction-only',
        })
      })
      .catch((error) => {
        mounting = undefined
        throw error
      })
    return mounting
  }

  return {
    mount,
    /** Resolves to a token, or '' when the check did not finish in time. */
    async getToken() {
      try {
        await mount()
      } catch {
        return ''
      }
      const deadline = Date.now() + TOKEN_WAIT_MS
      while (Date.now() < deadline) {
        const token = window.turnstile.getResponse(widgetId)
        if (token) return token
        await new Promise((resolve) => window.setTimeout(resolve, 200))
      }
      return ''
    },
    reset() {
      if (widgetId !== undefined) window.turnstile.reset(widgetId)
    },
  }
}
