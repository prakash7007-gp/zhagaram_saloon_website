import { Link } from 'react-router-dom'
import { ArrowUpRight, HeartHandshake, Leaf, Scissors, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { images } from '../assets/images'

const values = [
  {
    icon: HeartHandshake,
    title: 'Intention',
    copy: 'Nothing is automatic. From the consultation to the final mirror check, every choice has a reason behind it.',
  },
  {
    icon: Scissors,
    title: 'Craft',
    copy: 'Technical skill, ongoing learning and an honest eye. We recommend what will look beautiful — and what will last.',
  },
  {
    icon: Leaf,
    title: 'Care',
    copy: 'Gentle products, a calm pace and a space where you can exhale. Your comfort is part of the service.',
  },
  {
    icon: ShieldCheck,
    title: 'Discretion',
    copy: 'Private, unhurried and respectful. What happens in the chair stays in the chair.',
  },
]

const consultationSteps = [
  {
    number: '01',
    title: 'We listen',
    copy: 'Your hair history, your skin, your routine, the occasion. We ask the questions that make the difference before we recommend anything.',
  },
  {
    number: '02',
    title: 'We compose',
    copy: 'A plan built for you — the service, the finish, the maintenance and the time it will take. Clear pricing before we begin.',
  },
  {
    number: '03',
    title: 'We care',
    copy: 'You settle in. We work carefully, check in often and send you home knowing exactly how to keep the look feeling new.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About the Atelier"
        description="Meet Zhagaram Beauty Salon — a women's beauty atelier in Chennai built on considered artistry, unhurried care and a deeply personal approach to hair, skin and bridal beauty."
        path="/about"
        image={images.pageAbout}
      />

      <PageHero
        image={images.pageAbout}
        alt="A stylist caring for a client in the Zhagaram salon"
        eyebrow="Our story"
        title={
          <>
            A beauty house with a <em>softer heartbeat.</em>
          </>
        }
        description="We are a small women's atelier in Chennai, devoted to the kind of beauty that feels like you — considered, personal and quietly luxurious."
        cta={
          <Link to="/appointment" className="btn-lux">
            <span>Meet us in the chair</span>
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
        }
      />

      <section className="section about-intro">
        <div className="shell about-intro-grid">
          <Reveal className="about-intro-copy">
            <p className="eyebrow">The Zhagaram way</p>
            <h2 className="section-title">
              Beauty is personal.
              <br />
              It should <em>feel that way.</em>
            </h2>
            <p className="about-lede">
              Zhagaram began with a feeling: the relief of walking into a salon and being truly looked
              after. Not rushed toward a trend. Not sold a version of yourself you did not ask for.
            </p>
            <p>
              We built the atelier around that feeling — a calm room, a proper conversation and artists
              who take the time to understand what you want before they pick up a brush or a pair of
              scissors. The result is not a dramatic reinvention. It is a more composed, more confident
              version of the woman who walked in.
            </p>
            <p>
              Hair, skin and bridal artistry live under one roof here, which means the person looking
              after your colour knows what your skin is doing, and the artist doing your bridal makeup
              knows how your hair will sit. Everything is connected. So are we.
            </p>

            <div className="about-signature">
              <span className="about-signature-mark">Z</span>
              <span>
                With care,
                <strong>The Zhagaram team</strong>
              </span>
            </div>
          </Reveal>

          <Reveal className="about-intro-visual" delay={0.12} y={26}>
            <div className="about-intro-img about-intro-img--main">
              <img
                src={images.spaceOne}
                alt="The warm, mirrored interior of Zhagaram Beauty Salon"
                width="900"
                height="1100"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-intro-img about-intro-img--detail">
              <img
                src={images.spaceTwo}
                alt="A quiet corner of the salon prepared for a guest"
                width="900"
                height="700"
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="about-intro-badge">Chennai · By appointment</span>
          </Reveal>
        </div>
      </section>

      <section className="section values-section">
        <div className="shell">
          <SectionHeading
            eyebrow="What we believe"
            title={
              <>
                The things we <em>don&apos;t rush.</em>
              </>
            }
            text="Four quiet principles shape every appointment at Zhagaram. They are not slogans on a wall — they are how the day is run."
            theme="dark"
          />

          <div className="values-grid">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Reveal className="value-card" key={value.title} delay={index * 0.08} y={26}>
                  <span className="value-icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.3} />
                  </span>
                  <span className="value-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.copy}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="quote-band-glow" aria-hidden="true" />
        <Reveal className="shell quote-band-inner" y={22}>
          <span className="quote-band-mark" aria-hidden="true">
            “
          </span>
          <blockquote>
            We are not here to change your face. We are here to help you recognise it again.
          </blockquote>
          <p>The Zhagaram philosophy</p>
        </Reveal>
      </section>

      <section className="section consultation-section">
        <div className="shell">
          <SectionHeading
            eyebrow="The consultation"
            title={
              <>
                Before the <em>first snip.</em>
              </>
            }
            text="Every appointment starts with a conversation. It is the most important part of the service — and it costs you nothing."
          />
          <div className="consultation-grid">
            {consultationSteps.map((step, index) => (
              <Reveal className="consultation-step" key={step.number} delay={index * 0.09} y={24}>
                <span className="consultation-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="consultation-cta" y={16}>
            <Link to="/appointment?service=Salon%20consultation" className="btn-lux">
              <span>Book a consultation</span>
              <ArrowUpRight size={16} strokeWidth={1.6} />
            </Link>
            <Link to="/services" className="text-link">
              Explore the services
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section atelier-strip-section">
        <div className="shell">
          <div className="atelier-strip-head">
            <div>
              <p className="eyebrow">Inside the atelier</p>
              <h2 className="section-title">
                Space to <em>exhale.</em>
              </h2>
            </div>
            <p>
              Soft light, a quiet corner for your things and a cup of something warm. The details you
              notice — and the ones you simply feel.
            </p>
          </div>

          <div className="atelier-strip">
            {[
              { src: images.spaceOne, alt: 'Mirrored salon chair and warm lighting', caption: 'The hair floor' },
              { src: images.spaceTwo, alt: 'A quiet salon corner with soft seating', caption: 'A quiet corner' },
              { src: images.spaceThree, alt: 'Salon styling detail with healthy, glossy hair', caption: 'The finishing room' },
            ].map((item, index) => (
              <Reveal className={`atelier-tile atelier-tile--${index + 1}`} key={item.caption} delay={index * 0.08} y={24}>
                <img
                  src={item.src}
                  alt={item.alt}
                  width="900"
                  height="1100"
                  loading="lazy"
                  decoding="async"
                />
                <span className="atelier-tile-caption">{item.caption}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Come as you are"
        title={
          <>
            Let&apos;s begin with <em>a conversation.</em>
          </>
        }
        text="Tell us what you have been wanting to change, or simply how you would like to feel. The rest, we can work out together."
        primaryTo="/appointment?service=Salon%20consultation"
        primaryLabel="Book a consultation"
        secondaryTo="/contact"
        secondaryLabel="Find the salon"
        image={images.cta}
        imageAlt="The Zhagaram salon interior, ready for guests"
      />
    </>
  )
}
