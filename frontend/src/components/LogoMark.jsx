// Same J mark as public/favicon.svg
function LogoMark({ size = 40, className = '' }) {
  return (
    <svg className={`logo-mark ${className}`} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="logo-mark-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b5cff" />
          <stop offset="1" stopColor="#0095ff" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#logo-mark-g)" />
      <path d="M43 17v19a11 11 0 0 1-22 0" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      <circle className="logo-mark-dot" cx="24" cy="19" r="6.5" fill="#ff7a00" />
    </svg>
  )
}

export default LogoMark
