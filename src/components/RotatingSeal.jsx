import { useId } from 'react'

export default function RotatingSeal({ text = 'ZHAGARAM · BEAUTY ATELIER · CHENNAI · ' }) {
  const id = useId().replace(/:/g, '')

  return (
    <div className="rotating-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path
            id={`seal-path-${id}`}
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          />
        </defs>
        <circle cx="60" cy="60" r="25" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
        <text>
          <textPath href={`#seal-path-${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="seal-star">✦</span>
    </div>
  )
}
