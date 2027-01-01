import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bookmark, ChevronLeft, ChevronRight, Film, Gem, Layers, Music2,
  Play, Scissors, Tv, User, Users,
} from 'lucide-react'
import { currency, dishes, restaurantById, type Dish } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from '../components/SmartImage'
import Poster from './Poster'

const navItems = [
  { label: 'For you', Icon: User, action: 'home' },
  { label: 'Free', Icon: Gem, action: 'free' },
  { label: 'Films', Icon: Film, action: '/gallery' },
  { label: 'Series', Icon: Layers, action: '/boards' },
  { label: 'Classics', Icon: Tv, action: '/atelier' },
  { label: 'Shorts', Icon: Scissors, action: '/menu' },
  { label: 'Creators', Icon: Users, action: '/contact' },
] as const

export default function FeaturedScreen({ query }: { query: string }) {
  const {
    openModal, navigate, toggleSave, saved, setQuery, setCategory, quickAdd, notify,
  } = useApp()

  const [index, setIndex] = useState(0)
  const collection = useMemo(() => {
    const q = query.trim().toLowerCase()
    return dishes.filter((d) => !q || `${d.name} ${d.category} ${d.tags.join(' ')} ${restaurantById(d.restaurantId).name}`.toLowerCase().includes(q))
  }, [query])
  const list = collection.length ? collection : dishes
  const active: Dish = list[index % list.length]
  const restaurant = restaurantById(active.restaurantId)
  const fan = Array.from({ length: 5 }, (_, i) => list[(index + i + 1) % list.length])
  const isSaved = saved.includes(active.id)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % list.length)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + list.length) % list.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [list.length, setIndex])

  const step = (d: 1 | -1) => setIndex((i) => (i + d + list.length) % list.length)

  const bottomAction = (action: string) => {
    if (action === 'home') { setQuery(''); navigate('/', { hash: '#discover' }) }
    else if (action === 'free') { setCategory('Under 25 mins'); setQuery(''); navigate('/', { hash: '#discover' }) }
    else navigate(action as '/gallery')
  }

  const keywords = [active.category, ...active.tags.slice(0, 2), restaurant.name]

  return (
    <div className="cinema-frame relative mx-auto mt-4 min-h-[calc(100vh-100px)] w-[calc(100%-1.5rem)] max-w-[1480px] overflow-hidden rounded-[26px] border border-white/10 sm:mt-5 sm:w-[calc(100%-3rem)]">
      <div className="pointer-events-none absolute -left-2 -top-3 z-0 hidden select-none text-[110px] leading-none text-champagne/[0.035] lg:block editorial">Davinucci</div>
      <p className="absolute left-6 top-1 z-10 hidden text-[8.5px] font-bold uppercase tracking-[0.3em] text-champagne/25 sm:left-9 sm:top-3 sm:block">Davinucci tv · Tonight</p>
      <h1 className="editorial absolute left-6 top-1 z-10 text-[42px] leading-none text-champagne/90 sm:left-9 sm:top-2 sm:text-[58px]">Your video</h1>

      <div className="relative z-10 grid gap-6 px-5 pb-4 pt-20 sm:px-8 sm:pt-24 lg:grid-cols-[290px_230px_1fr] lg:gap-8">
        {/* Left info panel */}
        <motion.aside
          key={active.id}
          initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}
          className="h-fit rounded-[20px] border border-white/15 bg-white/[0.035] p-5 backdrop-blur-sm sm:p-6"
        >
          <p className="text-[9.5px] font-bold uppercase tracking-[0.24em] text-brightgold/85">{active.category} · {active.tags[0] ?? 'Signature'}</p>
          <h2 className="editorial mt-3 text-[34px] leading-[1.02] text-champagne sm:text-[38px]">{active.name}</h2>
          <p className="mt-3 line-clamp-4 text-[12px] leading-relaxed text-champagne/65">{active.description.slice(0, 190)}{active.description.length > 190 ? '...' : ''}</p>
          <div className="my-5 h-px bg-white/15" />
          <div className="grid grid-cols-3 gap-2">
            {[['PREP', `${active.minutes} min`], ['SERVES', active.price > 18 ? '2–3' : '1–2'], ['RATING', `★ ${active.rating.toFixed(1)}`]].map(([k, v]) => (
              <div key={k}>
                <p className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-champagne/45">{k}</p>
                <p className="mt-1 text-[12.5px] font-medium text-champagne/90">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[11px] text-champagne/55">By {restaurant.name} · {active.freeDelivery ? 'Free delivery' : restaurant.cuisine}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button onClick={() => openModal(active)} className="flex h-9 items-center gap-2 rounded-full bg-champagne px-4 text-[12px] font-semibold text-ink transition-colors hover:bg-brightgold">
              <Play size={12} fill="currentColor" /> Play
            </button>
            <button onClick={() => { setQuery(active.name); navigate('/menu') }} className="h-9 rounded-full border border-white/25 px-4 text-[12px] font-medium text-champagne transition-colors hover:bg-white/10">Details</button>
          </div>
          <button onClick={() => toggleSave(active.id)} className="mt-3 flex h-9 items-center gap-2 rounded-full border border-white/25 px-4 text-[12px] font-medium text-champagne transition-colors hover:bg-white/10">
            {isSaved ? <Bookmark size={12} fill="currentColor" /> : <Music2 size={12} />} {isSaved ? 'Saved to board' : 'Save to board'}
          </button>
        </motion.aside>

        {/* Centre featured poster */}
        <div className="flex flex-col items-center">
          <Poster dish={active} width={210} height={320} play onClick={() => openModal(active)} />
          <p className="mt-1 w-[210px] truncate text-center text-[10.5px] font-medium text-champagne/55">{active.name}</p>
          <p className="mt-0.5 text-[10px] text-champagne/35">{currency(active.price)} · {restaurant.name}</p>
        </div>

        {/* Right fan of overlapping posters */}
        <div className="relative min-h-[330px] overflow-hidden">
          <div className="relative mx-auto h-[330px] w-full max-w-[620px]">
            {fan.map((d, i) => (
              <motion.button
                key={d.id}
                onClick={() => setIndex((index + i + 1) % list.length)}
                initial={false}
                animate={{ x: i * 82, y: i * 5, rotate: i * 2.4 - 3, opacity: 1 - i * 0.13 }}
                whileHover={{ y: -12, rotate: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                style={{ zIndex: 10 - i }}
                className="absolute left-2 top-3 h-[270px] w-[158px] overflow-hidden rounded-[5px] border border-white/15 bg-ink text-left shadow-[0_18px_38px_-18px_rgba(0,0,0,0.9)]"
                aria-label={`View ${d.name}`}
              >
                <SmartImage src={d.image} alt={d.name} accent={d.accent} className="absolute inset-0 h-full w-full" imgClassName="object-cover saturate-[0.9] contrast-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />
                <div className="absolute inset-x-0 bottom-0 p-2 text-champagne">
                  <p className="truncate text-[7.5px] uppercase tracking-[0.18em] text-brightgold/85">{restaurantById(d.restaurantId).name}</p>
                  <p className="editorial truncate text-[15px] leading-tight">{d.name}</p>
                </div>
                {d.isClip && <span className="absolute right-1.5 top-1.5 rounded-full bg-black/60 px-1.5 py-0.5 text-[8px] font-bold text-champagne">0:12</span>}
              </motion.button>
            ))}
            {fan.slice(0, 3).map((d, i) => (
              <p key={`label-${d.id}`} className="absolute bottom-6 truncate text-[10px] text-champagne/40" style={{ left: 10 + i * 82, width: 150, opacity: 1 - i * 0.22 }}>{d.name}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Counter + arrows */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-9">
        <span className="text-[11px] font-semibold tracking-[0.2em] text-champagne/60 lg:ml-[290px] lg:w-[230px] lg:text-center">{String((index % list.length) + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
        <div className="flex items-center gap-2">
          <button onClick={() => step(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-champagne/70 transition-colors hover:bg-white/10 hover:text-champagne" aria-label="Previous title"><ChevronLeft size={16} /></button>
          <button onClick={() => step(1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-champagne/70 transition-colors hover:bg-white/10 hover:text-champagne" aria-label="Next title"><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="relative z-10 mx-5 mt-5 mb-6 flex flex-col gap-4 rounded-[20px] border border-white/12 bg-white/[0.035] px-4 py-4 backdrop-blur-sm sm:mx-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="no-scrollbar flex items-center gap-4 overflow-x-auto sm:gap-6">
          {navItems.map(({ label, Icon, action }, i) => (
            <button key={label} onClick={() => bottomAction(action)} className="group flex shrink-0 flex-col items-center gap-1.5">
              <span className={`flex h-11 w-11 items-center justify-center rounded-[14px] transition-colors ${i === 0 ? 'bg-champagne text-ink' : 'text-champagne/65 group-hover:bg-white/10 group-hover:text-champagne'}`}>
                <Icon size={17} strokeWidth={1.6} />
              </span>
              <span className={`text-[9.5px] font-medium ${i === 0 ? 'text-champagne' : 'text-champagne/55'}`}>{label}</span>
            </button>
          ))}
        </div>
        <div className="shrink-0 rounded-[16px] border border-white/15 bg-black/20 px-4 py-3 sm:w-[330px]">
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-champagne/45">Keyword</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {keywords.map((k) => (
              <button
                key={k}
                onClick={() => { setQuery(k); notify(`Browsing "${k}"`); navigate('/menu') }}
                className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10.5px] text-champagne/75 transition-colors hover:border-brightgold/50 hover:text-champagne"
              >
                {k}
              </button>
            ))}
            <button onClick={() => quickAdd(active)} className="rounded-full bg-brightgold/20 px-2.5 py-1 text-[10.5px] font-semibold text-brightgold transition-colors hover:bg-brightgold hover:text-ink">+ Order</button>
          </div>
        </div>
      </div>
    </div>
  )
}
