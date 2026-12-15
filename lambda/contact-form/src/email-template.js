// Fixed thank-you email. The visitor's message is never included, so the
// form cannot be used to send chosen text from our domain.
// The wording below is a placeholder until it is approved.

const escapeHtml = (text) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  )

// First name only, no control characters, short.
const firstName = (name) =>
  String(name ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .split(/\s+/)[0]
    .slice(0, 40)

export function renderThankYou({ name }) {
  const who = firstName(name) || 'there'
  const subject = 'Thank you for contacting Incaendo Technologies'
  const text = [
    `Hi ${who},`,
    '',
    'Thank you for contacting Incaendo Technologies. We have received your inquiry and our team will review it and get back to you.',
    '',
    'Regards,',
    'Incaendo Technologies',
  ].join('\n')
  const html = `<p>Hi ${escapeHtml(who)},</p>
<p>Thank you for contacting Incaendo Technologies. We have received your inquiry and our team will review it and get back to you.</p>
<p>Regards,<br>Incaendo Technologies</p>`

  return { subject, text, html }
}
