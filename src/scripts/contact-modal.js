// The popup opens by itself at most twice in a visit (one browser tab): once
// shortly after the home page loads, and once on another page for a visitor
// who stays there a while. Opening it by hand or sending the form ends both.
const HOME_AUTO_OPEN_MS = 3000
const LATER_AUTO_OPEN_MS = 20000
const SHOWN_KEYS = {
  home: 'contact-popup-home',
  later: 'contact-popup-later',
}
// Used as well as sessionStorage, which some privacy settings block.
const shownThisPage = new Set()

function wasShown(key) {
  if (shownThisPage.has(key)) return true
  try {
    return window.sessionStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function markShown(key) {
  shownThisPage.add(key)
  try {
    window.sessionStorage.setItem(key, '1')
  } catch {
    // Storage blocked: remembered for this page only.
  }
}

const markAllShown = () => Object.values(SHOWN_KEYS).forEach(markShown)
// The "Book a call" bubble appears after the page has been still this long.
const TIP_IDLE_MS = 3000
let tipTimer = 0
let autoOpenTimer = 0
// Set by initContactModal; used again when a page returns from the
// back/forward cache, where the scripts do not run a second time.
let startAutoOpen = () => {}

function initContactModal() {
  const overlay = document.querySelector('[data-contact-modal]')
  if (!overlay) return
  if (overlay.dataset.initialized === 'true') return
  overlay.dataset.initialized = 'true'

  const dialog = overlay.querySelector('.contact-modal-dialog')
  const closeButtons = overlay.querySelectorAll('[data-modal-close]')
  let lastFocused = null
  // True while the modal's contact form has a request in flight; blocks
  // every dismissal path (close button, backdrop, Escape).
  let submitting = false

  const getFocusable = () =>
    Array.from(
      dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    )

  const onKeydown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeModal()
      return
    }

    if (event.key === 'Tab') {
      const focusable = getFocusable()
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === dialog)
      ) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  const fab = document.querySelector('[data-contact-fab]')
  const hideTip = () => {
    window.clearTimeout(tipTimer)
    fab?.classList.remove('is-tip-visible')
  }
  // Hides the bubble now and shows it again once the page has stayed still.
  const restartTip = () => {
    hideTip()
    tipTimer = window.setTimeout(() => {
      // On phones the bubble would cover the copyright line at the very end.
      const atPhoneEnd =
        window.matchMedia('(max-width: 600px)').matches &&
        window.scrollY + window.innerHeight >
          document.documentElement.scrollHeight - 160
      if (!atPhoneEnd && !overlay.classList.contains('is-open')) {
        fab?.classList.add('is-tip-visible')
      }
    }, TIP_IDLE_MS)
  }

  const openModal = () => {
    hideTip()
    // Opened by hand or by the timer: no second opening on this page.
    window.clearTimeout(autoOpenTimer)
    if (overlay.classList.contains('is-open')) return
    lastFocused = document.activeElement
    overlay.classList.add('is-open')
    document.body.classList.add('modal-open')
    document.addEventListener('keydown', onKeydown)

    // Focus the popup box, not a control, so it opens with no focus ring.
    dialog.focus({ preventScroll: true })
  }

  const closeModal = () => {
    if (submitting) return
    restartTip()
    overlay.classList.remove('is-open')
    document.body.classList.remove('modal-open')
    document.removeEventListener('keydown', onKeydown)

    if (lastFocused instanceof HTMLElement) lastFocused.focus()
    lastFocused = null
  }

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeModal()
  })

  closeButtons.forEach((button) => {
    button.addEventListener('click', closeModal)
  })

  // Events dispatched by ContactForm.astro (they bubble from the form).
  const setSubmitting = (value) => {
    submitting = value
    closeButtons.forEach((button) => {
      button.disabled = value
    })
  }
  overlay.addEventListener('contact-form:pending', () => setSubmitting(true))
  overlay.addEventListener('contact-form:settled', () => setSubmitting(false))
  // After a confirmed success and its 3s toast, close and return the visitor
  // to the page they were on. On failure the modal stays open.
  overlay.addEventListener('contact-form:complete', (event) => {
    if (event.detail?.success && overlay.classList.contains('is-open')) {
      closeModal()
    }
  })

  // The floating contact button works on every page, the contact page too.
  const openByHand = () => {
    markAllShown()
    openModal()
  }
  fab?.addEventListener('click', openByHand)
  window.addEventListener('scroll', restartTip, { passive: true })

  // On phones the button steps aside while the page moves (see ContactModal.astro).
  const phone = window.matchMedia('(max-width: 700px)')
  let scrollTimer = 0
  window.addEventListener(
    'scroll',
    () => {
      if (!phone.matches) return
      fab?.classList.add('is-scrolling')
      window.clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(
        () => fab?.classList.remove('is-scrolling'),
        450,
      )
    },
    { passive: true },
  )
  restartTip()

  startAutoOpen = () => {
    window.clearTimeout(autoOpenTimer)
    const isHome = window.location.pathname === '/'
    const key = isHome ? SHOWN_KEYS.home : SHOWN_KEYS.later
    if (wasShown(key)) return
    autoOpenTimer = window.setTimeout(
      () => {
        // A hand opening or a sent form may have used it up meanwhile.
        if (wasShown(key)) return
        markShown(key)
        openModal()
      },
      isHome ? HOME_AUTO_OPEN_MS : LATER_AUTO_OPEN_MS,
    )
  }
  // A visitor who has sent the form, here or on the contact page, is not
  // asked again.
  document.addEventListener('contact-form:complete', (event) => {
    if (!event.detail?.success) return
    markAllShown()
    window.clearTimeout(autoOpenTimer)
  })
  // Counted from here (the page is parsed and showing), not from the load
  // event, which slow third-party frames such as the map can hold back.
  startAutoOpen()

  // One listener for the whole page: every [data-open-contact-modal] element
  // and every link to the /contact page opens the popup instead of navigating.
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return
    // Ctrl/Cmd/Shift-click keeps the browser's "open in new tab/window".
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const trigger = event.target.closest?.('[data-open-contact-modal], a[href]')
    if (!trigger || !isContactTrigger(trigger)) return
    event.preventDefault()
    openByHand()
  })
}

function isContactTrigger(element) {
  // The contact page is the main page with the form, so its links never
  // open the popup; they work normally (e.g. #project-inquiry scrolls to the form).
  if (window.location.pathname.replace(/\/+$/, '') === '/contact') return false
  if (element.hasAttribute('data-open-contact-modal')) return true
  // Header navigation goes to the main contact page, not the popup.
  if (element.hasAttribute('data-contact-page-link')) return false
  if (element.tagName !== 'A' || element.hasAttribute('download')) return false
  const url = new URL(element.href, window.location.href)
  return (
    url.origin === window.location.origin &&
    url.pathname.replace(/\/+$/, '') === '/contact'
  )
}

initContactModal()
document.addEventListener('astro:page-load', initContactModal)
window.addEventListener('pageshow', (event) => {
  if (event.persisted) startAutoOpen()
})
