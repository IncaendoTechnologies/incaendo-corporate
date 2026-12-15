// Server-side checks. The browser validates too, but anyone can skip it.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+[\d\s().-]+$/
const LINK_OR_HTML = /https?:\/\/|www\.|[<>]/i

const text = (value) => (typeof value === 'string' ? value.trim() : '')

export function validateInquiry(input) {
  const values = {
    name: text(input.name),
    email: text(input.email),
    phone: text(input.phone),
    message: text(input.message),
  }
  const fieldErrors = {}

  if (
    !values.name ||
    values.name.length > 100 ||
    LINK_OR_HTML.test(values.name)
  ) {
    fieldErrors.name = 'Please check your name.'
  }

  if (values.email.length > 254 || !EMAIL.test(values.email)) {
    fieldErrors.email = 'Enter a valid work email address.'
  }

  const digits = values.phone.replace(/\D/g, '').length
  if (!PHONE.test(values.phone) || digits < 7 || digits > 15) {
    fieldErrors.phone = 'Please check your phone number.'
  }

  if (values.message.length > 3000) {
    fieldErrors.message = 'Please shorten your message.'
  }

  if (input.privacyConsent !== true) {
    fieldErrors.privacyConsent = 'Please accept the Privacy Policy.'
  }

  return { values, fieldErrors }
}
