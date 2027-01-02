import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Check, Instagram, MapPin, Sparkles } from 'lucide-react'
import { boards, restaurants } from './data/dishes'
import { useApp } from './store/AppContext'
import TopNav from './components/TopNav'
import HeroBoards from './components/HeroBoards'
import MasonryFeed from './components/MasonryFeed'
import PagesDirectory from './components/ExplorePages'
import DishModal from './components/DishModal'
import CartDrawer from './components/CartDrawer'
import BoardsDrawer from './components/BoardsDrawer'
import MenuDrawer from './components/MenuDrawer'
import { BrandMark, BrandWordmark } from './components/Brand'
import PageRouter from './pages/PageRouter'
import { PAGES } from './pages/pages'
import CinemaRouter from './cinema/CinemaRouter'

export default function App() {
  const { modalDish, cartOpen, boardsOpen, menuOpen, toast, route } = useApp()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const locked = Boolean(modalDish || cartOpen || boardsOpen || menuOpen)
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalDish, cartOpen, boardsOpen, menuOpen])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cinema = route === '/trending' || route === '/featured'

  return (
    <div className="paper-grain relative min-h-screen bg-canvas">
      <div className="relative z-10">
        {cinema ? (
          <main><CinemaRouter /></main>
        ) : (
          <>
            <TopNav />
            <main>
              {route === '/' ? <><HeroBoards /><MasonryFeed /><PagesDirectory /></> : <PageRouter />}
            </main>
            <Footer />
          </>
        )}
      </div>

      <DishModal />
      <BoardsDrawer />
      <MenuDrawer />
      <CartDrawer />

      {/* Floating back-to-top pill */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="glass fixed bottom-5 right-4 z-30 flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-white/80 text-[12px] font-semibold shadow-float sm:bottom-7 sm:right-7 sm:w-auto sm:px-4"
          >
            <ArrowUp size={15} /> <span className="hidden sm:inline">Back to top</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            className="glass-dark fixed bottom-5 left-1/2 z-[90] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/15 px-4 py-2.5 text-[12.5px] font-medium text-white shadow-float"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage text-white">
              <Check size={12} strokeWidth={3} />
            </span>
            <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Footer() {
  const { navigate, setActiveBoard, notify, route } = useApp()
  return (
    <footer className="relative overflow-hidden bg-[#080706] text-champagne">
      <div className="footer-fabric pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 pt-14 sm:px-6 sm:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <button onClick={() => navigate('/')} className="flex items-center gap-3">
              <BrandMark size={36} tone="light" />
              <BrandWordmark tone="light" />
            </button>
            <p className="editorial mt-5 max-w-[280px] text-[25px] italic leading-[1.15] text-champagne/90">
              Eat what you feel, not what you're told.
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-[12px] text-champagne/60">
              <MapPin size={13} className="text-brightgold" /> Made for hungry people in Kampala
            </p>
          </div>

          <FooterCol
            title="Discover"
            items={boards.slice(0, 4).map((b) => b.title)}
            onSelect={(label) => {
              const board = boards.find((b) => b.title === label)
              if (board) setActiveBoard(board.id)
              navigate('/', { hash: '#discover' })
            }}
          />
          <FooterCol title="Kitchens" items={restaurants.slice(0, 4).map((r) => r.name)} onSelect={() => navigate('/kitchens')} />
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-brightgold/80">Say hello</p>
            <p className="mt-4 text-[12.5px] leading-relaxed text-champagne/70">
              Partner with us, or just tell us what you're craving today.
            </p>
            <a href="mailto:hello@davinucci.com" className="btn-gold mt-4 h-9 gap-2 px-4 text-[12px]">
              <Sparkles size={13} /> hello@davinucci.com
            </a>
            <div className="mt-4 flex gap-2">
              <button onClick={() => notify('Find us at @davinucci on Instagram')} className="icon-btn h-9 w-9 border-brightgold/30 bg-white/10 text-champagne hover:bg-white/20" aria-label="Instagram"><Instagram size={15} /></button>
              <button onClick={() => notify('Find us at @davinucci on X')} className="icon-btn h-9 w-9 border-brightgold/30 bg-white/10 text-champagne hover:bg-white/20" aria-label="X"><span className="text-[13px] font-bold">𝕏</span></button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-brightgold/20 pt-5 text-[11px] text-champagne/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Davinucci. A concept experience built for the love of good food.</p>
          <p className="flex flex-wrap items-center gap-4">
            <button onClick={() => navigate('/privacy')} className="hover:text-brightgold">Privacy</button>
            <button onClick={() => navigate('/terms')} className="hover:text-brightgold">Terms</button>
            <button onClick={() => navigate('/accessibility')} className="hover:text-brightgold">Accessibility</button>
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1480px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 pb-2 pt-8 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brightgold/70 sm:px-6">
        {PAGES.filter((p) => p.route !== '/').map((p) => (
          <button key={p.route} onClick={() => navigate(p.route)} className={`transition-colors hover:text-champagne ${route === p.route ? 'text-champagne' : ''}`}>{p.label}</button>
        ))}
      </div>

      {/* Giant extruded ivory-gold letters on black satin, with the site name */}
      <div className="relative z-0 mt-6 select-none overflow-hidden px-2 text-center sm:mt-9">
        <div className="relative inline-block">
          <span aria-hidden="true" className="letters-3d letters-3d-shadow absolute left-[0.06em] top-[0.075em]">DAVINUCCI</span>
          <span className="letters-3d relative">DAVINUCCI</span>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#080706] via-[#080706]/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto hidden max-w-[1480px] items-center justify-between gap-3 px-4 pb-6 text-[10px] uppercase tracking-[0.2em] text-brightgold/60 sm:flex sm:px-6">
        <span>Davinucci · Food Atelier</span>
        <span>Premium quality you can taste</span>
      </div>
    </footer>
  )
}

function FooterCol({ title, items, onSelect }: { title: string; items: string[]; onSelect?: (item: string) => void }) {
  return (
    <div>
      <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-brightgold/80">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item}>
            <button onClick={() => onSelect?.(item)} className="text-[12.5px] text-champagne/85 transition-colors hover:text-brightgold">{item}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
