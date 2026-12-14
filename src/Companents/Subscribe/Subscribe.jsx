import React, { useState } from 'react'
import './Subscribe.css'

const Subscribe = () => {
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email.trim() || !email.includes('@')) {
      setIsError(true)
      setStatusMessage("Iltimos, to'g'ri email manzil kiriting.")
      return
    }

    if (!agreed) {
      setIsError(true)
      setStatusMessage("Xatlar olishga rozilik belgisini (галочка) bosing.")
      return
    }

    setIsError(false)
    setStatusMessage("Tabriklaymiz! Siz L.U.Y.E yangiliklariga muvaffaqiyatli obuna bo'ldingiz.")
    setEmail('')
    setAgreed(false)
  }

  return (
    <section className='subscribe-section'>
      <div className='container'>
        <div className='subscribe-card'>
          {/* Chap taraf */}
          <div className='subscribe-left'>
            <h2 className='subscribe-title'>
              SUBSCRIBE <br />
              TO <span>L.U.Y.E</span>
            </h2>
            <p className='subscribe-subtitle'>
              Level Up Your Email Newsletter
            </p>
          </div>

          {/* O'ng taraf */}
          <div className='subscribe-right'>
            <p className='subscribe-desc'>
              Our aim is to level up your email marketing to world-class standards. We want
              to bring joy to your readers and deliver excellent ROI for your business.
              That&apos;s why we created our email newsletter.
            </p>

            <p className='subscribe-desc'>
              But here is the thing: it&apos;s not just about us promoting our agency services
              (we promise!). In our emails, we share valuable advice and practical tips based
              on our own experiences. Our goal is to help you enhance your email marketing
              without breaking the bank.
            </p>

            <p className='subscribe-cta-text'>
              Let&apos;s join forces and make your emails shine!
            </p>

            <h3 className='subscribe-form-heading'>SUBSCRIBE TO L.U.Y.E.</h3>

            <form className='subscribe-form' onSubmit={handleSubmit} noValidate>
              <div className='input-group'>
                <input
                  type='email'
                  className='subscribe-input'
                  placeholder='Your Email'
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (statusMessage) setStatusMessage('')
                  }}
                />
                <button type='submit' className='subscribe-btn'>
                  SUBSCRIBE
                </button>
              </div>

              <label className='consent-label'>
                <input
                  type='checkbox'
                  className='consent-checkbox'
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked)
                    if (statusMessage) setStatusMessage('')
                  }}
                />
                <span className='custom-checkbox' aria-hidden='true'></span>
                <span className='consent-text'>Согласие на получение писем?</span>
              </label>

              {statusMessage && (
                <p className={`subscribe-status ${isError ? 'is-error' : 'is-success'}`}>
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Subscribe
