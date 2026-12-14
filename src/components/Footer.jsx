import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Clock, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import Reveal from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'
import { navLinks, site, whatsappLink } from '../config/site'
import { featuredServices } from '../data/services'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <span className="footer-watermark" aria-hidden="true">
        ZHAGARAM
      </span>

      <div className="shell footer-shell">
        <Reveal className="footer-top" y={24}>
          <div className="footer-brand">
            <Logo variant="light" />
            <p className="footer-about">
              A women&apos;s beauty atelier for hair, skin and bridal artistry. Quiet luxury, considered
              details and a chair that feels like it was kept for you.
            </p>
            <div className="footer-socials" aria-label="Social links">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zhagaram on Instagram"
              >
                <Instagram size={17} strokeWidth={1.5} />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zhagaram on Facebook"
              >
                <Facebook size={17} strokeWidth={1.5} />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Zhagaram on WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul className="footer-links">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/appointment">Book Appointment</Link>
              </li>
            </ul>
          </nav>

          <div className="footer-col">
            <h3>The Atelier</h3>
            <ul className="footer-links">
              {featuredServices.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link to={`/appointment?service=${encodeURIComponent(service.title)}`}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-visit">
            <h3>Visit</h3>
            <address>
              <p>
                <MapPin size={15} strokeWidth={1.5} />
                <span>
                  {site.address.display}
                  <small>{site.address.note}</small>
                </span>
              </p>
              <p>
                <Phone size={15} strokeWidth={1.5} />
                <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
              </p>
              <p>
                <Mail size={15} strokeWidth={1.5} />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p>
                <Clock size={15} strokeWidth={1.5} />
                <span>{site.hoursSummary}</span>
              </p>
            </address>
          </div>
        </Reveal>

        <div className="footer-bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="footer-bottom-note">Hair · Skin · Bridal · Nails · Spa</p>
          <button type="button" className="footer-top-btn" onClick={scrollToTop}>
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div className="footer-cta-line">
        <div className="shell">
          <Link to="/appointment">
            <span>Your chair is waiting</span>
            <ArrowUpRight size={20} strokeWidth={1.2} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
