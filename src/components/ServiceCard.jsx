import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import Reveal from './Reveal'
import { appointmentLink } from '../config/site'

export default function ServiceCard({ service, index = 0, ctaLabel = 'Book this ritual' }) {
  const Icon = service.icon
  const link = appointmentLink(service.title)

  return (
    <Reveal className="service-card-reveal" delay={(index % 3) * 0.07} y={30}>
      <article className="service-card">
        <Link to={link} className="service-card-media" aria-label={`${service.tag} — book ${service.title}`}>
          <img
            src={service.image}
            alt={service.alt}
            width="900"
            height="1125"
            loading="lazy"
            decoding="async"
          />
          <span className="service-card-shade" aria-hidden="true" />
          <span className="service-card-tag">{service.tag}</span>
          <span className="service-card-arrow" aria-hidden="true">
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </span>
        </Link>

        <div className="service-card-body">
          <div className="service-card-heading">
            <p className="service-card-category">{service.category}</p>
            <span className="service-card-icon" aria-hidden="true">
              {Icon ? <Icon size={17} strokeWidth={1.4} /> : null}
            </span>
          </div>
          <h3 className="service-card-title">
            <Link to={link}>{service.title}</Link>
          </h3>
          <p className="service-card-copy">{service.excerpt}</p>

          <div className="service-card-meta">
            <span>
              <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
              {service.duration}
            </span>
            <span className="service-card-price">{service.price}</span>
          </div>

          <Link to={link} className="service-card-link">
            <span>{ctaLabel}</span>
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </Link>
        </div>
      </article>
    </Reveal>
  )
}
