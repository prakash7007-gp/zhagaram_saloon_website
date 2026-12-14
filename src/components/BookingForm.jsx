import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  MessageSquare,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { services, serviceCategories } from '../data/services'
import { site, whatsappLink } from '../config/site'

const CONSULTATIONS = ['Salon consultation', 'Bridal consultation']

const TIME_SLOTS = (() => {
  const slots = []
  for (let hour = 10; hour <= 19; hour += 1) {
    for (const minutes of [0, 30]) {
      if (hour === 19 && minutes === 30) continue
      const suffix = hour >= 12 ? 'pm' : 'am'
      const displayHour = hour > 12 ? hour - 12 : hour
      slots.push(`${displayHour}:${String(minutes).padStart(2, '0')} ${suffix}`)
    }
  }
  return slots
})()

const toDateInputValue = (date) => {
  const offset = date.getTimezoneOffset()
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10)
}

const packageMessage = (name) =>
  name ? `I'm interested in ${/^the\s/i.test(name) ? name : `the ${name}`} package.` : ''

export default function BookingForm() {
  const [searchParams, setSearchParams] = useSearchParams()
  const prefersReduced = useReducedMotion()
  const formRef = useRef(null)
  const successRef = useRef(null)

  const requestedService = searchParams.get('service') || ''
  const requestedPackage = searchParams.get('package') || ''
  const validServices = useMemo(
    () => [...services.map((service) => service.title), ...CONSULTATIONS],
    [],
  )

  const today = useMemo(() => toDateInputValue(new Date()), [])
  const maxDate = useMemo(() => {
    const date = new Date()
    date.setFullYear(date.getFullYear() + 1)
    return toDateInputValue(date)
  }, [])

  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: validServices.includes(requestedService) ? requestedService : '',
    date: '',
    time: '',
    message: packageMessage(requestedPackage),
  })
  const [errors, setErrors] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [submitted, setSubmitted] = useState(null)
  const [whatsappUrl, setWhatsappUrl] = useState('')

  useEffect(() => {
    if (!requestedService || !validServices.includes(requestedService)) return
    setForm((current) => ({ ...current, service: requestedService }))
  }, [requestedService, validServices])

  useEffect(() => {
    if (!requestedPackage) return
    setForm((current) => ({
      ...current,
      message: current.message || packageMessage(requestedPackage),
    }))
  }, [requestedPackage])

  const selectedService = services.find((service) => service.title === form.service)
  const errorCount = Object.keys(errors).filter((key) => errors[key]).length

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const validate = () => {
    const nextErrors = {}
    const digits = form.phone.replace(/\D/g, '')

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please tell us your name.'
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'A mobile number helps us confirm your appointment.'
    } else if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid mobile number with 10 to 15 digits.'
    }
    if (!form.service) {
      nextErrors.service = 'Please choose a service.'
    }
    if (!form.date) {
      nextErrors.date = 'Please choose a preferred date.'
    } else if (form.date < today) {
      nextErrors.date = 'Please choose today or a future date.'
    }
    if (!form.time) {
      nextErrors.time = 'Please choose a preferred time.'
    }

    return nextErrors
  }

  const scrollToFirstError = (nextErrors) => {
    const firstField = Object.keys(nextErrors)[0]
    if (!firstField || !formRef.current) return
    const field = formRef.current.querySelector(`[name="${firstField}"]`)
    if (!field) return
    field.focus({ preventScroll: true })
    field.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setAttempted(true)
    const nextErrors = validate()

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      window.requestAnimationFrame(() => scrollToFirstError(nextErrors))
      return
    }

    const dateLabel = new Date(`${form.date}T12:00:00`).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

    const lines = [
      'Hello Zhagaram Beauty Salon,',
      '',
      "I'd like to request an appointment.",
      '',
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Preferred date: ${dateLabel}`,
      `Preferred time: ${form.time}`,
    ]

    if (form.message.trim()) {
      lines.push('', `Note: ${form.message.trim()}`)
    }

    lines.push('', 'Please confirm availability. Thank you.')

    const url = whatsappLink(lines.join('\n'))
    setWhatsappUrl(url)
    setSubmitted({
      name: form.name.trim(),
      phone: form.phone.trim(),
      service: form.service,
      date: dateLabel,
      time: form.time,
      message: form.message.trim(),
    })
    setErrors({})
    window.open(url, '_blank', 'noopener,noreferrer')

    window.setTimeout(() => {
      successRef.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      })
    }, 160)
  }

  const resetForm = () => {
    setForm({
      name: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      message: '',
    })
    setErrors({})
    setAttempted(false)
    setSubmitted(null)
    setWhatsappUrl('')
    setSearchParams({}, { replace: true })
  }

  return (
    <div className="booking-form-wrap">
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="success"
            ref={successRef}
            className="booking-success"
            role="status"
            aria-live="polite"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="booking-success-icon" aria-hidden="true">
              <Check size={27} strokeWidth={1.6} />
            </span>
            <p className="eyebrow">Request prepared</p>
            <h2 className="booking-success-title">
              Your moment is <em>on its way.</em>
            </h2>
            <p className="booking-success-copy">
              Your details are ready in WhatsApp. Press send there to reach our team — we will confirm
              your appointment personally.
            </p>

            <dl className="booking-summary">
              <div>
                <dt>Name</dt>
                <dd>{submitted.name}</dd>
              </div>
              <div>
                <dt>Service</dt>
                <dd>{submitted.service}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{submitted.date}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{submitted.time}</dd>
              </div>
              <div>
                <dt>Mobile</dt>
                <dd>{submitted.phone}</dd>
              </div>
            </dl>

            {submitted.message && (
              <div className="booking-summary-note">
                <span>Note</span>
                <p>{submitted.message}</p>
              </div>
            )}

            <div className="booking-success-actions">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-lux">
                <WhatsAppIcon size={17} />
                <span>Open WhatsApp again</span>
              </a>
              <button type="button" className="text-link" onClick={resetForm}>
                <RotateCcw size={14} strokeWidth={1.6} />
                Start a new request
              </button>
            </div>

            <div className="booking-success-contact">
              <p>If WhatsApp did not open, or you would rather speak to us:</p>
              <a href={`tel:${site.phoneHref}`}>
                <Phone size={14} strokeWidth={1.6} />
                {site.phone}
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            className="booking-form"
            onSubmit={handleSubmit}
            noValidate
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.35 }}
          >
            <div className="booking-form-head">
              <p className="eyebrow">Appointment request</p>
              <h2 className="booking-form-title">
                Tell us a little about <em>your moment.</em>
              </h2>
              <p className="booking-form-intro">
                Fill in your details below. We will open WhatsApp with your request ready to send — no
                account, no waiting on hold.
              </p>
            </div>

            {attempted && errorCount > 0 && (
              <div className="form-alert" role="alert" aria-live="assertive">
                <AlertCircle size={17} strokeWidth={1.6} />
                <span>Please check the highlighted fields and try again.</span>
              </div>
            )}

            <div className="form-grid">
              <div className="field">
                <label htmlFor="booking-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="How should we greet you?"
                  value={form.name}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                />
                {errors.name && (
                  <p className="field-error" id="booking-name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="booking-phone">
                  Mobile number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  value={form.phone}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                />
                {errors.phone && (
                  <p className="field-error" id="booking-phone-error">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="field field--full">
                <label htmlFor="booking-service">
                  Service <span aria-hidden="true">*</span>
                </label>
                <div className="select-wrap">
                  <select
                    id="booking-service"
                    name="service"
                    value={form.service}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'booking-service-error' : undefined}
                  >
                    <option value="">Choose your ritual</option>
                    <optgroup label="Consultations">
                      {CONSULTATIONS.map((consultation) => (
                        <option key={consultation} value={consultation}>
                          {consultation}
                        </option>
                      ))}
                    </optgroup>
                    {serviceCategories
                      .filter((category) => category !== 'All')
                      .map((category) => (
                        <optgroup key={category} label={category}>
                          {services
                            .filter((service) => service.category === category)
                            .map((service) => (
                              <option key={service.slug} value={service.title}>
                                {service.title}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                  </select>
                </div>
                {selectedService && (
                  <p className="field-hint">
                    <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
                    {selectedService.duration} · {selectedService.price}
                  </p>
                )}
                {errors.service && (
                  <p className="field-error" id="booking-service-error">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="booking-date">
                  Preferred date <span aria-hidden="true">*</span>
                </label>
                <div className="input-icon-wrap">
                  <CalendarDays size={16} strokeWidth={1.5} aria-hidden="true" />
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={today}
                    max={maxDate}
                    value={form.date}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'booking-date-error' : undefined}
                  />
                </div>
                {errors.date && (
                  <p className="field-error" id="booking-date-error">
                    {errors.date}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="booking-time">
                  Preferred time <span aria-hidden="true">*</span>
                </label>
                <div className="select-wrap">
                  <select
                    id="booking-time"
                    name="time"
                    value={form.time}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? 'booking-time-error' : undefined}
                  >
                    <option value="">Choose a time</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                    <option value="Flexible — please advise">Flexible — please advise</option>
                  </select>
                </div>
                {errors.time && (
                  <p className="field-error" id="booking-time-error">
                    {errors.time}
                  </p>
                )}
              </div>

              <div className="field field--full">
                <div className="field-label-row">
                  <label htmlFor="booking-message">A note for our team</label>
                  <span className="field-count">{form.message.length}/500</span>
                </div>
                <div className="textarea-wrap">
                  <MessageSquare size={16} strokeWidth={1.5} aria-hidden="true" />
                  <textarea
                    id="booking-message"
                    name="message"
                    rows="4"
                    maxLength="500"
                    placeholder="Occasion, inspiration, allergies, or anything we should know…"
                    value={form.message}
                    onChange={updateField}
                  />
                </div>
              </div>
            </div>

            <div className="booking-form-foot">
              <button type="submit" className="btn-lux booking-submit">
                <WhatsAppIcon size={18} />
                <span>Request appointment on WhatsApp</span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </button>
              <p className="booking-privacy">
                <ShieldCheck size={14} strokeWidth={1.5} aria-hidden="true" />
                This opens WhatsApp with your details filled in. Nothing is sent until you press send.
              </p>
              <p className="booking-call">
                Prefer to speak?{' '}
                <a href={`tel:${site.phoneHref}`}>
                  <Phone size={13} strokeWidth={1.6} />
                  {site.phone}
                </a>
              </p>
            </div>

            <div className="booking-form-aside-note">
              <Sparkles size={15} strokeWidth={1.4} aria-hidden="true" />
              <span>{site.bookingNote}</span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
