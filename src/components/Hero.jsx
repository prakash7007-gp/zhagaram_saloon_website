import { Link } from 'react-router-dom'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useBooted } from '../context/BootContext'
import { images } from '../assets/images'
import { site } from '../config/site'

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.15 },
  },
}

const maskVariants = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] } },
}

const fadeVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const heroRef = useRef(null)
  const booted = useBooted()
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '-9%'])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])

  const visible = booted || prefersReduced

  return (
    <section className="hero" ref={heroRef}>
      <motion.div
        className="hero-media"
        style={prefersReduced ? undefined : { y: mediaY, scale: mediaScale }}
      >
        <img
          src={images.hero}
          alt="Editorial beauty portrait in warm, golden salon light"
          width="2000"
          height="1200"
          fetchpriority="high"
          decoding="async"
        />
      </motion.div>

      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true" />
      <span className="hero-side-note" aria-hidden="true">
        Beauty, in every detail · Chennai
      </span>

      <motion.div
        className="shell hero-inner"
        variants={containerVariants}
        initial={prefersReduced ? false : 'hidden'}
        animate={visible ? 'show' : 'hidden'}
      >
        <motion.p className="eyebrow eyebrow--gold hero-eyebrow" variants={fadeVariants}>
          {site.shortName} Beauty Salon · Chennai
        </motion.p>

        <h1 className="hero-title">
          <span className="line-mask">
            <motion.span className="line-inner" variants={maskVariants}>
              Where beauty
            </motion.span>
          </span>
          <span className="line-mask">
            <motion.span className="line-inner" variants={maskVariants}>
              becomes <em>art.</em>
            </motion.span>
          </span>
        </h1>

        <motion.p className="hero-text" variants={fadeVariants}>
          An intimate women&apos;s atelier for hair, skin and bridal artistry — where every detail is
          considered, every ritual is unhurried, and every guest is truly seen.
        </motion.p>

        <motion.div className="hero-actions" variants={fadeVariants}>
          <Link to="/appointment" className="btn-lux">
            <span>Reserve your chair</span>
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </Link>
          <Link to="/services" className="btn-ghost">
            <span>Explore the atelier</span>
          </Link>
        </motion.div>

        <motion.div className="hero-mini" variants={fadeVariants}>
          <span className="hero-mini-line" aria-hidden="true" />
          <span>Hair · Skin · Bridal · Nails · Spa</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="shell hero-meta"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={visible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <span className="hero-meta-location">Chennai · Tamil Nadu</span>
        <a href="#welcome" className="hero-scroll">
          <span>Scroll to discover</span>
          <span className="hero-scroll-line" aria-hidden="true" />
          <ArrowDown size={14} strokeWidth={1.4} aria-hidden="true" />
        </a>
        <span className="hero-meta-hours">{site.hoursSummary}</span>
      </motion.div>
    </section>
  )
}
