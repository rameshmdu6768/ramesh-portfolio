import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { portfolioData } from '../data/portfolioData'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateContactForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

export function Contact() {
  const { contact } = portfolioData
  const [formValues, setFormValues] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateContactForm(formValues)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmittedData(null)
      return
    }

    setErrors({})
    setSubmittedData({ ...formValues })
    setFormValues(INITIAL_FORM)
  }

  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="section-header mb-5">
          <span className="section-eyebrow">Contact Me</span>
          <h2 className="section-title mt-2 mb-2">Get In Touch</h2>
          <p className="section-lead mb-0">
            Open to PHP / Laravel full-stack opportunities. Reach out using the
            contact details or send a message below.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="surface-card h-100 p-4 p-md-5 d-flex flex-column justify-content-between">
              <div>
                <h3 className="card-heading h4 mb-3">Contact Details</h3>
                <p className="card-text mb-4">
                  Currently based in {contact.location} and available as an{' '}
                  <strong className="text-light">{contact.availability}</strong>.
                </p>

                <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
                  <li className="contact-item d-flex align-items-start gap-3">
                    <div className="icon-badge flex-shrink-0">
                      <Mail size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="meta-label d-block">Email</span>
                      {contact.emailIsPlaceholder ? (
                        <span className="contact-value text-break">
                          {contact.email}{' '}
                          <span className="placeholder-tag">(Placeholder)</span>
                        </span>
                      ) : (
                        <a href={`mailto:${contact.email}`} className="contact-link">
                          {contact.email}
                        </a>
                      )}
                    </div>
                  </li>

                  <li className="contact-item d-flex align-items-start gap-3">
                    <div className="icon-badge flex-shrink-0">
                      <Phone size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="meta-label d-block">Phone</span>
                      {contact.phoneIsPlaceholder ? (
                        <span className="contact-value">
                          {contact.phone}{' '}
                          <span className="placeholder-tag">(Placeholder)</span>
                        </span>
                      ) : (
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                          className="contact-link"
                        >
                          {contact.phone}
                        </a>
                      )}
                    </div>
                  </li>

                  <li className="contact-item d-flex align-items-start gap-3">
                    <div className="icon-badge flex-shrink-0">
                      <LinkedinIcon size={18} />
                    </div>
                    <div>
                      <span className="meta-label d-block">LinkedIn</span>
                      {contact.linkedinIsPlaceholder ? (
                        <span className="contact-value text-break">
                          {contact.linkedinLabel}{' '}
                          <span className="placeholder-tag">(Placeholder)</span>
                        </span>
                      ) : (
                        <a
                          href={contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-link"
                        >
                          {contact.linkedinLabel}
                        </a>
                      )}
                    </div>
                  </li>

                  <li className="contact-item d-flex align-items-start gap-3">
                    <div className="icon-badge flex-shrink-0">
                      <GithubIcon size={18} />
                    </div>
                    <div>
                      <span className="meta-label d-block">GitHub</span>
                      <a
                        href={contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link text-break"
                      >
                        {contact.githubLabel}
                      </a>
                    </div>
                  </li>

                  <li className="contact-item d-flex align-items-start gap-3">
                    <div className="icon-badge flex-shrink-0">
                      <MapPin size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="meta-label d-block">Location</span>
                      <span className="contact-value">{contact.location}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="surface-card h-100 p-4 p-md-5">
              <h3 className="card-heading h4 mb-3">Send a Message</h3>

              {submittedData && (
                <div
                  className="alert form-alert-success d-flex align-items-start gap-2 mb-4"
                  role="status"
                >
                  <CheckCircle2 size={18} className="flex-shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <strong>Message validated!</strong> Thank you,{' '}
                    {submittedData.name}. Your message has been prepared (connect a
                    backend endpoint or Formspree/Laravel API in{' '}
                    <code>Contact.jsx</code> to deliver emails directly).
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="contact-name" className="form-label portfolio-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={`form-control portfolio-input ${
                        errors.name ? 'is-invalid' : ''
                      }`}
                      placeholder="Your full name"
                      value={formValues.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                    />
                    {errors.name && (
                      <div id="error-name" className="invalid-feedback d-flex align-items-center gap-1">
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contact-email" className="form-label portfolio-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={`form-control portfolio-input ${
                        errors.email ? 'is-invalid' : ''
                      }`}
                      placeholder="you@example.com"
                      value={formValues.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                    />
                    {errors.email && (
                      <div id="error-email" className="invalid-feedback d-flex align-items-center gap-1">
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-subject" className="form-label portfolio-label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      className={`form-control portfolio-input ${
                        errors.subject ? 'is-invalid' : ''
                      }`}
                      placeholder="Project inquiry or job opportunity"
                      value={formValues.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'error-subject' : undefined}
                    />
                    {errors.subject && (
                      <div id="error-subject" className="invalid-feedback d-flex align-items-center gap-1">
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-message" className="form-label portfolio-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      className={`form-control portfolio-input ${
                        errors.message ? 'is-invalid' : ''
                      }`}
                      placeholder="Write your message here..."
                      value={formValues.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                    />
                    {errors.message && (
                      <div id="error-message" className="invalid-feedback d-flex align-items-center gap-1">
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.message}</span>
                      </div>
                    )}
                  </div>

                  <div className="col-12 pt-2">
                    <button
                      type="submit"
                      className="btn btn-primary-glow d-inline-flex align-items-center gap-2 px-4 py-2.5"
                    >
                      <Send size={16} aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
