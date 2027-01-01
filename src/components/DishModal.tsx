import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, Check, Clock3, Minus, Plus, Star, Truck, X } from 'lucide-react'
import {
  currency, getOptionGroups, moreFromRestaurant, restaurantById,
  type Dish, type OptionGroup,
} from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from './SmartImage'

type Selections = Record<string, string[]>

export default function DishModal() {
  const { modalDish, closeModal } = useApp()

  useEffect(() => {
    if (!modalDish) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalDish, closeModal])

  return (
    <AnimatePresence>
      {modalDish && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={closeModal} />
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="relative flex max-h-[94vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-float lg:h-[min(86vh,780px)] lg:flex-row"
          >
            <ModalBody key={modalDish.id} dish={modalDish} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ModalBody({ dish }: { dish: Dish }) {
  const { addToCart, openModal, closeModal, setCartOpen, saved, toggleSave } = useApp()
  const [current, setCurrent] = useState<Dish>(dish)
  const [selections, setSelections] = useState<Selections>(() => ({
    spice: ['mild'], toppings: [], drink: ['none'],
  }))
  const [quantity, setQuantity] = useState(1)
  const [instructions, setInstructions] = useState('')
  const restaurant = restaurantById(current.restaurantId)
  const groups = useMemo(() => getOptionGroups(current), [current])
  const isSaved = saved.includes(current.id)

  const chosenLabels: string[] = []
  let extrasTotal = 0
  for (const group of groups) {
    for (const opt of group.options) {
      if (selections[group.id]?.includes(opt.id)) {
        extrasTotal += opt.price
        if (opt.price > 0 || group.id === 'spice') chosenLabels.push(`${group.title}: ${opt.label}`)
      }
    }
  }
  const unitPrice = Math.round((current.price + extrasTotal) * 100) / 100
  const orderTotal = unitPrice * quantity

  const toggleOption = (group: OptionGroup, optionId: string) => {
    setSelections((prev) => {
      const existing = prev[group.id] ?? []
      if (group.type === 'single') return { ...prev, [group.id]: [optionId] }
      return { ...prev, [group.id]: existing.includes(optionId) ? existing.filter((x) => x !== optionId) : [...existing, optionId] }
    })
  }

  const switchDish = (next: Dish) => {
    setCurrent(next)
    setSelections({ spice: ['mild'], toppings: [], drink: ['none'] })
    setQuantity(1)
    setInstructions('')
    openModal(next)
  }

  const submit = () => {
    addToCart(current, unitPrice, quantity, chosenLabels, instructions)
    closeModal()
    setCartOpen(true)
  }

  return (
    <>
      {/* LEFT: photography + more from restaurant */}
      <div className="relative flex min-h-0 shrink-0 flex-col overflow-hidden bg-canvas lg:w-[52%]">
        <div className="relative h-[210px] shrink-0 overflow-hidden sm:h-[280px] lg:h-[58%]">
          <SmartImage src={current.image} alt={current.name} accent={current.accent} eager className="h-full w-full" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          <div className="absolute left-4 top-4 flex gap-2">
            <span className="glass flex items-center gap-1.5 rounded-full border border-white/60 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-pill">
              <Clock3 size={12} /> {current.minutes}–{current.minutes + 8} min
            </span>
            {current.freeDelivery && (
              <span className="flex items-center gap-1.5 rounded-full bg-sage px-3 py-1.5 text-[11px] font-semibold text-ink shadow-pill">
                <Truck size={12} /> Free delivery
              </span>
            )}
          </div>
          <button
            onClick={() => toggleSave(current.id)}
            className={`absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border shadow-pill backdrop-blur-xl transition-all ${isSaved ? 'border-gold bg-gold text-white' : 'border-white/60 bg-white/80 text-ink hover:bg-white'}`}
            aria-label="Save to board"
          >
            <Bookmark size={15} strokeWidth={2} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={closeModalSafe}
            className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/85 text-ink shadow-pill backdrop-blur-xl lg:hidden"
            aria-label="Close"
          >
            <X size={17} />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-muted">More from {restaurant.name}</p>
            <span className="text-[11px] text-muted">{restaurant.neighborhood}</span>
          </div>
          <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto lg:grid lg:grid-cols-3 lg:gap-2.5">
            {moreFromRestaurant(current).map((d) => (
              <button key={d.id} onClick={() => switchDish(d)} className="group/mini w-[130px] shrink-0 text-left lg:w-auto">
                <SmartImage src={d.image} alt={d.name} accent={d.accent} className="h-[90px] w-full rounded-xl border border-line" imgClassName="group-hover/mini:scale-110" />
                <p className="mt-1.5 truncate text-[11.5px] font-semibold">{d.name}</p>
                <p className="text-[11px] text-muted">{currency(d.price)}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: details + customization */}
      <div className="flex min-h-0 flex-1 flex-col lg:w-[48%]">
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl text-[15px] font-bold text-white" style={{ backgroundColor: restaurant.accent }}>
              {restaurant.name.charAt(0)}
            </span>
            <div>
              <p className="text-[12.5px] font-semibold">{restaurant.name}</p>
              <p className="flex items-center gap-1.5 text-[11px] text-muted">
                <Star size={10} className="fill-brightgold text-brightgold" /> {restaurant.rating} · {restaurant.cuisine}
              </p>
            </div>
          </div>
          <button onClick={closeModalSafe} className="icon-btn hidden h-9 w-9 lg:inline-flex" aria-label="Close">
            <X size={17} />
          </button>
        </div>

        <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <h2 className="editorial text-[34px] leading-[1.02] sm:text-[40px]">{current.name}</h2>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {current.tags.map((t) => (
              <span key={t} className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[10.5px] font-medium text-muted">{t}</span>
            ))}
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-muted">{current.description}</p>

          <div className="my-5 h-px bg-line" />

          {groups.map((group) => (
            <div key={group.id} className="mb-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[13.5px] font-bold">{group.title}</h3>
                <span className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted">
                  {group.required ? 'Required' : 'Optional'}
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] text-muted">{group.subtitle}</p>
              <div className="mt-3 space-y-1.5">
                {group.options.map((opt) => {
                  const checked = selections[group.id]?.includes(opt.id) ?? false
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleOption(group, opt.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                        checked ? 'border-ink bg-canvas/70' : 'border-line hover:border-ink/25 hover:bg-canvas/50'
                      }`}
                    >
                      <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center border-2 transition-all ${group.type === 'single' ? 'rounded-full' : 'rounded-[5px]'} ${checked ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}>
                        {checked && (group.type === 'single' ? <span className="h-[6px] w-[6px] rounded-full bg-white" /> : <Check size={11} strokeWidth={3} />)}
                      </span>
                      <span className="flex-1 text-[12.5px] font-medium">{opt.label}</span>
                      <span className="text-[11.5px] font-semibold text-muted">{opt.price ? `+${currency(opt.price)}` : 'Included'}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}

          <div className="mb-4">
            <label htmlFor="instructions" className="text-[13.5px] font-bold">Special instructions</label>
            <p className="mt-0.5 text-[11.5px] text-muted">We'll pass your note straight to the kitchen.</p>
            <textarea
              id="instructions"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value.slice(0, 180))}
              rows={3}
              placeholder="e.g. Extra napkins, sauce on the side, ring the bell…"
              className="mt-3 w-full resize-none rounded-xl border border-line bg-canvas/50 px-3.5 py-3 text-[12.5px] outline-none transition-all placeholder:text-muted/70 focus:border-ink/40 focus:bg-white"
            />
            <p className="mt-1 text-right text-[10.5px] text-muted">{instructions.length}/180</p>
          </div>
        </div>

        {/* Sticky CTA */}
        <div className="flex shrink-0 items-center gap-3 border-t border-line bg-white px-5 py-4 shadow-[0_-8px_24px_-18px_rgba(56,41,27,0.28)] sm:px-6">
          <div className="flex h-11 shrink-0 items-center gap-1 rounded-full border border-line bg-white px-1.5">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-canvas" aria-label="Decrease quantity">
              <Minus size={14} />
            </button>
            <span className="w-5 text-center text-[13px] font-bold tabular-nums">{quantity}</span>
            <button onClick={() => setQuantity(Math.min(20, quantity + 1))} className="flex h-8 w-8 items-center justify-center rounded-full text-ink hover:bg-canvas" aria-label="Increase quantity">
              <Plus size={14} />
            </button>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={submit}
            className="btn-gold h-11 min-w-0 flex-1 px-4"
          >
            <span className="truncate">Add to Order</span>
            <span className="text-white/50">—</span>
            <span className="tabular-nums">{currency(orderTotal)}</span>
          </motion.button>
        </div>
      </div>
    </>
  )

  function closeModalSafe() {
    closeModal()
  }
}
