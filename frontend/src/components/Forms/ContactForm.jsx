import { useState } from 'react'

function ContactForm() {
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission delay
    setTimeout(() => {
      setIsSubmitting(false)
      setShowSuccessModal(true)
      e.target.reset()
    }, 800)
  }

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required disabled={isSubmitting} />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required disabled={isSubmitting} />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required disabled={isSubmitting}></textarea>
        </div>
        <button type="submit" className="cta-button" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send Message'}
        </button>
      </form>

      {showSuccessModal && (
        <div
          className="success-modal-overlay"
          onClick={() => setShowSuccessModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-modal-title"
        >
          <div
            className="success-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="success-modal-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" fill="none" className="success-modal-icon-circle" />
                <path d="M20 32l8 8 16-16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="success-modal-icon-check" />
              </svg>
            </div>
            <h3 id="success-modal-title" className="success-modal-title">Message sent</h3>
            <p className="success-modal-text">
              Thanks for reaching out. We&apos;ll get back to you within 24 hours.
            </p>
            <button
              type="button"
              className="success-modal-close cta-button"
              onClick={() => setShowSuccessModal(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default ContactForm
