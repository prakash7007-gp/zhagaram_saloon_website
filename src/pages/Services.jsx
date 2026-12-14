import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Clock, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { images } from '../assets/images'
import { serviceCategories, services } from '../data/services'

const ritualSteps = [
  {
    number: '01',
    title: 'Arrive',
    copy: 'A warm welcome, a quiet corner for your things and a moment to settle before we begin.',
  },
  {
    number: '02',
    title: 'Consult',
    copy: 'We talk through your hair or skin, your routine and the look you have in mind. Clear pricing, no surprises.',
  },
  {
    number: '03',
    title: 'The ritual',
    copy: 'Your artist works with care, checking in as we go. The pace is yours; the detail is ours.',
  },
  {
    number: '04',
    title: 'Aftercare',
    copy: 'You leave knowing how to look after the finish at home — and when we would love to see you again.',
  },
]

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? services
      : services.filter((service) => service.category === activeCategory)

  return (
    <>
      <Seo
        title="Hair, Skin, Bridal & Spa Services"
        description="Explore 16 considered beauty services at Zhagaram — haircuts, colour, keratin, facials, bridal and occasion makeup, saree draping, nails, waxing, threading and body spa in Chennai."
        path="/services"
        image={images.pageServices}
      />

      <PageHero
        image={images.pageServices}
        alt="A hair stylist at work in the Zhagaram salon"
        eyebrow="The service menu"
        title={
          <>
            Every detail, <em>considered.</em>
          </>
        }
        description="Sixteen rituals spanning hair, skin, bridal artistry, nails and spa — each one shaped around you, and confirmed before we begin."
        cta={
          <Link to="/appointment" className="btn-lux">
            <span>Book your ritual</span>
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
        }
      />

      <section className="section services-page">
        <div className="shell">
          <SectionHeading
            eyebrow="Find your ritual"
            title={
              <>
                What would you like to <em>feel today?</em>
              </>
            }
            text="Browse by category or take your time through the full menu. If two services call to you, we can often combine them into one visit."
            action={
              <Link to="/pricing" className="text-link">
                View pricing
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            }
          />

          <div className="service-filters" role="group" aria-label="Filter services by category">
            {serviceCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={`service-filter ${activeCategory === category ? 'is-active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
                <span>
                  {category === 'All'
                    ? services.length
                    : services.filter((service) => service.category === category).length}
                </span>
              </button>
            ))}
          </div>

          <div className="service-grid" key={activeCategory}>
            {filtered.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>

          <div className="services-note-row">
            <p>
              <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
              Timings are a guide. Your artist will confirm the expected duration at consultation.
            </p>
            <p>
              <Sparkles size={14} strokeWidth={1.4} aria-hidden="true" />
              Prices are “from” and may vary with hair length, density and product choice.
            </p>
          </div>
        </div>
      </section>

      <section className="section ritual-section">
        <div className="shell">
          <SectionHeading
            eyebrow="How it unfolds"
            title={
              <>
                A ritual with <em>room to breathe.</em>
              </>
            }
            text="No conveyor belt. No pressure. Just a clear, calm path from hello to the mirror."
            theme="dark"
          />

          <div className="ritual-grid">
            {ritualSteps.map((step, index) => (
              <Reveal className="ritual-step" key={step.number} delay={index * 0.08} y={24}>
                <span className="ritual-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="ritual-includes" y={20}>
            <div>
              <h3>Every service includes</h3>
              <ul>
                <li>
                  <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                  A personal consultation
                </li>
                <li>
                  <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                  Clear pricing before we begin
                </li>
                <li>
                  <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                  Aftercare guidance to take home
                </li>
              </ul>
            </div>
            <Link to="/appointment?service=Salon%20consultation" className="btn-lux">
              <span>Start with a consultation</span>
              <ArrowUpRight size={16} strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Ready when you are"
        title={
          <>
            Choose the ritual. <em>We&apos;ll handle the rest.</em>
          </>
        }
        text="Book online in under a minute, or send us a message and we will help you decide what your hair or skin needs most."
        primaryTo="/appointment"
        primaryLabel="Book an appointment"
        secondaryTo="/pricing"
        secondaryLabel="See full pricing"
        image={images.ctaAlt}
        imageAlt="A calm salon treatment room with soft light"
      />
    </>
  )
}
