import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MoreHorizontal, Plus, Sparkles } from 'lucide-react'
import { currency, dishById, restaurantById } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from '../components/SmartImage'

const SLIDE_IDS = ['d01', 'd04', 'd06', 'd08', 'd12', 'd15', 'd18', 'd20']
const slides = SLIDE_IDS.map((id) => dishById(id)!)

export default function GalleryPage() {
  const { openModal, quickAdd, saved, toggleSave } = useApp()
  const [index, setIndex] = useState(0)
  const n = slides.length

  const step = (d: 1 | -1) => setIndex((i) => (i + d + n) % n)
  const offsetOf = (i: number) => {
    let d = i - index
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    return d
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % n)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + n) % n)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [n])

  const active = slides[index]
  const activeRestaurant = restaurantById(active.restaurantId)

  return (
    <section className="mt-9 sm:mt-12">
      {/* Cover flow */}
      <div className="flow-perspective relative mx-auto flex h-[360px] w-full items-center justify-center overflow-hidden sm:h-[480px] lg:h-[540px]">
        {slides.map((dish, i) => {
          const offset = offsetOf(i)
          if (Math.abs(offset) > 3) return null
          const centered = offset === 0
          const restaurant = restaurantById(dish.restaurantId)
          return (
            <motion.button
              key={dish.id}
              onClick={() => (centered ? openModal(dish) : setIndex(i))}
              initial={false}
              animate={{
                x: offset * 168,
                scale: 1 - Math.abs(offset) * 0.12,
                rotateY: offset * -22,
                opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.22,
                filter: `blur(${Math.abs(offset) * 1.6}px)`,
              }}
              transition={{ type: 'spring', stiffness: 210, damping: 26 }}
              style={{ zIndex: 20 - Math.abs(offset) }}
              className={`flow-card absolute overflow-hidden rounded-[26px] border border-white/50 bg-ink text-left ${centered ? 'h-[340px] w-[250px] sm:h-[450px] sm:w-[330px]' : 'h-[300px] w-[220px] sm:h-[400px] sm:w-[290px]'}`}
              aria-label={centered ? `Expand ${dish.name}` : `View ${dish.name} slide`}
            >
              <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="absolute inset-0 h-full w-full" imgClassName="object-cover saturate-[1.08]" eager={centered} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/12" />

              {centered && (
                <>
                  <span className="glass absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 text-ink" onClick={(e) => { e.stopPropagation(); step(-1) }}>
                    <ChevronLeft size={16} />
                  </span>
                  <span
                    className="glass absolute left-1/2 top-3 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/70 px-3 py-1.5 text-[11px] font-semibold text-ink"
                    onClick={(e) => { e.stopPropagation(); openModal(dish) }}
                  >
                    <Sparkles size={12} className="text-gold" /> Expand
                  </span>
                  <span
                    className="glass absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 text-ink"
                    onClick={(e) => { e.stopPropagation(); quickAdd(dish) }}
                    title="Quick add"
                  >
                    <MoreHorizontal size={16} />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4 text-champagne sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="editorial text-[25px] leading-none sm:text-[32px]">{dish.name}</h2>
                      <span className="shrink-0 rounded-full border border-white/30 px-2.5 py-1 text-[10px] font-semibold text-champagne/90">{dish.minutes}–{dish.minutes + 8} min</span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-[11.5px] italic leading-relaxed text-champagne/85 sm:text-[12.5px]">“{dish.description}”</p>
                    <div className="mt-3 space-y-0.5 text-[10.5px] text-champagne/75 sm:text-[11.5px]">
                      <p><span className="font-semibold text-champagne">Kitchen:</span> {restaurant.name} · {restaurant.neighborhood}</p>
                      <p><span className="font-semibold text-champagne">Details:</span> {dish.tags.join(', ')} · ★ {dish.rating.toFixed(1)}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3">
                      <span className="text-[14px] font-bold">{currency(dish.price)}</span>
                      <span
                        className="flex items-center gap-1.5 rounded-full bg-champagne px-3 py-1.5 text-[11px] font-semibold text-ink"
                        onClick={(e) => { e.stopPropagation(); quickAdd(dish) }}
                      >
                        <Plus size={13} /> Add to order
                      </span>
                    </div>
                  </div>
                </>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Slide controls */}
      <div className="mx-auto mt-2 flex max-w-[860px] items-center justify-between gap-3 px-2">
        <button onClick={() => step(-1)} className="icon-btn h-10 w-10 border-white/70 bg-white/70 backdrop-blur-md" aria-label="Previous dish"><ChevronLeft size={18} /></button>
        <div className="text-center">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink/70">0{index + 1} / 0{n} · The edit</p>
          <p className="mt-1 text-[11.5px] text-ink/65">{activeRestaurant.cuisine} · use arrow keys or tap a card</p>
        </div>
        <button onClick={() => step(1)} className="icon-btn h-10 w-10 border-white/70 bg-white/70 backdrop-blur-md" aria-label="Next dish"><ChevronRight size={18} /></button>
      </div>

      {/* Filmstrip */}
      <div className="no-scrollbar mx-auto mt-6 flex max-w-[860px] items-center gap-2 overflow-x-auto px-2 pb-2">
        {slides.map((dish, i) => (
          <button
            key={dish.id}
            onClick={() => setIndex(i)}
            className={`group relative h-[62px] w-[86px] shrink-0 overflow-hidden rounded-xl border transition-all duration-300 sm:h-[74px] sm:w-[104px] ${i === index ? 'border-ink ring-2 ring-champagne' : 'border-white/60 opacity-70 hover:opacity-100'}`}
            aria-label={`Slide ${i + 1}: ${dish.name}`}
          >
            <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="h-full w-full" imgClassName="group-hover:scale-110" />
            <span className="absolute bottom-1 left-1 rounded-full bg-ink/70 px-1.5 text-[9px] font-bold text-champagne">{i + 1}</span>
          </button>
        ))}
      </div>

      {/* Curator note */}
      <div className="mx-auto mt-8 max-w-[860px] rounded-[22px] border border-white/70 bg-white/80 p-5 backdrop-blur-md sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Curator's note</p>
            <p className="editorial mt-1.5 text-[23px] leading-tight text-ink sm:text-[27px]">Every plate has a point of view.</p>
            <p className="mt-1.5 max-w-[520px] text-[12px] leading-relaxed text-muted">
              This rotating exhibition pulls one signature dish from each partner kitchen. Save what stays with you, or add it straight to your order.
            </p>
          </div>
          <button
            onClick={() => toggleSave(active.id)}
            className="pill h-10 shrink-0 border-ink bg-ink px-4 text-[12px] font-semibold text-champagne"
          >
            {saved.includes(active.id) ? 'Saved to boards ✓' : 'Save this dish'}
          </button>
        </div>
      </div>
    </section>
  )
}
