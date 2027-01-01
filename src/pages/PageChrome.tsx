import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bookmark, ChevronLeft, ChevronRight, Heart, Mic, PanelLeft,
  Plus, RotateCw, Search, Share2, ZoomIn,
} from 'lucide-react'
import { dishById, restaurantById } from '../data/dishes'
import { useApp } from '../store/AppContext'
import { BrandMark } from '../components/Brand'
import SmartImage from '../components/SmartImage'
import { PAGES, pageIndex, pageMeta } from './pages'

const FEATURED_DISH = 'd01'

/** Shared glass "browser" chrome + museum hall, echoing the cover-flow reference. */
export default function PageChrome({ children }: { children: ReactNode }) {
  const { route, navigate, openModal, toggleSave, saved, notify, setQuery } = useApp()
  const [sitesOpen, setSitesOpen] = useState(false)
  const idx = pageIndex(route)
  const meta = pageMeta(route)
  const dish = dishById(FEATURED_DISH)!
  const restaurant = restaurantById(dish.restaurantId)
  const isSaved = saved.includes(dish.id)

  const go = (step: 1 | -1) => navigate(PAGES[(idx + step + PAGES.length) % PAGES.length].route)

  return (
    <div className="relative min-h-screen">
      <div className="museum-room pointer-events-none fixed inset-0 z-0" />
      <div className="museum-haze pointer-events-none fixed inset-0 z-0" />

      {/* Left floating vertical action rail */}
      <div className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-full border border-white/60 p-1.5 glass-bar backdrop-blur-xl lg:flex">
        <button onClick={() => navigate('/boards')} className="flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-white/70 hover:text-gold" title="Craving boards" aria-label="Craving boards">
          <Bookmark size={16} />
        </button>
        <button onClick={() => toggleSave(dish.id)} className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${isSaved ? 'bg-gold text-white' : 'text-ink/70 hover:bg-white/70 hover:text-gold'}`} title="Save featured dish" aria-label="Save featured dish">
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
        <button onClick={() => openModal(dish)} className="flex h-9 w-9 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-white/70 hover:text-gold" title="Quick view" aria-label="Quick view featured dish">
          <ZoomIn size={16} />
        </button>
      </div>

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 pb-20 pt-[190px] sm:px-6 sm:pt-[168px]">
        {/* Floating glass browser pill */}
        <div className="relative mx-auto max-w-[860px]">
          <div className="glass-bar flex h-[52px] items-center gap-1.5 rounded-full border border-white/70 px-2.5 backdrop-blur-xl sm:gap-2.5 sm:px-3">
            <button onClick={() => go(-1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white/70 hover:text-ink" aria-label="Previous page" title="Previous page">
              <ChevronLeft size={17} />
            </button>
            <button onClick={() => go(1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white/70 hover:text-ink" aria-label="Next page" title="Next page">
              <ChevronRight size={17} />
            </button>
            <button onClick={() => navigate('/menu')} className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white/70 hover:text-ink sm:flex" aria-label="Full menu" title="Full menu">
              <PanelLeft size={15} />
            </button>
            <button
              onClick={() => setSitesOpen(!sitesOpen)}
              className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full border border-white/70 bg-white/55 px-3 text-[12px] font-medium text-ink/80 transition-colors hover:bg-white/80"
              aria-expanded={sitesOpen}
            >
              <BrandMark size={14} />
              <span className="truncate">davinucci.com{route === '/' ? '' : route}</span>
              <span className="ml-auto hidden shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold sm:block">{meta.label}</span>
              <Search size={13} className="hidden shrink-0 text-muted sm:block" />
            </button>
            <button onClick={() => { setQuery(''); navigate('/', { hash: '#discover' }) }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white/70 hover:text-ink" aria-label="Search dishes" title="Search dishes">
              <Mic size={15} />
            </button>
            <button onClick={() => navigate('/menu')} className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white/70 hover:text-ink sm:flex" aria-label="Add to order" title="Add to order">
              <Plus size={16} />
            </button>
            <button
              onClick={() => { navigator.clipboard?.writeText(`https://davinucci.com${route}`).catch(() => {}); notify('Page link copied') }}
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white/70 hover:text-ink sm:flex"
              aria-label="Share page" title="Share page"
            >
              <Share2 size={15} />
            </button>
            <button onClick={() => { navigate(route); notify(`${meta.label} refreshed`) }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-white/70 hover:text-ink" aria-label="Refresh" title="Refresh">
              <RotateCw size={15} />
            </button>
          </div>

          {/* Address-bar page switcher */}
          <AnimatePresence>
            {sitesOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
                className="glass-bar absolute left-0 right-0 top-[calc(100%+8px)] z-40 rounded-2xl border border-white/70 p-2 backdrop-blur-xl"
              >
                {(['Main', 'Company', 'Legal'] as const).map((group) => (
                  <div key={group}>
                    <p className="px-3 pb-1 pt-2 text-[9.5px] font-bold uppercase tracking-[0.18em] text-muted">{group}</p>
                    <div className="grid grid-cols-2 gap-0.5 sm:grid-cols-3">
                      {PAGES.filter((p) => p.group === group).map((p) => (
                        <button
                          key={p.route}
                          onClick={() => { navigate(p.route); setSitesOpen(false) }}
                          className={`rounded-xl px-3 py-2 text-left text-[12px] transition-colors ${p.route === route ? 'bg-ink font-semibold text-champagne' : 'hover:bg-white/70'}`}
                        >
                          {p.label}
                          <span className="ml-1.5 text-[10px] opacity-60">{p.route}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Editorial page heading */}
        <motion.header
          key={route}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 text-center sm:mt-12"
        >
          <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-ink/70">{meta.eyebrow}</p>
          <h1 className="editorial mt-2 text-balance text-[44px] leading-none text-ink drop-shadow-sm sm:text-[62px]">{meta.title}</h1>
          <p className="mx-auto mt-3 max-w-[540px] text-[13px] leading-relaxed text-ink/75 sm:text-[14px]">{meta.intro}</p>
        </motion.header>

        {children}

        {/* Bottom glass info card + dots */}
        <div className="mt-14 flex flex-col items-center">
          <div className="glass-bar flex w-full max-w-[440px] items-center gap-3 rounded-full border border-white/70 px-2.5 py-2 backdrop-blur-xl">
            <SmartImage src={dish.image} alt={restaurant.name} accent={dish.accent} className="h-10 w-10 shrink-0 rounded-full border border-white/70" />
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-[12.5px] font-semibold text-ink">{restaurant.name}</p>
              <p className="truncate text-[10.5px] text-ink/65">{meta.label} · Davinucci Food Atelier</p>
            </div>
            <button onClick={() => go(-1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70 text-ink transition-colors hover:bg-white" aria-label="Previous page">
              <ChevronLeft size={15} />
            </button>
            <button onClick={() => { navigate(route); notify(`${meta.label} refreshed`) }} className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70 text-ink transition-colors hover:bg-white sm:flex" aria-label="Refresh" title="Refresh">
              <RotateCw size={14} />
            </button>
            <button onClick={() => go(1)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70 text-ink transition-colors hover:bg-white" aria-label="Next page">
              <ChevronRight size={15} />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            {PAGES.map((p, i) => (
              <button
                key={p.route}
                onClick={() => navigate(p.route)}
                aria-label={`Go to ${p.label}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-ink' : 'w-1.5 bg-ink/30 hover:bg-ink/60'}`}
              />
            ))}
          </div>
          <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-ink/55">Page {idx + 1} of {PAGES.length}</p>
        </div>
      </div>
    </div>
  )
}
