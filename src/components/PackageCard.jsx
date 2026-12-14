import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import Reveal from './Reveal'

export default function PackageCard({ pkg, index = 0, bridal = false }) {
  const consultation = bridal ? 'Bridal consultation' : 'Salon consultation'
  const link = `/appointment?service=${encodeURIComponent(consultation)}&package=${encodeURIComponent(
    pkg.name,
  )}`

  return (
    <Reveal
      className={`package-reveal ${pkg.featured ? 'package-reveal--featured' : ''}`}
      delay={index * 0.08}
      y={30}
    >
      <article className={`package-card ${pkg.featured ? 'package-card--featured' : ''}`}>
        {pkg.featured && <span className="package-badge">Signature</span>}

        <header className="package-head">
          <p className="package-kicker">{pkg.kicker}</p>
          <h3 className="package-name">{pkg.name}</h3>
          <p className="package-description">{pkg.description}</p>
        </header>

        <div className="package-price">
          <span className="package-amount">{pkg.price}</span>
          <span className="package-duration">{pkg.duration}</span>
        </div>

        <ul className="package-list">
          {pkg.includes.map((item) => (
            <li key={item}>
              <Check size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link to={link} className={pkg.featured ? 'btn-lux package-cta' : 'btn-outline package-cta'}>
          <span>{pkg.cta || 'Reserve this ritual'}</span>
          <ArrowUpRight size={15} strokeWidth={1.6} />
        </Link>
      </article>
    </Reveal>
  )
}
