import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bookmark, ChefHat, Clapperboard, Images, LayoutGrid, Mail, MonitorPlay, ShoppingBag, Utensils, X } from 'lucide-react'
import { dishById, dishes } from '../data/dishes'
import { useApp } from '../store/AppContext'
import { BrandMark, BrandWordmark } from './Brand'
import SmartImage from './SmartImage'

const featured = ['d01', 'd15', 'd05']

export default function MenuDrawer() {
  const {
    menuOpen, setMenuOpen,
    setCategory, setQuery, setActiveBoard, openModal, navigate,
  } = useApp()

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, setMenuOpen])

  const close = () => setMenuOpen(false)

  const pickCategory = (cat: string) => {
    setCategory(cat)
    setQuery('')
    setActiveBoard(null)
    navigate('/', { hash: '#discover' })
  }

  const links = [
    { n: '01', label: 'The Full Menu', hint: '22 signature dishes', Icon: LayoutGrid, action: () => navigate('/menu') },
    { n: '02', label: 'The Gallery', hint: 'A curated cover flow', Icon: Images, action: () => navigate('/gallery') },
    { n: '03', label: 'Trending', hint: 'Davinucci tv · poster shelf', Icon: Clapperboard, action: () => navigate('/trending') },
    { n: '04', label: 'Your Video', hint: 'Davinucci tv · feature view', Icon: MonitorPlay, action: () => navigate('/featured') },
    { n: '05', label: 'Craving boards', hint: 'Your saved collections', Icon: Bookmark, action: () => navigate('/boards') },
    { n: '06', label: 'The Kitchens', hint: 'Six partner kitchens', Icon: ChefHat, action: () => navigate('/kitchens') },
    { n: '07', label: 'Your Orders', hint: 'Live tracking', Icon: ShoppingBag, action: () => navigate('/orders') },
    { n: '08', label: 'The Atelier', hint: 'Our story', Icon: Utensils, action: () => navigate('/atelier') },
    { n: '09', label: 'Say hello', hint: 'hello@davinucci.com', Icon: Mail, action: () => navigate('/contact') },
  ]

  return (
    <AnimatePresence>
      {menuOpen && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-ink/65 backdrop-blur-[3px]"
            onClick={close}
          />
          <motion.div
            initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            className="absolute inset-y-0 left-0 flex w-full overflow-hidden shadow-float sm:w-[min(1020px,94vw)]"
            aria-label="Davinucci menu"
          >
            {/* LEFT — speckled cream editorial pane, after the reference layout */}
            <div className="speckled-paper relative flex w-full flex-col overflow-y-auto bg-[#F7F0E2] px-7 py-8 sm:w-[46%] sm:px-10 sm:py-10 lg:px-14 lg:py-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.45 }}
                className="flex items-center gap-3"
              >
                <BrandMark size={44} />
                <BrandWordmark className="!text-[22px]" />
              </motion.div>

              <div className="mt-7 h-px w-[150px] shrink-0 bg-ink/70" />

              <motion.h2
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.5 }}
                className="mt-9 text-[30px] font-bold uppercase leading-[1.08] tracking-[-0.02em] text-ink sm:mt-12 sm:text-[36px] lg:text-[40px]"
              >
                Premium<br />quality you<br />can <span className="text-gold">taste.</span>
              </motion.h2>
              <p className="mt-4 max-w-[280px] text-[12.5px] leading-relaxed text-muted">
                A considered edit of the city's best kitchens, delivered with the care of a fine atelier.
              </p>

              {/* Menu links */}
              <nav className="mt-9 sm:mt-11">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted">Explore</p>
                <ul className="mt-3">
                  {links.map(({ n, label, hint, Icon, action }, i) => (
                    <motion.li
                      key={label}
                      initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.22 + i * 0.05, duration: 0.4 }}
                      className="border-b border-ink/10"
                    >
                      <button onClick={action} className="group flex w-full items-center gap-3 py-3 text-left">
                        <span className="w-6 text-[10px] font-bold tabular-nums text-gold">{n}</span>
                        <span className="flex-1">
                          <span className="block text-[13.5px] font-semibold text-ink transition-colors group-hover:text-gold">{label}</span>
                          <span className="block text-[11px] text-muted">{hint}</span>
                        </span>
                        <Icon size={15} className="text-gold opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Category shortcuts */}
              <div className="mt-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted">From the menu</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['Burgers', 'Sushi', 'Healthy', 'Desserts', 'Street Food'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => pickCategory(cat)}
                      className="rounded-full border border-gold/40 bg-white/60 px-3 py-1.5 text-[11.5px] font-medium text-ink transition-all hover:border-ink hover:bg-ink hover:text-champagne"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-9">
                <div className="h-px w-[150px] shrink-0 bg-ink/70" />
                <p className="mt-4 text-[12px] font-medium lowercase tracking-wide text-ink">davinucci.com</p>
                <p className="mt-1 text-[10.5px] text-muted">Kampala · delivering daily, 11am – 11pm</p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-gold">
                  <button onClick={() => navigate('/privacy')}>Privacy</button>
                  <button onClick={() => navigate('/terms')}>Terms</button>
                  <button onClick={() => navigate('/accessibility')}>Accessibility</button>
                </div>
              </div>
            </div>

            {/* RIGHT — three diagonal food panels with cream separator strokes */}
            <div className="relative hidden flex-1 bg-[#2A1C10] sm:block">
              <div className="absolute inset-0 bg-[#F7F0E2]" />
              {featured.map((id, i) => {
                const dish = dishById(id) ?? dishes[0]
                return (
                  <button
                    key={id}
                    onClick={() => { close(); openModal(dish) }}
                    className={`menu-band-${i + 1} group absolute inset-x-0 overflow-hidden text-left`}
                    aria-label={`View ${dish.name}`}
                  >
                    <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="absolute inset-0 h-full w-full" imgClassName="group-hover:scale-[1.06]" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/10 to-transparent opacity-80" />
                    <span className={`menu-caption-${i + 1} absolute z-10 max-w-[210px] text-champagne drop-shadow`}>
                      <span className="block text-[9.5px] font-bold uppercase tracking-[0.22em] text-brightgold">0{i + 1} · The edit</span>
                      <span className="editorial mt-1 block text-[25px] leading-none lg:text-[30px]">{dish.name}</span>
                      <span className="mt-2 flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] opacity-90">
                        View dish <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </span>
                  </button>
                )
              })}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
            </div>

            <button
              onClick={close}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-ink/70 text-champagne backdrop-blur-md transition-colors hover:bg-ink"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
