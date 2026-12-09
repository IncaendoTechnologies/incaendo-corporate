const gtag = (...args) => {
  if (typeof window.gtag === 'function') window.gtag(...args)
}

function initGAEvents() {
  // 1. Contact form submission (success only)
  document.addEventListener('contact-form:complete', (event) => {
    if (!event.detail?.success) return
    gtag('event', 'generate_lead', {
      event_category: 'contact',
      event_label: window.location.pathname,
    })
  })

  // 2. Contact modal open
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (
        mutation.type === 'attributes' &&
        mutation.attributeName === 'class' &&
        mutation.target instanceof HTMLElement
      ) {
        if (mutation.target.classList.contains('is-open')) {
          gtag('event', 'contact_modal_open', {
            event_category: 'engagement',
            event_label: window.location.pathname,
          })
        }
      }
    }
  })
  const overlay = document.querySelector('[data-contact-modal]')
  if (overlay) {
    observer.observe(overlay, { attributes: true, attributeFilter: ['class'] })
  }

  // 3. CTA button clicks
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null
    if (!target) return

    const cta = target.closest(
      '[data-open-contact-modal], .button-primary, .cta-band a, .btn-primary',
    )
    if (!cta) return

    gtag('event', 'cta_click', {
      event_category: 'engagement',
      event_label: cta.textContent?.trim().slice(0, 50),
      page_path: window.location.pathname,
    })
  })
}

initGAEvents()
document.addEventListener('astro:page-load', initGAEvents)
