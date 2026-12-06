import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'hankki-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readRegisteredEmails() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(stored)) return []

    return [...new Set(
      stored
        .filter((email) => typeof email === 'string')
        .map((email) => email.trim().toLowerCase())
        .filter((email) => EMAIL_PATTERN.test(email)),
    )]
  } catch {
    return []
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [registeredEmails, setRegisteredEmails] = useState(readRegisteredEmails)
  const [feedback, setFeedback] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback({ type: 'error', text: content.waitlist.error })
      return
    }

    const latestEmails = readRegisteredEmails()
    const existingEmails = [...new Set([...registeredEmails, ...latestEmails])]
    if (existingEmails.includes(normalizedEmail)) {
      setRegisteredEmails(existingEmails)
      setFeedback({ type: 'info', text: content.waitlist.duplicate })
      return
    }

    const updatedEmails = [...existingEmails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
    } catch {
      setFeedback({ type: 'error', text: content.waitlist.storageError })
      return
    }

    setRegisteredEmails(updatedEmails)
    setEmail('')
    setFeedback({ type: 'success', text: content.waitlist.done })
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-card content-width">
        <div className="waitlist-decoration" aria-hidden="true">✳</div>
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p className="waitlist-description">{content.waitlist.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="visually-hidden" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <input
            id="waitlist-email"
            className="waitlist-input"
            type="email"
            autoComplete="email"
            placeholder={content.waitlist.emailPlaceholder}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={feedback?.type === 'error'}
            aria-describedby={feedback ? 'waitlist-feedback' : undefined}
          />
          <button className="waitlist-submit" type="submit">
            {content.waitlist.submit}
          </button>
        </form>
        {feedback && (
          <p
            className={`waitlist-feedback waitlist-feedback-${feedback.type}`}
            id="waitlist-feedback"
            role={feedback.type === 'error' ? 'alert' : 'status'}
          >
            {feedback.text}
          </p>
        )}
        <p className="waitlist-count">
          {content.waitlist.count.replace('{count}', registeredEmails.length)}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
