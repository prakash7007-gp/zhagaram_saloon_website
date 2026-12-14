import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  text,
  action,
  align = 'left',
  theme = 'light',
  className = '',
  headingLevel = 'h2',
}) {
  const Heading = headingLevel

  return (
    <Reveal className={`section-heading section-heading--${align} section-heading--${theme} ${className}`.trim()}>
      <div className="section-heading-copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Heading className="section-title">{title}</Heading>
        {text && <p className="section-lede">{text}</p>}
      </div>
      {action && <div className="section-heading-action">{action}</div>}
    </Reveal>
  )
}
