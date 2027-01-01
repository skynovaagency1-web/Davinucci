import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music2, Play, Search, ShoppingBag, Tv, X } from 'lucide-react'
import { useApp } from '../store/AppContext'

const links = [
  { label: 'Home', route: '/' },
  { label: 'Series', route: '/boards' },
  { label: 'Movies', route: '/gallery' },
  { label: 'Free', route: '/menu' },
  { label: 'My TV', route: '/featured' },
] as const

export default function CinemaNav({ query, setQuery }: { query: string; setQuery: (v: string) => void }) {
  const { route, navigate, setMenuOpen, setCartOpen, cartCount } = useApp()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="relative z-40 mx-auto mt-4 w-[calc(100%-1.5rem)] max-w-[1480px] sm:mt-5 sm:w-[calc(100%-3rem)]">
      <div className="cinema-nav flex h-[62px] items-center gap-3 rounded-[18px] border border-white/10 px-3 shadow-[0_18px_50px_-22px_rgba(0,0,0,0.9)] sm:gap-4 sm:px-5">
        <button onClick={() => setMenuOpen(true)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-champagne text-ink transition-transform hover:scale-105" aria-label="Open menu">
          <Play size={14} fill="currentColor" className="ml-0.5" />
        </button>
        <button onClick={() => navigate('/trending')} className="shrink-0 text-left leading-none">
          <span className="editorial block text-[22px] text-champagne sm:text-[25px]">Davinucci <span className="text-[16px] align-top text-champagne/60">tv</span></span>
          <span className="mt-0.5 hidden text-[8px] font-bold uppercase tracking-[0.36em] text-brightgold/70 sm:block">Food atelier</span>
        </button>

        <div className="ml-1 hidden shrink-0 items-center gap-0.5 rounded-full border border-white/15 bg-white/5 p-1 sm:flex">
          <button onClick={() => navigate('/featured')} className={`flex h-7 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium transition-colors ${route === '/featured' ? 'bg-champagne text-ink' : 'text-champagne/70 hover:text-champagne'}`}>
            <Music2 size={12} /> Music
          </button>
          <button onClick={() => navigate('/trending')} className={`flex h-7 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-medium transition-colors ${route === '/trending' ? 'bg-champagne text-ink' : 'text-champagne/70 hover:text-champagne'}`}>
            <Tv size={12} /> TV
          </button>
        </div>

        <nav className="ml-2 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <button key={l.label} onClick={() => navigate(l.route)} className="rounded-full px-3 py-2 text-[12px] font-medium text-champagne/75 transition-colors hover:bg-white/10 hover:text-champagne">{l.label}</button>
          ))}
          <button onClick={() => navigate('/atelier')} className="ml-1 rounded-full border border-white/30 px-3.5 py-1.5 text-[12px] font-semibold text-champagne transition-colors hover:bg-white/10">Creator Studio</button>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <AnimatePresence>
            {searchOpen && (
              <motion.input
                initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 190 }} exit={{ opacity: 0, width: 0 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, genre, director…"
                autoFocus
                className="h-9 rounded-full border border-white/15 bg-white/5 px-3 text-[11.5px] text-champagne outline-none placeholder:text-champagne/40"
                aria-label="Search the collection"
              />
            )}
          </AnimatePresence>
          <button onClick={() => setSearchOpen(!searchOpen)} className="flex h-9 w-9 items-center justify-center rounded-full text-champagne/80 transition-colors hover:bg-white/10 hover:text-champagne" aria-label="Toggle search">
            {searchOpen ? <X size={17} /> : <Search size={17} />}
          </button>
          <button onClick={() => setCartOpen(true)} className="relative flex h-9 w-9 items-center justify-center rounded-full text-champagne/80 transition-colors hover:bg-white/10 hover:text-champagne" aria-label="Open cart">
            <ShoppingBag size={16} />
            {cartCount > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-white">{cartCount}</span>}
          </button>
          <button onClick={() => navigate('/menu')} className="hidden h-9 items-center rounded-full bg-champagne px-4 text-[12px] font-semibold text-ink transition-colors hover:bg-brightgold sm:flex">Go ad-free</button>
        </div>
      </div>
    </header>
  )
}
