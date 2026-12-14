import { motion, useReducedMotion } from 'framer-motion'
import { useBooted } from '../context/BootContext'
import { site, whatsappLink } from '../config/site'
import WhatsAppIcon from './WhatsAppIcon'

export default function WhatsAppButton() {
  const booted = useBooted()
  const prefersReduced = useReducedMotion()

  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label={`Chat with ${site.name} on WhatsApp`}
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={booted || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="wa-ring" aria-hidden="true" />
      <span className="wa-icon">
        <WhatsAppIcon size={24} />
      </span>
      <span className="wa-tooltip">Book on WhatsApp</span>
    </motion.a>
  )
}
