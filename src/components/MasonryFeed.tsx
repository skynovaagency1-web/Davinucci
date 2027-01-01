import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpDown, Bookmark, LayoutGrid, SearchX, X } from 'lucide-react'
import { boards, dishes, restaurantById } from '../data/dishes'
import { useApp } from '../store/AppContext'
import DishCard from './DishCard'

type Sort = 'Popular' | 'Price: low to high' | 'Fastest first'

export default function MasonryFeed() {
  const { query, category, activeBoard, setCategory, setQuery, setActiveBoard, saved } = useApp()
  const [sort, setSort] = useState<Sort>('Popular')
  const [sortOpen, setSortOpen] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const board = boards.find((b) => b.id === activeBoard)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = dishes.filter((d) => {
      const restaurant = restaurantById(d.restaurantId)
      const haystack = `${d.name} ${d.category} ${d.tags.join(' ')} ${d.description} ${restaurant.name} ${restaurant.cuisine}`.toLowerCase()
      if (q && !haystack.includes(q)) return false
      if (category === 'Under 25 mins') {
        if (d.minutes >= 25) return false
      } else if (category !== 'All' && d.category !== category && !d.tags.includes(category)) {
        return false
      }
      if (activeBoard && !d.boardIds.includes(activeBoard)) return false
      if (savedOnly && !saved.includes(d.id)) return false
      return true
    })
    if (sort === 'Price: low to high') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'Fastest first') list = [...list].sort((a, b) => a.minutes - b.minutes)
    if (sort === 'Popular') list = [...list].sort((a, b) => b.rating - a.rating || Number(b.chefsPick ?? false) - Number(a.chefsPick ?? false))
    return list
  }, [query, category, activeBoard, savedOnly, saved, sort])

  const clearFilters = () => {
    setQuery('')
    setCategory('All')
    setActiveBoard(null)
    setSavedOnly(false)
  }

  const hasFilters = Boolean(query || category !== 'All' || activeBoard || savedOnly)

  return (
    <section id="discover" className="relative mx-auto max-w-[1480px] scroll-mt-[210px] px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
      {/* Section header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-muted">
            <LayoutGrid size={13} className="text-gold" /> The discovery feed
          </div>
          <h2 className="editorial mt-1.5 text-[34px] leading-none sm:text-[42px]">
            {board ? board.title : query ? `Results for “${query}”` : 'Something worth craving'}
          </h2>
          <p className="mt-2 text-[12.5px] text-muted">
            {visible.length} {visible.length === 1 ? 'dish' : 'dishes'} from 6 independent kitchens
            {board ? ` · ${board.subtitle}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSavedOnly(!savedOnly)}
            className={`pill h-9 px-3.5 text-[12px] ${savedOnly ? 'border-ink bg-ink text-white' : 'hover:border-ink/30'}`}
          >
            <Bookmark size={13} fill={savedOnly ? 'currentColor' : 'none'} /> Saved only
          </button>
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="pill h-9 gap-1.5 px-3.5 text-[12px] hover:border-ink/30"
            >
              <ArrowUpDown size={13} /> {sort}
            </button>
            <AnimatePresence>
              {sortOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  className="absolute right-0 top-[calc(100%+8px)] z-30 w-[190px] rounded-xl border border-line bg-white p-1.5 shadow-float"
                >
                  {(['Popular', 'Price: low to high', 'Fastest first'] as Sort[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => { setSort(s); setSortOpen(false) }}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-[12px] transition-colors ${sort === s ? 'bg-ink font-semibold text-white' : 'hover:bg-canvas'}`}
                    >
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="pill h-9 gap-1.5 border-gold/30 bg-gold/5 px-3.5 text-[12px] text-gold">
              <X size={13} /> Clear all
            </button>
          )}
        </div>
      </div>

      <div className="gold-metal mt-6 h-px opacity-70" />

      {/* Masonry */}
      {visible.length > 0 ? (
        <div className="masonry mt-6 columns-2 md:columns-3 lg:columns-4 2xl:columns-5">
          <AnimatePresence>
            {visible.map((dish, i) => (
              <DishCard key={dish.id} dish={dish} index={i} />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 flex flex-col items-center rounded-[22px] border border-dashed border-line bg-white px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-canvas text-muted">
            <SearchX size={24} strokeWidth={1.5} />
          </div>
          <h3 className="editorial mt-4 text-[28px]">Nothing on this board yet</h3>
          <p className="mt-2 max-w-sm text-[13px] text-muted">
            Try a different craving, another category, or clear your filters to see everything nearby.
          </p>
          <button onClick={clearFilters} className="btn-gold mt-5 h-10 px-5">
            Show all dishes
          </button>
        </motion.div>
      )}
    </section>
  )
}
