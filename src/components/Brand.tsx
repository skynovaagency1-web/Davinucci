interface BrandMarkProps {
  size?: number
  tone?: 'dark' | 'light'
  className?: string
}

/** Angular, symmetric leaf/flame emblem — the Davinucci monogram. */
export function BrandMark({ size = 38, tone = 'dark', className = '' }: BrandMarkProps) {
  const main = tone === 'dark' ? '#38291B' : '#F9E7B7'
  const accent = tone === 'dark' ? '#B18B4D' : '#D4B06A'
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M24 3.5 30.5 21 24 44.5 17.5 21 24 3.5Z" fill={main} />
      <path d="M17.5 21 5.5 11.5 7 30.5 17.5 34 17.5 21Z" fill={main} />
      <path d="M30.5 21 42.5 11.5 41 30.5 30.5 34 30.5 21Z" fill={main} />
      <path d="M24 12 27 22 24 32 21 22 24 12Z" fill={accent} />
      <path d="M17.5 21 10 16.5 10.5 26l7 3.5M30.5 21 38 16.5 37.5 26l-7 3.5" stroke={accent} strokeWidth="1.1" opacity=".7" />
    </svg>
  )
}

/** Editorial wordmark lockup, echoing the uppercase logo + small-caps subline of the reference. */
export function BrandWordmark({ tone = 'dark', compact = false, className = '' }: { tone?: 'dark' | 'light'; compact?: boolean; className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`${compact ? 'text-[12px] sm:text-[17px]' : 'text-[17px] sm:text-[19px]'} font-bold uppercase tracking-[0.18em] ${tone === 'dark' ? 'text-ink' : 'text-champagne'}`}>
        Davinucci
      </span>
      <span className={`mt-[3px] ${compact ? 'text-[6.5px] sm:text-[8.5px]' : 'text-[8.5px]'} font-semibold uppercase tracking-[0.42em] ${tone === 'dark' ? 'text-gold' : 'text-brightgold'}`}>
        Food Atelier
      </span>
    </span>
  )
}
