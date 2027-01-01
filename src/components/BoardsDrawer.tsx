import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bookmark, Plus, Trash2, X } from 'lucide-react'
import { boards, currency, dishes, restaurantById } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from './SmartImage'

export default function BoardsDrawer() {
  const {
    boardsOpen, setBoardsOpen, saved, toggleSave, quickAdd,
    setActiveBoard, setCategory, setQuery, openModal,
  } = useApp()

  useEffect(() => {
    if (!boardsOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setBoardsOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [boardsOpen, setBoardsOpen])

  const savedDishes = dishes.filter((d) => saved.includes(d.id))

  const openBoard = (id: string) => {
    setActiveBoard(id)
    setCategory('All')
    setQuery('')
    setBoardsOpen(false)
    setTimeout(() => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }

  return (
    <AnimatePresence>
      {boardsOpen && (
        <div className="fixed inset-0 z-[65]">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-ink/50 backdrop-blur-[3px]"
            onClick={() => setBoardsOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-line bg-canvas shadow-float sm:w-[440px]"
            aria-label="Craving boards"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-line bg-white px-5 py-4">
              <div>
                <h2 className="editorial text-[27px] leading-none">Craving boards</h2>
                <p className="mt-1 text-[11px] text-muted">{saved.length} saved dishes · your little food moodboard</p>
              </div>
              <button onClick={() => setBoardsOpen(false)} className="icon-btn h-9 w-9" aria-label="Close boards">
                <X size={17} />
              </button>
            </div>

            <div className="thin-scrollbar flex-1 overflow-y-auto px-5 py-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">Your collections</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {boards.map((board) => {
                  const count = savedDishes.filter((d) => d.boardIds.includes(board.id)).length
                  return (
                    <button
                      key={board.id}
                      onClick={() => openBoard(board.id)}
                      className="group overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-card"
                    >
                      <div className="relative h-[88px]" style={{ backgroundColor: board.tint }}>
                        <div className="absolute inset-0 flex gap-0.5">
                          {board.images.slice(0, 3).map((img) => (
                            <SmartImage key={img} src={img} alt="" accent={board.tint} className="h-full flex-1" imgClassName="group-hover:scale-110" />
                          ))}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                        <span className="absolute bottom-2 right-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold">
                          {count} saved
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="editorial text-[19px] leading-tight">{board.title}</p>
                        <p className="mt-1.5 flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wide text-gold">
                          View board <ArrowRight size={11} />
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">All saved dishes</p>
                <span className="text-[11px] text-muted">{savedDishes.length} items</span>
              </div>

              {savedDishes.length === 0 ? (
                <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
                  <Bookmark size={26} strokeWidth={1.3} className="text-muted" />
                  <p className="editorial mt-3 text-[23px]">Nothing saved yet</p>
                  <p className="mt-1 text-[11.5px] text-muted">Tap the bookmark on any dish to keep it here.</p>
                </div>
              ) : (
                <div className="mt-3 space-y-2.5">
                  <AnimatePresence initial={false}>
                    {savedDishes.map((dish) => (
                      <motion.div
                        key={dish.id}
                        layout
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 24 }}
                        className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5 shadow-sm"
                      >
                        <button onClick={() => { openModal(dish); setBoardsOpen(false) }} className="shrink-0">
                          <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="h-[62px] w-[62px] rounded-xl" />
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12.5px] font-semibold">{dish.name}</p>
                          <p className="truncate text-[11px] text-muted">{restaurantById(dish.restaurantId).name}</p>
                          <p className="mt-1 text-[12px] font-bold">{currency(dish.price)}</p>
                        </div>
                        <div className="flex shrink-0 flex-col gap-1.5">
                          <button onClick={() => quickAdd(dish)} className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-gold" aria-label={`Add ${dish.name} to cart`}>
                            <Plus size={15} />
                          </button>
                          <button onClick={() => toggleSave(dish.id)} className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted hover:text-gold" aria-label={`Remove ${dish.name}`}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
