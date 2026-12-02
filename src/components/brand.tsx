export function Wordmark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 204 67" fill="currentColor" aria-hidden="true">
      <path d="M0 0h12l20 38V0h13v67H33L13 29v38H0zm53 13C53 4 59 0 68 0h17c9 0 15 4 15 13v41c0 9-6 13-15 13H68c-9 0-15-4-15-13zm13 1v39c0 2 1 3 3 3h15c2 0 3-1 3-3V14c0-2-1-3-3-3H69c-2 0-3 1-3 3zm42-14h13l14 28 14-28h13v67h-13V23l-14 26-14-26v44h-13zM179 0h15l10 67h-13l-2-15h-16l-2 15h-13zm-4 41h12l-6-29z" />
    </svg>
  )
}

export function Emblem({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2">
        {[0, 90, 180, 270].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 32 32)`}>
            <path d="M32 30C17 27 19 13 32 5c13 8 15 22 0 25Z" />
            <path d="M32 30c-4-8 5-13 0-23" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function Brand({ className = '' }: { className?: string }) {
  return (
    <a className={`brand ${className}`} href="#inicio" aria-label="NOMA Coffee, início">
      <Wordmark />
      <span aria-hidden="true">COFFEE</span>
    </a>
  )
}
