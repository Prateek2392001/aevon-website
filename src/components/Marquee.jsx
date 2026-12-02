export default function Marquee({ children, variant = 'text' }) {
  const content = Array(6).fill(children)
  return (
    <div className={`marquee marquee--${variant}`} aria-label={variant === 'text' ? 'AEVON Time Beyond Limits' : 'Watch collection imagery'}>
      <div className="marquee-track">
        {content.map((item, index) => <div className="marquee-item" key={index}>{item}</div>)}
      </div>
    </div>
  )
}
