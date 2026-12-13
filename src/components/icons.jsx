/** Iconitos dibujados en SVG (en lugar de emojis). */

export function PawIcon({ className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="currentColor">
        <ellipse cx="32" cy="42" rx="13" ry="11" />
        <ellipse cx="15" cy="27" rx="6" ry="7.5" />
        <ellipse cx="25.5" cy="17" rx="6" ry="7.5" />
        <ellipse cx="38.5" cy="17" rx="6" ry="7.5" />
        <ellipse cx="49" cy="27" rx="6" ry="7.5" />
      </g>
    </svg>
  )
}

export function LockIcon({ className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10" width="14" height="11" rx="3" fill="currentColor" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2.4" fill="none" />
    </svg>
  )
}

export function SnowCloudIcon({ className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M9 19a6 6 0 0 1 1-11.9A7 7 0 0 1 23.5 9 5 5 0 0 1 23 19z" fill="#cfe3f7" stroke="#5b8fc4" strokeWidth="1.8" />
      {[[10, 24], [16, 26], [22, 24]].map(([x, y]) => (
        <g key={x} stroke="#5b8fc4" strokeWidth="1.6" strokeLinecap="round">
          <path d={`M${x} ${y - 2.5} v5 M${x - 2.2} ${y - 1.2} l4.4 2.4 M${x - 2.2} ${y + 1.2} l4.4 -2.4`} />
        </g>
      ))}
    </svg>
  )
}

export function SunCloudIcon({ className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="21" cy="11" r="6" fill="#ffd97a" stroke="#e5a51d" strokeWidth="1.6" />
      <path d="M8 25a5.5 5.5 0 0 1 .8-10.9A6.5 6.5 0 0 1 21 15.5 4.7 4.7 0 0 1 21 25z" fill="#fff" stroke="#5b8fc4" strokeWidth="1.8" />
    </svg>
  )
}

export function SignIcon({ className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="14.5" y="14" width="3" height="15" rx="1.2" fill="#a0715b" />
      <rect x="4" y="5" width="24" height="12" rx="3" fill="#f6e6d2" stroke="#a0715b" strokeWidth="2" />
      <path d="M9 10h14M9 13h9" stroke="#c8476e" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
