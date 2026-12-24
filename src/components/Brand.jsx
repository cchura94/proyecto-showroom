export default function Brand({ compact = false }) {
  return (
    <div className={`brand${compact ? ' brand--compact' : ''}`}>
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <path d="M20 2.5 35 11v18L20 37.5 5 29V11L20 2.5Z" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          <path
            d="M14 29V13.5L20 10l6 3.5V29l-6 3.2V21"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="brand__text">
        <span className="brand__name">Green Tower</span>
        <span className="brand__sub">Showroom virtual 3D</span>
      </span>
    </div>
  )
}
