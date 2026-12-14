import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Quote } from 'lucide-react'
import { site, whatsappLink } from '../config/site'

export default function Testimonials() {
  const prefersReduced = useReducedMotion()
  const hasTestimonials = Array.isArray(site.testimonials) && site.testimonials.length > 0

  return (
    <section className="section testimonials-section">
      <div className="testimonial-glow" aria-hidden="true" />
      <div className="shell">
        <div className="testimonials-head">
          <motion.p
            className="eyebrow eyebrow--gold"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            Client love
          </motion.p>
          <motion.h2
            className="section-title"
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            Words from <em>our guests.</em>
          </motion.h2>
        </div>

        {hasTestimonials ? (
          <div className="testimonials-grid">
            {site.testimonials.map((testimonial, index) => (
              <motion.blockquote
                className="testimonial-card"
                key={`${testimonial.name}-${index}`}
                initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Quote size={28} strokeWidth={1.1} className="testimonial-quote-icon" aria-hidden="true" />
                <p>{testimonial.quote}</p>
                <footer>
                  <span>{testimonial.name}</span>
                  {testimonial.service && <small>{testimonial.service}</small>}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          <motion.div
            className="guestbook"
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="guestbook-mark" aria-hidden="true">
              <Quote size={40} strokeWidth={0.9} />
            </span>
            <blockquote>
              “A beautiful experience should feel personal, unhurried and entirely yours.”
            </blockquote>
            <p className="guestbook-signature">The Zhagaram philosophy</p>
            <span className="guestbook-rule" aria-hidden="true" />
            <p className="guestbook-note">
              We only publish real, consented client stories. When our guests share theirs, they will
              live here — never borrowed, never invented.
            </p>
            <div className="guestbook-actions">
              <Link to="/appointment" className="btn-lux">
                <span>Be our next story</span>
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </Link>
              <a
                href={whatsappLink(
                  "Hello Zhagaram Beauty Salon, I'd love to share my experience with you.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link text-link--gold"
              >
                Share your experience
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
