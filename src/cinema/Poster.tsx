import { Play } from 'lucide-react'
import { restaurantById, type Dish } from '../data/dishes'
import SmartImage from '../components/SmartImage'

interface PosterProps {
  dish: Dish
  width: number
  height: number
  className?: string
  showLabel?: boolean
  play?: boolean
  onClick?: () => void
}

/** A vertical "film poster" built from a dish photograph. */
export default function Poster({ dish, width, height, className = '', showLabel = false, play = false, onClick }: PosterProps) {
  const restaurant = restaurantById(dish.restaurantId)
  return (
    <div className={`shrink-0 ${className}`} style={{ width }}>
      {showLabel && (
        <p className="mb-2 truncate px-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-champagne/55">{dish.name}</p>
      )}
      <button
        onClick={onClick}
        className="poster-shadow group relative block overflow-hidden rounded-[4px] bg-ink text-left"
        style={{ width, height }}
        aria-label={`Open ${dish.name}`}
      >
        <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="absolute inset-0 h-full w-full" imgClassName="object-cover saturate-[0.92] contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/18 to-black/25" />
        <div className="absolute inset-x-0 bottom-0 p-2.5 text-champagne">
          <p className="truncate text-[7.5px] font-semibold uppercase tracking-[0.2em] text-brightgold/90">{restaurant.name}</p>
          <p className="editorial mt-0.5 line-clamp-2 text-[17px] leading-[1.02] drop-shadow">{dish.name}</p>
          <div className="mt-1.5 h-px w-7 bg-brightgold/70" />
          <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-champagne/60">Davinucci · 2026</p>
        </div>
        {dish.isClip && (
          <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/55 px-1.5 py-0.5 text-[8px] font-bold text-champagne backdrop-blur-sm">
            <Play size={7} fill="currentColor" /> 0:12
          </span>
        )}
        {play && (
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-champagne/90 text-ink shadow-float transition-transform duration-300 group-hover:scale-110">
            <Play size={20} fill="currentColor" className="ml-0.5" />
          </span>
        )}
      </button>
      {/* Mirrored reflection on the "floor" */}
      <div className="poster-reflection relative mt-1 overflow-hidden" style={{ width, height: Math.round(height * 0.38) }}>
        <div className="absolute left-0 top-0 opacity-70" style={{ width, height, transform: 'scaleY(-1)' }}>
          <SmartImage src={dish.image} alt="" accent={dish.accent} className="h-full w-full" imgClassName="object-cover saturate-[0.8]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        </div>
      </div>
    </div>
  )
}
