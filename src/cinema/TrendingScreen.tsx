import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { dishById, restaurantById } from '../data/dishes'
import { useApp } from '../store/AppContext'
import Poster from './Poster'

const SHELF = [
  { id: 'd20', w: 150, h: 270 },
  { id: 'd05', w: 170, h: 300 },
  { id: 'd06', w: 145, h: 262 },
  { id: 'd12', w: 165, h: 292 },
  { id: 'd18', w: 150, h: 268 },
  { id: 'd15', w: 175, h: 310 },
  { id: 'd08', w: 145, h: 258 },
  { id: 'd01', w: 168, h: 296 },
  { id: 'd03', w: 150, h: 272 },
  { id: 'd13', w: 162, h: 286 },
  { id: 'd21', w: 148, h: 264 },
  { id: 'd04', w: 170, h: 302 },
]

export default function TrendingScreen({ query }: { query: string }) {
  const { openModal, navigate } = useApp()
  const scroller = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const onResize = () => setScale(Math.min(1, Math.max(0.6, window.innerWidth / 1440)))
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SHELF.map((s) => ({ ...s, dish: dishById(s.id)! })).filter(({ dish }) => {
      if (!q) return true
      const r = restaurantById(dish.restaurantId)
      return `${dish.name} ${dish.category} ${dish.tags.join(' ')} ${r.name} ${r.cuisine}`.toLowerCase().includes(q)
    })
  }, [query])

  const scroll = (d: 1 | -1) => scroller.current?.scrollBy({ left: d * 460, behavior: 'smooth' })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') scroll(1)
      if (e.key === 'ArrowLeft') scroll(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="cinema-frame relative mx-auto mt-4 min-h-[calc(100vh-100px)] w-[calc(100%-1.5rem)] max-w-[1480px] overflow-hidden rounded-[26px] border border-white/10 sm:mt-5 sm:w-[calc(100%-3rem)]">
      {/* warm overhead glow */}
      <div className="cinema-spot pointer-events-none absolute left-1/2 top-[-72px] h-[330px] w-[420px] -translate-x-1/2 rounded-full" />

      <div className="relative z-10 pt-10 text-center sm:pt-14">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.42em] text-champagne/50">Davinucci tv</p>
        <h1 className="editorial mt-2 text-[58px] leading-none text-champagne sm:text-[80px]">Trending</h1>
        <p className="mt-2 text-[11.5px] text-champagne/45">The dishes everyone is ordering right now</p>
      </div>

      {/* Poster shelf */}
      <div className="relative mt-8 sm:mt-12">
        <div
          ref={scroller}
          className="no-scrollbar relative z-10 flex items-end gap-5 overflow-x-auto px-7 pb-2 sm:gap-7 sm:px-12"
          style={{ scrollSnapType: 'x proximity' }}
        >
          {visible.map(({ dish, w, h }, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.045, 0.4) }}
              className="snap-start"
            >
              <Poster dish={dish} width={Math.round(w * scale)} height={Math.round(h * scale)} showLabel onClick={() => openModal(dish)} />
            </motion.div>
          ))}
          {visible.length === 0 && (
            <p className="py-20 text-center text-[13px] text-champagne/60">No titles match “{query}”.</p>
          )}
        </div>
        {/* reflective floor */}
        <div className="cinema-floor pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42%]" />
        <span className="cinema-dot pointer-events-none absolute bottom-[16%] left-[19%] z-20 h-2 w-2 rounded-full" />
        <span className="cinema-dot pointer-events-none absolute bottom-[8%] left-[47%] z-20 h-2.5 w-2.5 rounded-full" />
        <span className="cinema-dot pointer-events-none absolute bottom-[13%] left-[70%] z-20 h-1.5 w-1.5 rounded-full" />
      </div>

      {/* Shelf controls */}
      <div className="relative z-20 mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-7 pb-8 pt-6 sm:px-12">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-champagne/55">01 / {String(visible.length).padStart(2, '0')} · Trending now</span>
          <span className="hidden h-px w-12 bg-white/20 sm:block" />
          <button onClick={() => navigate('/featured')} className="flex items-center gap-1.5 text-[11px] font-semibold text-brightgold transition-colors hover:text-champagne">
            Open your video <ArrowRight size={13} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => scroll(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-champagne/75 transition-colors hover:bg-white/10 hover:text-champagne" aria-label="Scroll posters left"><ChevronLeft size={16} /></button>
          <button onClick={() => scroll(1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-champagne/75 transition-colors hover:bg-white/10 hover:text-champagne" aria-label="Scroll posters right"><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  )
}
