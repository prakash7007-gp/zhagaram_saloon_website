import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you were looking for has moved or no longer exists. Return to Zhagaram Beauty Salon."
        path="/404"
        noIndex
      />
      <section className="not-found">
        <div className="not-found-glow" aria-hidden="true" />
        <div className="shell not-found-inner">
          <p className="eyebrow eyebrow--gold">A small detour</p>
          <span className="not-found-number" aria-hidden="true">
            404
          </span>
          <h1>
            This page has <em>slipped away.</em>
          </h1>
          <p>
            The link may have moved, or the page is taking a quiet moment. Let&apos;s take you back to
            somewhere beautiful.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn-lux">
              <ArrowLeft size={16} strokeWidth={1.6} />
              <span>Return home</span>
            </Link>
            <Link to="/appointment" className="btn-ghost">
              <span>Book an appointment</span>
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
