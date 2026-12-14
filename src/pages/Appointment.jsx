import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Mail, Phone, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import BookingForm from '../components/BookingForm'
import Reveal from '../components/Reveal'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { images } from '../assets/images'
import { site, whatsappLink } from '../config/site'

const nextSteps = [
  {
    number: '01',
    title: 'Send your request',
    copy: 'Your details open in WhatsApp, ready to send. Nothing is reserved until our team replies.',
  },
  {
    number: '02',
    title: 'We confirm',
    copy: 'We check availability, match the right artist and confirm your time, service and quote.',
  },
  {
    number: '03',
    title: 'Arrive & exhale',
    copy: 'Come ten minutes early if you can. We will begin with a consultation and take it from there.',
  },
]

export default function Appointment() {
  return (
    <>
      <Seo
        title="Book an Appointment"
        description="Request your appointment at Zhagaram Beauty Salon in Chennai. Choose your service, preferred date and time, and send your request directly on WhatsApp."
        path="/appointment"
        image={images.pageAppointment}
      />

      <PageHero
        image={images.pageAppointment}
        alt="Bridal makeup artistry in soft, warm light"
        eyebrow="Appointments"
        title={
          <>
            Reserve your <em>moment.</em>
          </>
        }
        description="A few details, a preferred time, and we will take care of the rest. Appointments are confirmed personally by our team on WhatsApp."
        size="compact"
      />

      <section className="section booking-page-section">
        <div className="shell booking-page-grid">
          <div className="booking-main">
            <BookingForm />
          </div>

          <aside className="booking-sidebar" aria-label="Appointment information">
            <Reveal className="booking-aside-image" y={24}>
              <img
                src={images.welcomeSmall}
                alt="A composed, luminous portrait from the Zhagaram portfolio"
                width="700"
                height="700"
                loading="lazy"
                decoding="async"
              />
              <div className="booking-aside-image-caption">
                <Sparkles size={15} strokeWidth={1.4} aria-hidden="true" />
                <span>Beauty that feels like you.</span>
              </div>
            </Reveal>

            <Reveal className="booking-aside-card" delay={0.06} y={22}>
              <p className="eyebrow">What happens next</p>
              <h2 className="booking-aside-title">From request to <em>relaxation.</em></h2>
              <ol className="booking-steps">
                {nextSteps.map((step) => (
                  <li key={step.number}>
                    <span>{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="booking-aside-card booking-contact-card" delay={0.1} y={22}>
              <p className="eyebrow">Prefer to talk?</p>
              <h3>We are one message away.</h3>
              <div className="booking-contact-links">
                <a href={`tel:${site.phoneHref}`}>
                  <Phone size={16} strokeWidth={1.5} />
                  <span>{site.phone}</span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={17} />
                  <span>Chat on WhatsApp</span>
                </a>
                <a href={`mailto:${site.email}`}>
                  <Mail size={16} strokeWidth={1.5} />
                  <span>{site.email}</span>
                </a>
              </div>
            </Reveal>

            <Reveal className="booking-aside-card booking-hours-card" delay={0.14} y={22}>
              <div className="booking-hours-head">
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
              <Link to="/contact" className="text-link">
                Visit & directions
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            </Reveal>

            <Reveal className="booking-aside-bridal" delay={0.18} y={22}>
              <p>Planning a wedding?</p>
              <Link to="/bridal">
                Explore the bridal studio
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
