import { useEffect, useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'

/** A small pool of very widely-used Unsplash food photos used if a primary URL 404s. */
const FALLBACKS = [
  'photo-1504674900247-0877df9cc836',
  'photo-1546069901-ba9599a7e63c',
  'photo-1568909344668-6f14a07b56ae',
  'photo-1565299624946-b28f40a0ae38',
  'photo-1579871494447-9811cf80d66c',
  'photo-1551024506-0bccd828d307',
  'photo-1569718212165-3a8278d5f624',
  'photo-1512621776951-a57141f2eefd',
]

interface SmartImageProps {
  src: string
  alt: string
  accent?: string
  className?: string
  imgClassName?: string
  eager?: boolean
}

/** Image with a soft loading shimmer and a designed, on-brand fallback. */
export default function SmartImage({
  src,
  alt,
  accent = '#F3E6C8',
  className = '',
  imgClassName = '',
  eager = false,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setAttempt(0)
    setFailed(false)
  }, [src])

  const hash = [...alt].reduce((n, c) => n + c.charCodeAt(0), 0)
  const currentSrc = attempt === 0
    ? src
    : `https://images.unsplash.com/${FALLBACKS[hash % FALLBACKS.length]}?auto=format&fit=crop&w=900&q=80`

  const onError = () => {
    setLoaded(false)
    if (attempt === 0) setAttempt(1)
    else setFailed(true)
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: accent }}>
      {!loaded && !failed && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-white/20" />
          <div className="absolute inset-y-0 w-1/2 animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </div>
      )}
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink/40" style={{ background: `linear-gradient(140deg, ${accent}, #FFFCF5 120%)` }}>
          <UtensilsCrossed size={26} strokeWidth={1.2} />
          <span className="editorial text-lg italic">{alt}</span>
        </div>
      ) : (
        <img
          src={currentSrc}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={onError}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  )
}
