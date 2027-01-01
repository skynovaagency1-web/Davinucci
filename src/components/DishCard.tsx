import { motion } from 'framer-motion'
import { Bookmark, Clock3, Play, Plus, Star, Truck } from 'lucide-react'
import { currency, restaurantById, type Dish } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from './SmartImage'

export default function DishCard({ dish, index }: { dish: Dish; index: number }) {
  const { saved, toggleSave, openModal, quickAdd, activeBoard } = useApp()
  const isSaved = saved.includes(dish.id)
  const restaurant = restaurantById(dish.restaurantId)

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.035, 0.45), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 340, damping: 22 } }}
      className="group relative cursor-pointer overflow-hidden rounded-[18px] border border-line bg-white shadow-sm transition-shadow duration-300 hover:shadow-card"
      onClick={() => openModal(dish)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(dish) } }}
      aria-label={`View ${dish.name}`}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: dish.ratio }}>
        <SmartImage
          src={dish.image}
          alt={dish.name}
          accent={dish.accent}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.08]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

        {/* top-left floating badges */}
        <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {dish.freeDelivery ? (
            <span className="glass flex items-center gap-1 rounded-full border border-white/60 px-2.5 py-1 text-[10.5px] font-semibold text-sage shadow-pill">
              <Truck size={11} /> Free Delivery
            </span>
          ) : (
            <span className="glass flex items-center gap-1 rounded-full border border-white/60 px-2.5 py-1 text-[10.5px] font-semibold text-ink shadow-pill">
              <Clock3 size={11} /> {dish.minutes}–{dish.minutes + 8} min
            </span>
          )}
          {dish.chefsPick && (
            <span className="glass-dark rounded-full border border-white/20 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white">
              Chef's pick
            </span>
          )}
        </div>

        {/* top-right glassmorphic action pills */}
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); toggleSave(dish.id) }}
            className={`flex h-8 w-8 items-center justify-center rounded-full border shadow-pill backdrop-blur-xl transition-all duration-200 active:scale-90 ${
              isSaved ? 'border-gold bg-gold text-white' : 'border-white/60 bg-white/80 text-ink hover:bg-white'
            }`}
            aria-label={isSaved ? 'Remove from boards' : 'Save to board'}
            title={isSaved ? 'Remove from boards' : 'Save to board'}
          >
            <Bookmark size={14} strokeWidth={2} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); quickAdd(dish) }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/80 text-ink opacity-100 shadow-pill backdrop-blur-xl transition-all duration-200 hover:bg-ink hover:text-white active:scale-90 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
            aria-label={`Add ${dish.name} to cart`}
            title="Quick add to cart"
          >
            <Plus size={16} strokeWidth={2.2} />
          </button>
        </div>

        {/* rating pill */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-full border border-white/60 bg-white/85 px-2 py-1 text-[10.5px] font-semibold text-ink backdrop-blur-md">
          <Star size={11} className="fill-brightgold text-brightgold" /> {dish.rating.toFixed(1)}
        </div>

        {/* vertical preview clip indicator */}
        {dish.isClip && (
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
            <Play size={10} fill="currentColor" /> 0:12
          </div>
        )}
        {dish.isClip && (
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/30">
            <div className="h-full w-1/3 animate-pulsesoft bg-gold" />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-3.5 pb-3.5 pt-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="editorial line-clamp-2 min-h-[38px] text-[17px] leading-[1.08] tracking-[-0.01em] sm:min-h-[42px] sm:text-[20px]">{dish.name}</h3>
            <p className="mt-1 flex items-center gap-1 truncate text-[11.5px] text-muted">
              <span className="h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: restaurant.accent }} />
              {restaurant.name}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-line bg-canvas px-2.5 py-1 text-[12.5px] font-bold tabular-nums">
            {currency(dish.price)}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {dish.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-medium text-muted">{tag}</span>
          ))}
          {activeBoard && dish.boardIds.includes(activeBoard) && (
            <span className="ml-auto text-[10px] font-semibold uppercase tracking-[0.08em] text-gold">On this board</span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
