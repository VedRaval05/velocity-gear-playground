export function Logo({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="apex-logo" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--cyan)" />
          <stop offset="0.5" stopColor="var(--volt)" />
          <stop offset="1" stopColor="var(--coral)" />
        </linearGradient>
      </defs>
      <path d="M32 8 56 54H43L32 31 21 54H8Z" fill="url(#apex-logo)" />
    </svg>
  );
}
