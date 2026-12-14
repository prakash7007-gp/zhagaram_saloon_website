import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { images } from '../assets/images'
import { site, whatsappLink } from '../config/site'

function ContactForm() {
  const prefersReduced = useReducedMotion()
  const formRef = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [submitted, setSubmitted] = useState(null)
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setAttempted(true)

    const nextErrors = {}
    const digits = form.phone.replace(/\D/g, '')

    if (form.name.trim().length < 2) nextErrors.name = 'Please tell us your name.'
    if (form.phone && (digits.length < 10 || digits.length > 15)) {
      nextErrors.phone = 'Please enter a valid mobile number, or leave it blank.'
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please check your email address.'
    }
    if (form.message.trim().length < 5) nextErrors.message = 'Please add a short message.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstField = Object.keys(nextErrors)[0]
      window.requestAnimationFrame(() => {
        const field = formRef.current?.querySelector(`[name="${firstField}"]`)
        field?.focus({ preventScroll: true })
        field?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' })
      })
      return
    }

    const lines = [
      'Hello Zhagaram Beauty Salon,',
      '',
      `Name: ${form.name.trim()}`,
    ]
    if (form.phone.trim()) lines.push(`Mobile: ${form.phone.trim()}`)
    if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`)
    lines.push('', form.message.trim())

    const url = whatsappLink(lines.join('\n'))
    setWhatsappUrl(url)
    setSubmitted({ name: form.name.trim(), message: form.message.trim() })
    setErrors({})
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const resetForm = () => {
    setForm({ name: '', phone: '', email: '', message: '' })
    setErrors({})
    setAttempted(false)
    setSubmitted(null)
    setWhatsappUrl('')
  }

  const errorCount = Object.keys(errors).filter((key) => errors[key]).length

  return (
    <div className="contact-form-card">
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            className="contact-form-success"
            key="contact-success"
            role="status"
            aria-live="polite"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0 : 0.45 }}
          >
            <span className="booking-success-icon" aria-hidden="true">
              <Check size={26} strokeWidth={1.6} />
            </span>
            <p className="eyebrow">Message prepared</p>
            <h3>
              Thank you, <em>{submitted.name}.</em>
            </h3>
            <p>
              Your message is ready in WhatsApp — press send there and our team will reply as soon as
              we can.
            </p>
            <div className="contact-form-success-actions">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-lux">
                <WhatsAppIcon size={17} />
                <span>Open WhatsApp again</span>
              </a>
              <button type="button" className="text-link" onClick={resetForm}>
                <RotateCcw size={14} strokeWidth={1.6} />
                Write another message
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            ref={formRef}
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.3 }}
          >
            <div className="contact-form-head">
              <p className="eyebrow">Write to us</p>
              <h2>
                We&apos;d love to <em>hear from you.</em>
              </h2>
              <p>Questions, bridal enquiries or a service you cannot find — send us a note.</p>
            </div>

            {attempted && errorCount > 0 && (
              <div className="form-alert" role="alert">
                <span>Please check the highlighted fields.</span>
              </div>
            )}

            <div className="form-grid">
              <div className="field">
                <label htmlFor="contact-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <p className="field-error" id="contact-name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="contact-phone">Mobile number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  value={form.phone}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                />
                {errors.phone && (
                  <p className="field-error" id="contact-phone-error">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="field field--full">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <p className="field-error" id="contact-email-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field field--full">
                <label htmlFor="contact-message">
                  Your message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <p className="field-error" id="contact-message-error">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <button type="submit" className="btn-lux contact-submit">
              <Send size={16} strokeWidth={1.6} />
              <span>Send via WhatsApp</span>
            </button>
            <p className="contact-form-note">
              This opens WhatsApp with your message ready to send. We reply during salon hours.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.address.mapQuery,
  )}&output=embed`

  return (
    <>
      <Seo
        title="Contact & Visit the Salon"
        description="Contact Zhagaram Beauty Salon in Chennai. Call, WhatsApp or send a message, find our opening hours and plan your visit to the atelier."
        path="/contact"
        image={images.pageContact}
      />

      <PageHero
        image={images.pageContact}
        alt="The welcoming interior of Zhagaram Beauty Salon"
        eyebrow="Contact"
        title={
          <>
            Come say <em>hello.</em>
          </>
        }
        description="Questions, appointments or simply a hello — we are here. By appointment, in Chennai."
        cta={
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-lux">
            <WhatsAppIcon size={17} />
            <span>Chat on WhatsApp</span>
          </a>
        }
      />

      <section className="section contact-section">
        <div className="shell contact-grid">
          <Reveal className="contact-info">
            <p className="eyebrow">We&apos;re listening</p>
            <h2 className="section-title">
              A conversation is <em>the beginning.</em>
            </h2>
            <p className="contact-lede">
              Tell us what you have in mind, or ask us anything about the salon, our services or your
              bridal morning. We will answer personally.
            </p>

            <div className="contact-cards">
              <a href={`tel:${site.phoneHref}`} className="contact-card">
                <span className="contact-card-icon" aria-hidden="true">
                  <Phone size={19} strokeWidth={1.4} />
                </span>
                <span>
                  <small>Call the salon</small>
                  <strong>{site.phone}</strong>
                </span>
                <ArrowUpRight size={15} strokeWidth={1.5} className="contact-card-arrow" aria-hidden="true" />
              </a>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <span className="contact-card-icon" aria-hidden="true">
                  <WhatsAppIcon size={19} />
                </span>
                <span>
                  <small>WhatsApp</small>
                  <strong>Message the atelier</strong>
                </span>
                <ArrowUpRight size={15} strokeWidth={1.5} className="contact-card-arrow" aria-hidden="true" />
              </a>

              <a href={`mailto:${site.email}`} className="contact-card">
                <span className="contact-card-icon" aria-hidden="true">
                  <Mail size={19} strokeWidth={1.4} />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{site.email}</strong>
                </span>
                <ArrowUpRight size={15} strokeWidth={1.5} className="contact-card-arrow" aria-hidden="true" />
              </a>

              <div className="contact-card contact-card--static">
                <span className="contact-card-icon" aria-hidden="true">
                  <MapPin size={19} strokeWidth={1.4} />
                </span>
                <span>
                  <small>Visit</small>
                  <strong>{site.address.display}</strong>
                  <em>{site.address.note}</em>
                </span>
              </div>
            </div>

            <div className="contact-hours">
              <div className="contact-hours-head">
                <Clock size={17} strokeWidth={1.4} aria-hidden="true" />
                <h3>Salon hours</h3>
              </div>
              <dl>
                {site.hours.map((entry) => (
                  <div key={entry.day}>
                    <dt>{entry.day}</dt>
                    <dd>{entry.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="contact-socials">
              <span>Follow the atelier</span>
              <div>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zhagaram on Instagram"
                >
                  <Instagram size={17} strokeWidth={1.5} />
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zhagaram on Facebook"
                >
                  <Facebook size={17} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-form-column" delay={0.1} y={26}>
            <ContactForm />
            <div className="contact-bridal-note">
              <span>Planning a wedding?</span>
              <Link to="/bridal">
                Visit the bridal studio
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="contact-map-section">
        <div className="contact-map-frame">
          <iframe
            src={mapSrc}
            title="Zhagaram Beauty Salon location on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="contact-map-card">
            <span className="eyebrow">Find us</span>
            <h2>
              Chennai,
              <br />
              Tamil Nadu.
            </h2>
            <p>{site.address.note}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                site.address.mapQuery,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <Navigation size={15} strokeWidth={1.5} />
              Open directions
            </a>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Appointments"
        title={
          <>
            Skip the back-and-forth. <em>Book in a minute.</em>
          </>
        }
        text="Choose your service, date and time. We will confirm the details personally on WhatsApp."
        primaryTo="/appointment"
        primaryLabel="Book an appointment"
        secondaryTo="/services"
        secondaryLabel="Explore services"
        image={images.ctaAlt}
        imageAlt="A calm, softly lit treatment room at the salon"
      />
    </>
  )
}
