import { Link } from 'react-router-dom'

export default function Logo({ onClick, className = '', variant = 'light' }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`brand brand--${variant} ${className}`.trim()}
    >
      <span className="brand-mark" aria-hidden="true">
        <span>Z</span>
      </span>
      <span className="brand-copy">
        <span className="brand-word">ZHAGARAM</span>
        <span className="brand-sub">Beauty Salon</span>
      </span>
    </Link>
  )
}
