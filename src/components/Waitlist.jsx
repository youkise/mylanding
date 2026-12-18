import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'mylanding-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeEmails(value) {
  if (!Array.isArray(value)) return []

  const seen = new Set()
  return value.reduce((emails, item) => {
    if (typeof item !== 'string') return emails

    const email = item.trim()
    const normalized = email.toLowerCase()
    if (EMAIL_PATTERN.test(email) && !seen.has(normalized)) {
      seen.add(normalized)
      emails.push(email)
    }
    return emails
  }, [])
}

function readWaitlist() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return {
      emails: saved ? normalizeEmails(JSON.parse(saved)) : [],
      storageError: false,
    }
  } catch {
    return { emails: [], storageError: true }
  }
}

function Waitlist() {
  const [storedWaitlist, setStoredWaitlist] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState('')
  const [feedbackType, setFeedbackType] = useState('')
  const waitlist = content.waitlist
  const message = feedback || (
    storedWaitlist.storageError ? waitlist.storageError : ''
  )

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback(waitlist.error)
      setFeedbackType('error')
      return
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      const emails = saved ? normalizeEmails(JSON.parse(saved)) : []
      const exists = emails.some(
        (savedEmail) => savedEmail.toLowerCase() === normalizedEmail.toLowerCase(),
      )
      const updatedEmails = exists ? emails : [...emails, normalizedEmail]

      if (!exists) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      }

      setStoredWaitlist({ emails: updatedEmails, storageError: false })
      setEmail('')
      setFeedback(waitlist.done)
      setFeedbackType('success')
    } catch {
      setFeedback(waitlist.storageError)
      setFeedbackType('error')
    }
  }

  return (
    <section className="content-section waitlist-section" id={waitlist.id}>
      <div className="page-width waitlist-panel">
        <div className="waitlist-copy">
          <p className="eyebrow">{waitlist.eyebrow}</p>
          <h2>{waitlist.title}</h2>
          <p className="section-description">{waitlist.description}</p>
        </div>
        <div className="waitlist-form-area">
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label className="visually-hidden" htmlFor="waitlist-email">
              {waitlist.emailLabel}
            </label>
            <input
              id="waitlist-email"
              type="email"
              autoComplete="email"
              placeholder={waitlist.emailPlaceholder}
              value={email}
              aria-invalid={feedbackType === 'error'}
              aria-describedby="waitlist-feedback"
              onChange={(event) => {
                setEmail(event.target.value)
                setFeedback('')
                setFeedbackType('')
              }}
            />
            <button className="button button-primary" type="submit">
              {waitlist.button}
            </button>
          </form>
          <p
            className={`waitlist-feedback${message ? ` is-${feedbackType || 'error'}` : ''}`}
            id="waitlist-feedback"
            aria-live="polite"
            role="status"
          >
            {message}
          </p>
          <p className="waitlist-count">
            {waitlist.count.replace('{count}', String(storedWaitlist.emails.length))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
