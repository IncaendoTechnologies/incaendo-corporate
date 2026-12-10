// Retries images that fail to load. On a weak or interrupted mobile
// connection a lazy image can fail once and then stay broken until the page is
// refreshed. This tries each broken image again, up to three times, with a
// short wait between tries, and once more when the connection comes back.
const MAX_TRIES = 3
const WAIT_MS = [800, 2000, 4500]

function retry(img) {
  const tries = Number(img.dataset.retryCount || 0)
  if (tries >= MAX_TRIES) return
  img.dataset.retryCount = String(tries + 1)

  window.setTimeout(() => {
    const original = img.dataset.retrySrc || img.currentSrc || img.src
    if (!original) return
    img.dataset.retrySrc = original

    const url = new URL(original, window.location.href)
    url.searchParams.set('r', String(tries + 1))

    // A broken srcset would be tried again as it is, so the plain src is used.
    img.removeAttribute('srcset')
    img.loading = 'eager'
    img.src = url.href
  }, WAIT_MS[tries] ?? 4500)
}

function isBroken(img) {
  return img.complete && img.naturalWidth === 0 && Boolean(img.currentSrc)
}

function retryBroken() {
  document.querySelectorAll('img').forEach((img) => {
    if (isBroken(img)) retry(img)
  })
}

// Image errors do not bubble, so the listener sits on the capture phase.
document.addEventListener(
  'error',
  (event) => {
    if (event.target instanceof HTMLImageElement) retry(event.target)
  },
  true,
)

// Images that failed before this script ran, and when the network is back.
retryBroken()
window.addEventListener('load', retryBroken)
window.addEventListener('online', () => {
  document.querySelectorAll('img').forEach((img) => {
    if (isBroken(img)) img.dataset.retryCount = '0'
  })
  retryBroken()
})
