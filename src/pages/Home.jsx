import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Instagram, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import BeforeAfter from '../components/BeforeAfter'
import Testimonials from '../components/Testimonials'
import CTASection from '../components/CTASection'
import FAQ from '../components/FAQ'
import PackageCard from '../components/PackageCard'
import RotatingSeal from '../components/RotatingSeal'
import { images } from '../assets/images'
import { featuredServices } from '../data/services'
import { packages } from '../data/pricing'
import { specialists } from '../data/team'
import { generalFaqs } from '../data/faqs'
import { instagramImages, transformations } from '../data/gallery'
import { site } from '../config/site'

const ribbonWords = ['Hair artistry', 'Skin rituals', 'Bridal couture', 'Nail detail', 'Body spa']
const hairRituals = [
  {
    title: 'Precision cuts & styling',
    copy: 'A shape built around your face, your texture and the amount of morning you actually have.',
  },
  {
    title: 'Colour artistry',
    copy: 'Balayage, global colour and glass gloss, mapped to your skin tone — never a one-size recipe.',
  },
  {
    title: 'Smoothening & keratin',
    copy: 'Soft, manageable hair with natural movement. Strength and shine, without the stiffness.',
  },
  {
    title: 'Restorative hair spa',
    copy: 'A warm scalp massage, a nourishing mask and a slow rinse. A reset for hair and shoulders.',
  },
]
const skinRituals = [
  {
    title: 'Signature glow facial',
    copy: 'A skin reading, gentle exfoliation and a mask chosen for the day your skin is having.',
  },
  {
    title: 'Deep cleanse & de-tan',
    copy: 'Thoughtful brightening for dull, sun-tired skin — effective, never aggressive.',
  },
  {
    title: 'Brows, lashes & finishing touches',
    copy: 'Shaping, tinting and lifts that frame the eyes and keep the rest of your face looking like you.',
  },
]

export default function Home() {
  const prefersReduced = useReducedMotion()

  return (
    <>
      <Seo
        title="Premium Hair, Skin & Bridal Atelier in Chennai"
        description="Zhagaram Beauty Salon is an intimate women's beauty atelier in Chennai for hair artistry, skin rituals, bridal makeup, nails and body spa. Book your appointment."
        path="/"
      />

      <Hero />

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[0, 1].map((copy) => (
            <div className="ribbon-group" key={copy}>
              {ribbonWords.map((word) => (
                <span key={`${copy}-${word}`}>
                  {word}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section welcome-section" id="welcome">
        <div className="shell welcome-grid">
          <Reveal className="welcome-visual" y={28}>
            <span className="welcome-frame" aria-hidden="true" />
            <div className="welcome-img welcome-img--main">
              <img
                src={images.welcomeMain}
                alt="Warm, elegant interior of the Zhagaram salon"
                width="1000"
                height="1250"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="welcome-img welcome-img--small">
              <img
                src={images.welcomeSmall}
                alt="Portrait of a woman with luminous, natural beauty"
                width="700"
                height="700"
                loading="lazy"
                decoding="async"
              />
            </div>
            <RotatingSeal />
            <span className="welcome-visual-caption">Inside the atelier · Chennai</span>
          </Reveal>

          <Reveal className="welcome-copy" delay={0.12}>
            <p className="eyebrow">Welcome to Zhagaram</p>
            <h2 className="section-title">
              A quieter kind of <em>luxury.</em>
            </h2>
            <p className="welcome-lede">
              Zhagaram is a women&apos;s beauty atelier built on a simple belief: you should never have
              to become someone else to feel beautiful.
            </p>
            <p className="welcome-body">
              We take our time. We listen before we recommend, and we choose every cut, colour and
              ritual around the life you actually live. The result is beauty that feels like you — only
              more considered.
            </p>

            <div className="welcome-pillars">
              <div className="welcome-pillar">
                <span>01</span>
                <div>
                  <h3>Bespoke consultation</h3>
                  <p>Your hair, skin and occasion — understood before we begin.</p>
                </div>
              </div>
              <div className="welcome-pillar">
                <span>02</span>
                <div>
                  <h3>Considered artistry</h3>
                  <p>Masterful hands, premium products and an eye for the details.</p>
                </div>
              </div>
              <div className="welcome-pillar">
                <span>03</span>
                <div>
                  <h3>Unhurried care</h3>
                  <p>A calm, private space where the hour belongs to you.</p>
                </div>
              </div>
            </div>

            <div className="welcome-actions">
              <Link to="/about" className="text-link">
                Our story
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link to="/appointment" className="text-link text-link--gold">
                Book a consultation
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>

            <p className="welcome-signoff">
              With care, <span>the Zhagaram team</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section services-preview" id="services">
        <div className="shell">
          <SectionHeading
            eyebrow="The menu"
            title={
              <>
                Rituals for <em>every version</em> of you.
              </>
            }
            text="From a fresh cut to a full bridal morning, every service begins with a conversation and ends with a version of you that feels entirely at home."
            action={
              <Link to="/services" className="text-link">
                View all 16 services
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            }
          />

          <div className="service-grid">
            {featuredServices.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>

          <Reveal className="services-foot" y={20}>
            <p>
              <Sparkles size={15} strokeWidth={1.4} aria-hidden="true" />
              Not sure where to begin? A salon consultation will point you in the right direction.
            </p>
            <Link to="/appointment?service=Salon%20consultation" className="btn-outline">
              Book a consultation
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="split-section split-section--dark" id="hair">
        <Reveal className="split-media" y={0}>
          <img
            src={images.hair}
            alt="Hair stylist finishing a client’s blow-dry in the salon"
            width="1100"
            height="1400"
            loading="lazy"
            decoding="async"
          />
          <span className="split-media-caption">The hair chair · Zhagaram</span>
          <span className="split-media-index" aria-hidden="true">
            01
          </span>
        </Reveal>

        <div className="split-copy">
          <Reveal>
            <p className="eyebrow eyebrow--gold">Hair atelier</p>
            <h2 className="section-title">
              Hair that moves <em>like you.</em>
            </h2>
            <p className="split-lede">
              Whether you want an effortless five-minute finish or a full colour transformation, we
              start with your texture, your routine and the way you want to feel when you catch your
              reflection.
            </p>

            <div className="editorial-list">
              {hairRituals.map((item, index) => (
                <div className="editorial-list-item" key={item.title}>
                  <span className="editorial-list-num">0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/services" className="btn-ghost">
              Explore hair services
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="split-section split-section--light split-section--reverse" id="skin">
        <Reveal className="split-media" y={0}>
          <img
            src={images.skin}
            alt="A calming facial ritual at Zhagaram Beauty Salon"
            width="1100"
            height="1400"
            loading="lazy"
            decoding="async"
          />
          <span className="split-media-caption">The skin studio · Zhagaram</span>
          <span className="split-media-index" aria-hidden="true">
            02
          </span>
        </Reveal>

        <div className="split-copy">
          <Reveal>
            <p className="eyebrow">Skin studio</p>
            <h2 className="section-title">
              Skin, in its <em>best light.</em>
            </h2>
            <p className="split-lede">
              No two skins arrive the same way twice. Our facials begin with a reading, then unfold at a
              pace your skin is comfortable with — cleansing, calming, hydrating and restoring.
            </p>

            <div className="editorial-list">
              {skinRituals.map((item, index) => (
                <div className="editorial-list-item" key={item.title}>
                  <span className="editorial-list-num">0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/services" className="btn-outline">
              Discover skin rituals
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bridal-home" id="bridal">
        <div className="bridal-home-media">
          <img
            src={images.bridal}
            alt="Bridal portrait in a traditional red and gold ensemble"
            width="1300"
            height="1700"
            loading="lazy"
            decoding="async"
          />
          <span className="bridal-home-media-caption">The bridal atelier · Chennai</span>
        </div>

        <div className="bridal-home-copy">
          <Reveal x={-36} y={16}>
            <p className="eyebrow eyebrow--gold">The bridal atelier</p>
            <motion.span
              className="gold-line"
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={prefersReduced ? undefined : { scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />
            <h2 className="section-title">
              For the day you
              <br />
              <em>become the moment.</em>
            </h2>
            <p className="bridal-home-lede">
              Your wedding morning should feel like a deep breath, not a countdown. We plan the look
              with you, trial it until it feels like you, then recreate it calmly when the day arrives.
            </p>

            <ul className="bridal-tag-list">
              <li>Bridal makeup</li>
              <li>Bridal hair</li>
              <li>Saree & lehenga draping</li>
              <li>Engagement & reception looks</li>
              <li>Pre-bridal skin rituals</li>
            </ul>

            <div className="bridal-home-actions">
              <Link to="/bridal" className="btn-lux">
                <span>Enter the bridal suite</span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </Link>
              <Link to="/pricing" className="btn-ghost">
                <span>View bridal packages</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section compare-section">
        <div className="shell compare-grid">
          <div className="compare-copy">
            <SectionHeading
              eyebrow="Before & after"
              title={
                <>
                  The art of the <em>reveal.</em>
                </>
              }
              text="A finish should still look like the person in the mirror. Slide across to see how considered colour, skin preparation and a little polish can change the way a moment feels."
            />
            <div className="compare-copy-meta">
              <span>Drag to reveal</span>
              <Link to="/gallery" className="text-link">
                Visit the full gallery
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <Reveal className="compare-wrap" y={26}>
            <BeforeAfter transformation={transformations[0]} />
          </Reveal>
        </div>
      </section>

      <section className="section specialists-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Our beauty specialists"
            title={
              <>
                Hands that understand <em>the details.</em>
              </>
            }
            text="Our artists work as a small, close team — hair, skin and bridal — so the person looking after you knows the whole picture, not just one part of it."
            align="center"
          />

          <div className="team-grid">
            {specialists.map((specialist, index) => (
              <Reveal className="team-card" key={specialist.id} delay={index * 0.09} y={30}>
                <div className="team-media">
                  <img
                    src={specialist.image}
                    alt={specialist.alt}
                    width="900"
                    height="1100"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="team-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div className="team-media-overlay">
                    <span>{specialist.kicker}</span>
                  </div>
                </div>
                <div className="team-body">
                  <h3>{specialist.role}</h3>
                  <p>{specialist.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="team-cta" y={16}>
            <p>Every artist is introduced in person — and matched to the service you choose.</p>
            <Link to="/appointment" className="btn-outline">
              Book a consultation
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section pricing-preview">
        <div className="shell">
          <SectionHeading
            eyebrow="Pricing"
            title={
              <>
                An invitation to <em>indulge.</em>
              </>
            }
            text="Three considered ways to experience the atelier. Each can be tailored to your hair, skin and the time you have."
            action={
              <Link to="/pricing" className="text-link">
                See full pricing
                <ArrowRight size={15} strokeWidth={1.5} />
              </Link>
            }
          />
          <div className="package-grid">
            {packages.map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} index={index} />
            ))}
          </div>
          <p className="pricing-preview-note">
            Indicative pricing. Final quotes are confirmed at consultation, before your service begins.
          </p>
        </div>
      </section>

      <Testimonials />

      <section className="section instagram-section">
        <div className="shell">
          <div className="instagram-head">
            <div>
              <p className="eyebrow">Instagram</p>
              <h2 className="section-title">
                Follow the <em>atelier.</em>
              </h2>
            </div>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <Instagram size={16} strokeWidth={1.5} />
              {site.social.instagramHandle}
            </a>
          </div>

          <div className="instagram-grid">
            {instagramImages.map((image, index) => (
              <Reveal key={image.id} delay={index * 0.05} y={20}>
                <a
                  className="instagram-tile"
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.social.instagramHandle} on Instagram — ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    width="700"
                    height="700"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="instagram-tile-overlay" aria-hidden="true">
                    <Instagram size={22} strokeWidth={1.3} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Appointments"
        title={
          <>
            Your chair is <em>waiting.</em>
          </>
        }
        text="Tell us what you have in mind. We will find the right time, the right artist and the right ritual — then take care of the rest."
        primaryTo="/appointment"
        primaryLabel="Book an appointment"
        secondaryTo="/contact"
        secondaryLabel="Contact the salon"
        image={images.ctaAlt}
        imageAlt="Calm treatment room with soft towels and warm light"
      />

      <section className="section faq-section">
        <div className="shell faq-layout">
          <Reveal className="faq-intro">
            <p className="eyebrow">Good to know</p>
            <h2 className="section-title">
              Questions, <em>answered.</em>
            </h2>
            <p>
              A little clarity before you arrive, so the only thing left to think about is how you want
              to feel when you leave.
            </p>
            <Link to="/contact" className="btn-outline">
              Ask us directly
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </Reveal>
          <Reveal className="faq-wrap" delay={0.1}>
            <FAQ items={generalFaqs} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
