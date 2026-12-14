import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react'
import Logo from './Logo'
import { navLinks, site } from '../config/site'
import { useBooted } from '../context/BootContext'

const menuVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.35, when: 'beforeChildren', staggerChildren: 0.055, delayChildren: 0.08 },
  },
  exit: { opacity: 0, transition: { duration: 0.28 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: 12, transition: { duration: 0.2 } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const booted = useBooted()
  const prefersReduced = useReducedMotion()
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const closeMenu = () => setOpen(false)
  const isSolid = scrolled || open

  return (
    <>
      <header className={`navbar-lux ${isSolid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
        <div className="shell nav-inner">
          <motion.div
            className="nav-brand"
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: booted || prefersReduced ? 1 : 0, y: booted || prefersReduced ? 0 : -8 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo onClick={closeMenu} />
          </motion.div>

          <nav className="nav-links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/appointment" className="btn-lux nav-cta">
              <span>Book Appointment</span>
              <ArrowUpRight size={15} strokeWidth={1.7} />
            </Link>

            <button
              type="button"
              className={`nav-toggle ${open ? 'is-active' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <div className="mobile-menu-glow" aria-hidden="true" />
            <span className="mobile-menu-watermark" aria-hidden="true">
              Z
            </span>

            <div className="shell mobile-menu-inner">
              <motion.p className="eyebrow eyebrow--gold" variants={itemVariants}>
                Explore the atelier
              </motion.p>

              <nav className="mobile-nav" aria-label="Mobile navigation">
                {navLinks.map((link, index) => (
                  <motion.div key={link.to} variants={itemVariants}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
                      onClick={closeMenu}
                    >
                      <span className="mobile-nav-index">0{index + 1}</span>
                      <span>{link.label}</span>
                      <ArrowUpRight size={22} strokeWidth={1.2} aria-hidden="true" />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <motion.div className="mobile-menu-foot" variants={itemVariants}>
                <Link to="/appointment" className="btn-lux mobile-menu-cta" onClick={closeMenu}>
                  <span>Book an appointment</span>
                  <ArrowUpRight size={16} strokeWidth={1.7} />
                </Link>

                <div className="mobile-menu-contact">
                  <a href={`tel:${site.phoneHref}`}>
                    <Phone size={15} strokeWidth={1.5} />
                    <span>{site.phone}</span>
                  </a>
                  <a href={`mailto:${site.email}`}>
                    <Mail size={15} strokeWidth={1.5} />
                    <span>{site.email}</span>
                  </a>
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram size={15} strokeWidth={1.5} />
                    <span>{site.social.instagramHandle}</span>
                  </a>
                </div>
                <p className="mobile-menu-hours">{site.hoursSummary} · Chennai</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
