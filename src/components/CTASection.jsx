import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import Reveal from './Reveal'
import { images } from '../assets/images'
import { site } from '../config/site'

export default function CTASection({
  eyebrow = 'Your next chapter',
  title,
  text,
  primaryTo = '/appointment',
  primaryLabel = 'Book an appointment',
  secondaryTo,
  secondaryLabel,
  image = images.cta,
  imageAlt = 'Warm, considered interior of the Zhagaram salon',
  id,
}) {
  return (
    <section className="cta-banner" id={id}>
      <img className="cta-banner-image" src={image} alt={imageAlt} loading="lazy" decoding="async" />
      <div className="cta-banner-scrim" aria-hidden="true" />
      <div className="cta-banner-frame" aria-hidden="true" />

      <Reveal className="shell cta-banner-inner" y={30}>
        <p className="eyebrow eyebrow--gold">{eyebrow}</p>
        <h2 className="cta-banner-title">
          {title || (
            <>
              Your chair is <em>waiting.</em>
            </>
          )}
        </h2>
        <p className="cta-banner-text">
          {text ||
            'Tell us what you have in mind. We will take care of the details, the time and the quiet luxury of being looked after.'}
        </p>
        <div className="cta-banner-actions">
          <Link to={primaryTo} className="btn-lux">
            <span>{primaryLabel}</span>
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
          {secondaryTo ? (
            <Link to={secondaryTo} className="btn-ghost">
              <span>{secondaryLabel}</span>
            </Link>
          ) : (
            <a href={`tel:${site.phoneHref}`} className="btn-ghost">
              <Phone size={15} strokeWidth={1.5} />
              <span>{site.phone}</span>
            </a>
          )}
        </div>
      </Reveal>
    </section>
  )
}
