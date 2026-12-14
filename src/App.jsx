import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { BootContext } from './context/BootContext'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import StructuredData from './components/StructuredData'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Bridal from './pages/Bridal'
import Gallery from './pages/Gallery'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact'
import Appointment from './pages/Appointment'
import NotFound from './pages/NotFound'

export default function App() {
  const [loading, setLoading] = useState(true)
  const prefersReduced = useReducedMotion()
  const location = useLocation()

  useEffect(() => {
    document.body.classList.add('is-loading')
    const timer = window.setTimeout(
      () => {
        setLoading(false)
        document.body.classList.remove('is-loading')
      },
      prefersReduced ? 350 : 1650,
    )

    return () => {
      window.clearTimeout(timer)
      document.body.classList.remove('is-loading')
    }
  }, [prefersReduced])

  return (
    <BootContext.Provider value={!loading}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

      <ScrollToTop />
      <StructuredData />
      <Navbar />

      <main id="main-content">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="page-transition"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/bridal" element={<Bridal />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/appointment" element={<Appointment />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <WhatsAppButton />
    </BootContext.Provider>
  )
}
