import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'

export default function Gallery({
  items,
  categories,
  showFilters = true,
  initialCategory = 'All',
  ariaLabel = 'Portfolio gallery',
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [selected, setSelected] = useState(null)
  const closeRef = useRef(null)
  const filteredRef = useRef([])
  const prefersReduced = useReducedMotion()

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return items
    return items.filter((item) => item.category === activeCategory)
  }, [items, activeCategory])

  const isOpen = selected !== null
  const current = isOpen ? filtered[selected] : null

  useEffect(() => {
    filteredRef.current = filtered
  }, [filtered])

  useEffect(() => {
    if (!isOpen) return undefined

    const previouslyFocused = document.activeElement
    document.body.classList.add('gallery-open')
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80)

    const onKeyDown = (event) => {
      const length = filteredRef.current.length
      if (!length) return
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setSelected((index) => (index === null ? index : (index + 1) % length))
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setSelected((index) => (index === null ? index : (index - 1 + length) % length))
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('gallery-open')
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [isOpen])

  const changeCategory = (category) => {
    setSelected(null)
    setActiveCategory(category)
  }

  const goPrev = () => {
    const length = filtered.length
    if (!length) return
    setSelected((index) => (index === null ? index : (index - 1 + length) % length))
  }

  const goNext = () => {
    const length = filtered.length
    if (!length) return
    setSelected((index) => (index === null ? index : (index + 1) % length))
  }

  return (
    <div className="gallery-block">
      {showFilters && (
        <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`gallery-filter ${activeCategory === category ? 'is-active' : ''}`}
              aria-pressed={activeCategory === category}
              onClick={() => changeCategory(category)}
            >
              {category}
              <span className="gallery-filter-count">
                {category === 'All'
                  ? items.length
                  : items.filter((item) => item.category === category).length}
              </span>
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="gallery-grid" aria-label={ariaLabel}>
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((item, index) => (
            <motion.button
              type="button"
              layout
              key={item.id}
              className="gallery-tile"
              onClick={() => setSelected(index)}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{
                duration: prefersReduced ? 0 : 0.5,
                delay: prefersReduced ? 0 : Math.min(index * 0.035, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              <span className="gallery-tile-shade" aria-hidden="true" />
              <span className="gallery-tile-content">
                <span className="gallery-tile-category">{item.category}</span>
                <span className="gallery-tile-caption">{item.caption}</span>
              </span>
              <span className="gallery-tile-plus" aria-hidden="true">
                <Plus size={17} strokeWidth={1.4} />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="gallery-empty">New imagery is being prepared for this category. Please check back soon.</p>
      )}

      {createPortal(
        <AnimatePresence>
          {isOpen && current && (
            <motion.div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={`${current.caption} — enlarged gallery view`}
              onClick={() => setSelected(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                ref={closeRef}
                type="button"
                className="lightbox-close"
                onClick={() => setSelected(null)}
                aria-label="Close gallery"
              >
                <X size={22} strokeWidth={1.3} />
              </button>

              <button type="button" className="lightbox-nav lightbox-nav--prev" onClick={(event) => { event.stopPropagation(); goPrev() }} aria-label="Previous image">
                <ChevronLeft size={26} strokeWidth={1.2} />
              </button>

              <motion.div
                className="lightbox-content"
                onClick={(event) => event.stopPropagation()}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="lightbox-image-wrap">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={current.id}
                      src={current.src}
                      alt={current.alt}
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </AnimatePresence>
                </div>
                <div className="lightbox-caption">
                  <div>
                    <span className="lightbox-category">{current.category}</span>
                    <p>{current.caption}</p>
                  </div>
                  <span className="lightbox-count">
                    {String(selected + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>

              <button type="button" className="lightbox-nav lightbox-nav--next" onClick={(event) => { event.stopPropagation(); goNext() }} aria-label="Next image">
                <ChevronRight size={26} strokeWidth={1.2} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  )
}
