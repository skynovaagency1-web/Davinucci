import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bookmark,
  Menu,
  ChevronDown,
  Clock3,
  Compass,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import { categories } from '../data/dishes'
import { useApp } from '../store/AppContext'
import { BrandMark, BrandWordmark } from './Brand'
import { PagesDropdown } from './ExplorePages'

const addressOptions = [
  { label: 'Current Location · Kololo', detail: 'Kampala, Central Region', icon: 'pin' },
  { label: 'Home · 14 Acacia Avenue', detail: 'Kololo, Kampala', icon: 'home' },
  { label: 'Work · Skyline Plaza', detail: 'Nakasero, Kampala', icon: 'work' },
]

const timeOptions = ['Deliver now', 'In 30 minutes', 'Tonight, 7:30 PM', 'Schedule for later']

export default function TopNav() {
  const {
    query, setQuery, category, setCategory, saved, cartCount,
    setCartOpen, setBoardsOpen, addressOpen, setAddressOpen,
    address, deliveryTime, setActiveBoard, setMenuOpen, route, navigate,
  } = useApp()
  const [pagesOpen, setPagesOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-3 z-40 mx-auto w-[calc(100%-1.25rem)] max-w-[1480px] sm:top-4 sm:w-[calc(100%-2rem)]">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className="glass relative z-40 rounded-[20px] border border-white/80 px-3 py-2.5 shadow-float sm:px-4 sm:py-3"
      >
        {/* Primary row */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setMenuOpen(true)}
            className="icon-btn h-9 w-9 shrink-0 border-gold/40 bg-champagne/60 sm:h-10 sm:w-10"
            aria-label="Open menu"
            title="Menu"
          >
            <Menu size={17} strokeWidth={1.9} />
          </button>
          <button
            onClick={() => { setActiveBoardSafe(); navigate('/') }}
            className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80"
            aria-label="Davinucci home"
          >
            <BrandMark size={34} />
            <BrandWordmark compact />
          </button>

          <div className="relative hidden lg:block">
            <button
              onClick={() => setAddressOpen(!addressOpen)}
              className="pill h-10 max-w-[230px] gap-2 px-3.5 text-[12.5px] hover:border-ink/25 hover:shadow-pill"
              aria-expanded={addressOpen}
            >
              <MapPin size={15} className="shrink-0 text-gold" />
              <span className="truncate">{deliveryTime} · {address.split('·')[0].trim()}</span>
              <ChevronDown size={14} className={`shrink-0 text-muted transition-transform ${addressOpen ? 'rotate-180' : ''}`} />
            </button>
            <AddressPopover />
          </div>

          {/* Search */}
          <div className="order-3 mt-0 hidden h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 shadow-sm transition-all focus-within:border-gold/50 focus-within:shadow-pill sm:order-none sm:flex lg:max-w-[420px]">
            <Sparkles size={16} className="shrink-0 text-gold" />
            <input
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search a craving, dish, or place…"
              className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-ink outline-none placeholder:font-normal placeholder:text-muted/80"
              aria-label="Search dishes and restaurants"
            />
            {query ? (
              <button onClick={() => setQuery('')} className="rounded-full p-1 text-muted hover:bg-canvas hover:text-ink" aria-label="Clear search">
                <X size={14} />
              </button>
            ) : (
              <span className="hidden items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold tracking-wide text-muted xl:flex">
                AI CRAVING
              </span>
            )}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:ml-0">
            <button
              onClick={() => setBoardsOpen(true)}
              className="icon-btn relative"
              aria-label="Open craving boards"
              title="Craving boards"
            >
              <Bookmark size={17} strokeWidth={1.8} />
              {saved.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-white">
                  {saved.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="btn-gold h-10 gap-2 px-3.5 text-[12.5px] sm:px-4"
              aria-label="Open cart"
            >
              <ShoppingBag size={16} strokeWidth={1.9} />
              <span className="hidden sm:inline">Cart</span>
              <span className={`flex h-[19px] min-w-[19px] items-center justify-center rounded-full px-1 text-[10px] font-bold ${cartCount ? 'bg-ink text-champagne' : 'bg-ink/15 text-ink/70'}`}>
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile search + address row */}
        <div className="mt-2 flex items-center gap-2 sm:hidden">
          <div className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-white/90 px-3">
            <Search size={14} className="shrink-0 text-gold" />
            <input
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search a craving…"
              className="min-w-0 flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-muted/80"
              aria-label="Search dishes and restaurants"
            />
          </div>
          <button
            onClick={() => setAddressOpen(!addressOpen)}
            className="flex h-9 max-w-[140px] items-center gap-1.5 rounded-full border border-line bg-white px-3 text-[11.5px] font-medium"
          >
            <MapPin size={13} className="shrink-0 text-gold" />
            <span className="truncate">Now · {address.split('·')[0].trim()}</span>
          </button>
        </div>

        {/* Category row */}
        <div className="no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto border-t border-line/70 pt-2.5 sm:mt-3 sm:pt-3">
          <button
            onClick={() => { setPagesOpen(!pagesOpen); setAddressOpen(false) }}
            aria-expanded={pagesOpen}
            aria-label="Explore all pages"
            className={`pill h-8 shrink-0 gap-1.5 px-3.5 text-[12px] sm:h-[34px] sm:text-[12.5px] ${
              pagesOpen ? 'border-ink bg-ink text-white shadow-pill' : 'border-gold/50 bg-champagne/80 text-ink hover:bg-champagne'
            }`}
          >
            <Compass size={13} /> All pages
          </button>
          {categories.map((cat) => {
            const active = category === cat
            return (
              <button
                key={cat}
                onClick={() => { setCategory(cat); if (route !== '/') navigate('/', { hash: '#discover' }) }}
                className={`pill h-8 shrink-0 px-3.5 text-[12px] sm:h-[34px] sm:text-[12.5px] ${
                  active
                    ? 'border-ink bg-ink text-white shadow-pill'
                    : 'border-line bg-white/70 text-ink/70 hover:border-ink/30 hover:bg-white hover:text-ink'
                }`}
              >
                {cat === 'Under 25 mins' && <Clock3 size={13} />}
                {cat}
              </button>
            )
          })}
        </div>
      </motion.div>

      <PagesDropdown open={pagesOpen} onClose={() => setPagesOpen(false)} />

      {/* Mobile address popover */}
      <AnimatePresence>
        {addressOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="glass absolute right-0 top-[calc(100%+8px)] z-50 w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-white/80 p-4 shadow-float sm:hidden"
          >
            <AddressContent />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click-away for address popover */}
      {addressOpen && <button className="fixed inset-0 z-30 cursor-default" aria-label="Close address selector" onClick={() => setAddressOpen(false)} />}
    </header>
  )

  function onSearch(v: string) {
    setQuery(v)
    if (route !== '/') navigate('/', { hash: '#discover' })
  }

  function setActiveBoardSafe() {
    setCategory('All')
    setQuery('')
    setActiveBoard(null)
  }
}

function AddressPopover() {
  const { addressOpen } = useApp()
  return (
    <AnimatePresence>
      {addressOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className="glass absolute left-0 top-[calc(100%+10px)] z-50 hidden w-[330px] rounded-2xl border border-white/80 p-4 shadow-float lg:block"
        >
          <AddressContent />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function AddressContent() {
  const { address, setAddress, deliveryTime, setDeliveryTime, setAddressOpen } = useApp()
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Delivery address</p>
      <div className="mt-2.5 space-y-1">
        {addressOptions.map((opt) => (
          <button
            key={opt.label}
            onClick={() => { setAddress(opt.label); setAddressOpen(false) }}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${address === opt.label ? 'bg-ink text-white' : 'hover:bg-canvas'}`}
          >
            <MapPin size={16} className={address === opt.label ? 'text-gold' : 'text-gold'} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-semibold">{opt.label}</span>
              <span className={`block text-[11px] ${address === opt.label ? 'text-white/60' : 'text-muted'}`}>{opt.detail}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="my-3 h-px bg-line" />
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">When</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {timeOptions.map((t) => (
          <button
            key={t}
            onClick={() => { setDeliveryTime(t); setAddressOpen(false) }}
            className={`rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors ${deliveryTime === t ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink/30'}`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}
