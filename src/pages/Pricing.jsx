import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Info } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import PackageCard from '../components/PackageCard'
import Reveal from '../components/Reveal'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'
import { images } from '../assets/images'
import { packages, pricingNotes } from '../data/pricing'
import { pricingFaqs } from '../data/faqs'
import { serviceCategories, services } from '../data/services'

const menuCategories = serviceCategories.filter((category) => category !== 'All')

export default function Pricing() {
  return (
    <>
      <Seo
        title="Salon Packages & Service Pricing"
        description="Explore indicative pricing for hair, skin, bridal, nails and spa services at Zhagaram Beauty Salon in Chennai, plus signature packages and bridal collections."
        path="/pricing"
        image={images.pagePricing}
      />

      <PageHero
        image={images.pagePricing}
        alt="Makeup brushes and beauty details in soft, warm light"
        eyebrow="Pricing"
        title={
          <>
            The price of <em>pause.</em>
          </>
        }
        description="Considered packages and an indicative service menu, with every final quote confirmed at consultation — before we begin."
        cta={
          <Link to="/appointment" className="btn-lux">
            <span>Book your ritual</span>
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
        }
      />

      <section className="section pricing-packages-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Signature packages"
            title={
              <>
                An invitation to <em>indulge.</em>
              </>
            }
            text="Three considered ways to experience the atelier. Each is a starting point — we will tailor the details to your hair, skin and the time you have."
            align="center"
          />

          <div className="package-grid">
            {packages.map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} index={index} />
            ))}
          </div>

          <p className="pricing-preview-note">
            Package prices are indicative. Final pricing depends on hair length, products, artist and
            any additions discussed at consultation.
          </p>
        </div>
      </section>

      <section className="section price-menu-section" id="service-menu">
        <div className="shell">
          <SectionHeading
            eyebrow="The service menu"
            title={
              <>
                Every service, <em>clearly priced.</em>
              </>
            }
            text="Prices marked “from” are the starting point. Your artist will confirm the exact quote at consultation, based on hair length, density, product choice and time."
          />

          <div className="price-menu-nav" aria-label="Jump to pricing category">
            {menuCategories.map((category) => (
              <a key={category} href={`#price-${category.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}>
                {category}
              </a>
            ))}
          </div>

          <div className="price-menu">
            {menuCategories.map((category) => (
              <div
                className="price-group"
                key={category}
                id={`price-${category.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`}
              >
                <div className="price-group-head">
                  <h3>{category}</h3>
                  <span>{services.filter((service) => service.category === category).length} services</span>
                </div>

                <div className="price-rows">
                  {services
                    .filter((service) => service.category === category)
                    .map((service) => (
                      <div className="price-row" key={service.slug}>
                        <div className="price-row-main">
                          <h4>{service.title}</h4>
                          <p>{service.tag}</p>
                        </div>
                        <span className="price-row-duration">
                          <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
                          {service.duration}
                        </span>
                        <span className="price-row-price">{service.price}</span>
                        <Link
                          to={`/appointment?service=${encodeURIComponent(service.title)}`}
                          className="price-row-link"
                          aria-label={`Book ${service.title}`}
                        >
                          <ArrowUpRight size={16} strokeWidth={1.5} />
                        </Link>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <Reveal className="pricing-notes" y={20}>
            <div className="pricing-notes-head">
              <Info size={17} strokeWidth={1.5} aria-hidden="true" />
              <h3>Good to know</h3>
            </div>
            <ul>
              {pricingNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <div className="pricing-notes-actions">
              <Link to="/appointment?service=Salon%20consultation" className="btn-lux">
                <span>Book a consultation</span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </Link>
              <Link to="/contact" className="text-link">
                Ask a pricing question
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section pricing-faq-section">
        <div className="shell faq-layout">
          <Reveal className="faq-intro">
            <p className="eyebrow">Pricing questions</p>
            <h2 className="section-title">
              Clear, before <em>we begin.</em>
            </h2>
            <p>
              No surprises at the desk. If anything is unclear, ask us before your appointment — we
              would much rather explain than have you wonder.
            </p>
            <Link to="/contact" className="btn-outline">
              Contact the salon
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </Reveal>
          <Reveal className="faq-wrap" delay={0.1}>
            <FAQ items={pricingFaqs} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Reserve your ritual"
        title={
          <>
            Beautiful care, <em>clearly considered.</em>
          </>
        }
        text="Book the service you have in mind, or begin with a consultation and let us build the right plan together."
        primaryTo="/appointment"
        primaryLabel="Book an appointment"
        secondaryTo="/services"
        secondaryLabel="View all services"
        image={images.ctaAlt}
        imageAlt="Softly lit treatment room at Zhagaram"
      />
    </>
  )
}
