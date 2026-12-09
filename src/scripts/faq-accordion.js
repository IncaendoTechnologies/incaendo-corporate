// FAQ lists on phones keep one answer open at a time, and bring the opened
// question into view if closing another one moved it. Wider screens keep
// every answer free to open.
const phone = window.matchMedia('(max-width: 700px)')

document.querySelectorAll('.faq-list').forEach((list) => {
  // "toggle" does not bubble, so listen while it travels down.
  list.addEventListener(
    'toggle',
    (event) => {
      const item = event.target
      if (!phone.matches || !(item instanceof HTMLDetailsElement)) return
      if (!item.open) return
      list.querySelectorAll('details[open]').forEach((other) => {
        if (other !== item) other.open = false
      })
      window.requestAnimationFrame(() => {
        item.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      })
    },
    true,
  )
})
