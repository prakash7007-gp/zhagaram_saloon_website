import { motion } from 'framer-motion'

export default function Preloader() {
  return (
    <motion.div
      className="preloader"
      role="status"
      aria-label="Loading Zhagaram Beauty Salon"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="preloader-inner">
        <div className="preloader-emblem">
          <svg className="preloader-ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle className="preloader-ring-track" cx="60" cy="60" r="55" />
            <circle className="preloader-ring-arc" cx="60" cy="60" r="55" />
          </svg>
          <span className="preloader-mark" aria-hidden="true">
            Z
          </span>
        </div>
        <motion.p
          className="preloader-word"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          ZHAGARAM
        </motion.p>
        <motion.p
          className="preloader-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          Beauty Salon
        </motion.p>
        <div className="preloader-line" aria-hidden="true">
          <span />
        </div>
      </div>
      <span className="visually-hidden">Loading, please wait.</span>
    </motion.div>
  )
}
