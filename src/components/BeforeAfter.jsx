import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

export default function BeforeAfter({ transformation, className = '' }) {
  const [position, setPosition] = useState(52)

  return (
    <figure className={`compare-figure ${className}`.trim()}>
      <div className="compare" style={{ '--compare-position': `${position}%` }}>
        <img className="compare-image compare-image--after" src={transformation.after} alt={transformation.afterAlt} loading="lazy" decoding="async" />

        <div className="compare-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img className="compare-image" src={transformation.before} alt={transformation.beforeAlt} loading="lazy" decoding="async" />
        </div>

        <span className="compare-label compare-label--before">Before</span>
        <span className="compare-label compare-label--after">After</span>

        <span className="compare-divider" aria-hidden="true">
          <span className="compare-handle">
            <MoveHorizontal size={16} strokeWidth={1.5} />
          </span>
        </span>

        <input
          className="compare-range"
          type="range"
          min="0"
          max="100"
          step="1"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Reveal before and after: ${transformation.title}`}
          aria-valuetext={`${position}% of the before image shown`}
        />
      </div>

      <figcaption className="compare-caption">
        <span className="compare-caption-index" aria-hidden="true">
          01
        </span>
        <div>
          <h3>{transformation.title}</h3>
          <p>{transformation.service}</p>
        </div>
        <span className="compare-caption-note">{transformation.note}</span>
      </figcaption>
    </figure>
  )
}
