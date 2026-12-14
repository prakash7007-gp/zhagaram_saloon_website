import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Crown,
  Flower2,
  Gem,
  Layers,
  PartyPopper,
  Sparkles,
} from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import PackageCard from '../components/PackageCard'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'
import { images } from '../assets/images'
import { bridalPackages } from '../data/pricing'
import { bridalFaqs } from '../data/faqs'
import { galleryItems } from '../data/gallery'

const bridalServices = [
  {
    icon: Crown,
    title: 'Bridal makeup',
    copy: 'A long-wear, camera-ready look built around your features, your outfit and the light of your venue.',
    price: 'From ₹18,000',
  },
  {
    icon: Sparkles,
    title: 'Bridal hair',
    copy: 'Soft waves, a sculpted bun or a fresh, modern finish — planned with your drape and jewellery.',
    price: 'From ₹6,000',
  },
  {
    icon: Layers,
    title: 'Saree & lehenga draping',
    copy: 'A comfortable, precise drape in the style you love, with pinning that lasts through the last photograph.',
    price: 'From ₹1,500',
  },
  {
    icon: Gem,
    title: 'Engagement & reception',
    copy: 'A different mood for every celebration — luminous, romantic or quietly dramatic.',
    price: 'From ₹8,500',
  },
  {
    icon: PartyPopper,
    title: 'Bridal party & family',
    copy: 'Hair and makeup for the people around you, planned into the morning so no one is left waiting.',
    price: 'On request',
  },
  {
    icon: Flower2,
    title: 'Pre-bridal skin rituals',
    copy: 'A considered countdown of facials and care so your skin arrives at the wedding feeling its best.',
    price: 'From ₹1,800',
  },
]

const journey = [
  {
    number: '01',
    title: 'The consultation',
    copy: 'We begin with a conversation — your venue, your outfit, your inspiration, the people around you and how you want to feel. We build a beauty timeline from there.',
  },
  {
    number: '02',
    title: 'The trial',
    copy: 'A full makeup and hair trial, photographed in daylight. We refine the look until it feels unmistakably you, and note every detail for the wedding morning.',
  },
  {
    number: '03',
    title: 'The countdown',
    copy: 'Pre-bridal skin rituals, hair care and honest advice. Nothing experimental in the final weeks — only thoughtful preparation.',
  },
  {
    number: '04',
    title: 'The morning',
    copy: 'We arrive early, set up calmly and work through the timeline. You get ready with your people, while we take care of the details.',
  },
]

const bridalGallery = galleryItems.filter((item) => item.category === 'Bridal').slice(0, 4)

export default function Bridal() {
  return (
    <>
      <Seo
        title="Bridal Studio — Makeup, Hair & Draping"
        description="The Zhagaram Bridal Studio in Chennai offers bridal makeup, hair, saree and lehenga draping, engagement looks and pre-bridal skin rituals. Enquire about bridal packages and trials."
        path="/bridal"
        image={images.pageBridal}
      />

      <PageHero
        image={images.pageBridal}
        alt="Bride in soft light with a composed, luminous bridal look"
        eyebrow="The bridal studio"
        title={
          <>
            Artistry for the moment that is <em>wholly yours.</em>
          </>
        }
        description="A private bridal experience for the woman who wants to look like herself — only calmer, brighter and ready for every photograph."
        cta={
          <Link to="/appointment?service=Bridal%20consultation" className="btn-lux">
            <span>Enquire about bridal</span>
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
        }
      />

      <section className="section bridal-intro-section">
        <div className="shell bridal-intro-grid">
          <Reveal className="bridal-intro-media" y={26}>
            <img
              src={images.bridal}
              alt="Traditional bridal portrait in red and gold"
              width="1300"
              height="1700"
              loading="lazy"
              decoding="async"
            />
            <span className="bridal-intro-badge">
              <span>Private consultations</span>
              <span>By appointment</span>
            </span>
          </Reveal>

          <Reveal className="bridal-intro-copy" delay={0.12}>
            <p className="eyebrow">Your morning, considered</p>
            <h2 className="section-title">
              A calm beginning to the day you&apos;ll <em>remember forever.</em>
            </h2>
            <p className="bridal-lede">
              Wedding mornings can be loud, hurried and full of opinions. Our job is to make yours feel
              spacious — a quiet room, a clear plan and an artist who knows exactly what comes next.
            </p>
            <p>
              We start with a proper bridal consultation and a trial, so nothing is left to chance. Your
              makeup is built for long wear and real light. Your hair is planned around your drape and
              jewellery. Every detail is written down, timed and rehearsed before the day arrives.
            </p>

            <div className="bridal-promises">
              <div>
                <span>01</span>
                <p>A look that still feels like you</p>
              </div>
              <div>
                <span>02</span>
                <p>A trial before the wedding day</p>
              </div>
              <div>
                <span>03</span>
                <p>A calm, organised morning</p>
              </div>
            </div>

            <div className="bridal-intro-actions">
              <Link to="/appointment?service=Bridal%20consultation" className="btn-lux">
                <span>Book a bridal consultation</span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </Link>
              <Link to="/pricing" className="text-link">
                View bridal packages
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bridal-services-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Bridal services"
            title={
              <>
                Every detail, <em>beautifully planned.</em>
              </>
            }
            text="Choose the pieces you need, or let us compose the full bridal journey for you. All bridal services are available individually and within packages."
            theme="dark"
          />

          <div className="bridal-service-grid">
            {bridalServices.map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal className="bridal-service-card" key={service.title} delay={index * 0.06} y={24}>
                  <span className="bridal-service-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.3} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <div className="bridal-service-meta">
                    <span>{service.price}</span>
                    <Link
                      to={`/appointment?service=${encodeURIComponent(
                        service.title.includes('Bridal') ? 'Bridal consultation' : 'Salon consultation',
                      )}&package=${encodeURIComponent(service.title)}`}
                      aria-label={`Enquire about ${service.title}`}
                    >
                      Enquire
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </Link>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bridal-journey-section">
        <div className="shell bridal-journey-grid">
          <div className="bridal-journey-intro">
            <Reveal>
              <p className="eyebrow">The bridal journey</p>
              <h2 className="section-title">
                From first hello to <em>the first look.</em>
              </h2>
              <p>
                A clear, calm path through the months before the wedding — with one team holding the
                whole picture.
              </p>
              <div className="bridal-journey-note">
                <span>Recommended</span>
                <p>Book four to six months ahead during wedding season. Last-minute dates? Call us — we will always check.</p>
              </div>
            </Reveal>
          </div>

          <div className="bridal-timeline">
            {journey.map((step, index) => (
              <Reveal className="bridal-timeline-item" key={step.number} delay={index * 0.07} y={22}>
                <span className="bridal-timeline-dot" aria-hidden="true" />
                <span className="bridal-timeline-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bridal-packages-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Bridal packages"
            title={
              <>
                Three ways to <em>say yes.</em>
              </>
            }
            text="Each package can be tailored to your events, your venue and the number of people getting ready with you."
            align="center"
          />
          <div className="package-grid">
            {bridalPackages.map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} index={index} bridal />
            ))}
          </div>
          <p className="pricing-preview-note">
            Indicative pricing. Your bridal quote is confirmed after consultation and depends on the
            events, location and party size.
          </p>
        </div>
      </section>

      <section className="section bridal-gallery-section">
        <div className="shell">
          <div className="bridal-gallery-head">
            <div>
              <p className="eyebrow">Bridal gallery</p>
              <h2 className="section-title">
                Moments we&apos;ve <em>been part of.</em>
              </h2>
            </div>
            <Link to="/gallery" className="text-link">
              View the full gallery
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="bridal-gallery-grid">
            {bridalGallery.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.07} y={24}>
                <Link to="/gallery" className="bridal-gallery-tile">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width="900"
                    height="1125"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{item.caption}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bridal-faq-section">
        <div className="shell faq-layout">
          <Reveal className="faq-intro">
            <p className="eyebrow">Bridal questions</p>
            <h2 className="section-title">
              Before the <em>big yes.</em>
            </h2>
            <p>
              A few practical answers. For anything else, our bridal team is one message away.
            </p>
            <Link to="/contact" className="btn-outline">
              Ask the bridal team
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </Reveal>
          <Reveal className="faq-wrap" delay={0.1}>
            <FAQ items={bridalFaqs} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="The bridal suite"
        title={
          <>
            Your day deserves a <em>calm beginning.</em>
          </>
        }
        text="Tell us your date and a little about the celebration. We will come back with availability, a package and a plan that feels entirely yours."
        primaryTo="/appointment?service=Bridal%20consultation"
        primaryLabel="Enquire about bridal"
        secondaryTo="/contact"
        secondaryLabel="Contact the salon"
        image={images.bridal}
        imageAlt="Bridal portrait in warm, gold-toned light"
      />
    </>
  )
}
