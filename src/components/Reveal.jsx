import { motion, useReducedMotion } from 'framer-motion'

/**
 * A single, consistent scroll reveal: gentle rise + fade, triggered once.
 * Respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 34,
  x = 0,
  duration = 0.8,
  once = true,
  amount = 0.2,
  as = 'div',
  style,
}) {
  const prefersReduced = useReducedMotion()
  const Component = motion[as] || motion.div

  return (
    <Component
      className={className}
      style={style}
      initial={prefersReduced ? false : { opacity: 0, y, x }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount, margin: '0px 0px -60px 0px' }}
      transition={{ duration: prefersReduced ? 0 : duration, delay: prefersReduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
