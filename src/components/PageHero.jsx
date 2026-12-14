import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function PageHero({ image, alt, eyebrow, title, description, cta, size = 'default' }) {
  const prefersReduced = useReducedMotion()

  return (
    <section className={`page-hero page-hero--${size}`}>
      <div className="page-hero-media" aria-hidden={alt ? undefined : true}>
        <img
          src={image}
          alt={alt || ''}
          width="2000"
          height="1200"
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div className="page-hero-scrim" />
      <div className="page-hero-grain" />
      <div className="page-hero-frame" aria-hidden="true" />

      <div className="shell page-hero-inner">
        {eyebrow && (
          <motion.p
            className="eyebrow eyebrow--gold"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          className="page-hero-title"
          initial={prefersReduced ? false : { opacity: 0, y: 30 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            className="page-hero-text"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            {description}
          </motion.p>
        )}
        {cta && (
          <motion.div
            className="page-hero-actions"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          >
            {cta}
          </motion.div>
        )}
      </div>

      <div className="page-hero-foot shell" aria-hidden="true">
        <span>Zhagaram Beauty Salon</span>
        <span className="page-hero-scroll">
          <span>By appointment</span>
          <ArrowRight size={14} strokeWidth={1.4} />
        </span>
      </div>
    </section>
  )
}
