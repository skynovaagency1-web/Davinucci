import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, Bike, Check, Clock3, Minus, Plus, ShoppingBag,
  Store, Tag, Trash2, Truck, X,
} from 'lucide-react'
import { currency, dishById, restaurantById } from '../data/dishes'
import { PROMOS, useApp } from '../store/AppContext'
import OrderTracker from './OrderTracker'
import SmartImage from './SmartImage'

export default function CartDrawer() {
  const { cartOpen, setCartOpen, orderStage } = useApp()

  useEffect(() => {
    if (!cartOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setCartOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cartOpen, setCartOpen])

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-ink/50 backdrop-blur-[3px]"
          />
          <motion.aside
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full flex-col border-l border-line bg-white shadow-float sm:w-[430px]"
            aria-label="Cart and checkout"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h2 className="editorial text-[27px] leading-none">{orderStage !== null ? 'Live order' : 'Your order'}</h2>
                <p className="mt-1 text-[11px] text-muted">
                  {orderStage !== null ? 'Follow every step to your door' : 'Everything worth craving, in one place'}
                </p>
              </div>
              <button onClick={() => setCartOpen(false)} className="icon-btn h-9 w-9" aria-label="Close cart">
                <X size={17} />
              </button>
            </div>

            {orderStage !== null ? <OrderTracker /> : <CartBody />}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

function CartBody() {
  const {
    cart, setLineQuantity, clearCart, subtotal, deliveryFee, serviceFee, discount, total,
    fulfillment, setFulfillment, promo, setPromo, appliedPromo, applyPromo, removePromo, promoError,
    placeOrder, setCartOpen, cartCount, navigate,
  } = useApp()

  return (
    <>
      {/* Fulfillment toggle */}
      <div className="shrink-0 px-5 pt-4">
        <div className="flex rounded-full border border-line bg-canvas p-1">
          {(['delivery', 'pickup'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setFulfillment(mode)}
              className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-full text-[12.5px] font-semibold capitalize transition-all duration-200 ${
                fulfillment === mode ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {mode === 'delivery' ? <Truck size={14} /> : <Store size={14} />} {mode}
            </button>
          ))}
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas text-muted">
            <ShoppingBag size={26} strokeWidth={1.4} />
          </div>
          <h3 className="editorial mt-5 text-[28px]">Your cart is hungry</h3>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
            Tap the + on anything in the feed, or open a dish to make it exactly yours.
          </p>
          <button onClick={() => { setCartOpen(false); navigate('/', { hash: '#discover' }) }} className="btn-gold mt-6 h-10 px-5">
            Browse the feed <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-4">
          <div className="flex items-center justify-between">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in your order
            </p>
            <button onClick={clearCart} className="text-[11.5px] font-medium text-muted underline-offset-2 hover:text-gold hover:underline">
              Clear all
            </button>
          </div>

          <div className="mt-3 space-y-3">
            <AnimatePresence initial={false}>
              {cart.map((line) => {
                const dish = dishById(line.dishId)
                if (!dish) return null
                const restaurant = restaurantById(dish.restaurantId)
                return (
                  <motion.div
                    key={line.key}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                    className="flex gap-3 rounded-2xl border border-line bg-white p-2.5 shadow-sm"
                  >
                    <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="h-[76px] w-[76px] shrink-0 rounded-xl" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-[12.5px] font-semibold">{dish.name}</p>
                          <p className="text-[11px] text-muted">{restaurant.name}</p>
                        </div>
                        <p className="shrink-0 text-[12.5px] font-bold tabular-nums">{currency(line.unitPrice * line.quantity)}</p>
                      </div>
                      {line.selections.length > 0 && (
                        <p className="mt-1 truncate text-[10.5px] text-muted" title={line.selections.join(' · ')}>
                          {line.selections.join(' · ')}
                        </p>
                      )}
                      {line.instructions && <p className="mt-0.5 truncate text-[10.5px] italic text-muted">“{line.instructions}”</p>}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex h-7 items-center gap-0.5 rounded-full border border-line px-1">
                          <button onClick={() => setLineQuantity(line.key, line.quantity - 1)} className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-canvas" aria-label="Decrease">
                            {line.quantity === 1 ? <Trash2 size={11} className="text-gold" /> : <Minus size={11} />}
                          </button>
                          <span className="w-5 text-center text-[11.5px] font-bold tabular-nums">{line.quantity}</span>
                          <button onClick={() => setLineQuantity(line.key, line.quantity + 1)} className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-canvas" aria-label="Increase">
                            <Plus size={11} />
                          </button>
                        </div>
                        <span className="text-[10.5px] text-muted">{currency(line.unitPrice)} each</span>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          {/* Promo */}
          <div className="mt-5 rounded-2xl border border-line bg-canvas/60 p-3.5">
            <p className="flex items-center gap-1.5 text-[11.5px] font-bold"><Tag size={13} className="text-gold" /> Have a promo code?</p>
            {appliedPromo ? (
              <div className="mt-2.5 flex items-center justify-between rounded-xl border border-sage/30 bg-sage/[0.07] px-3 py-2.5">
                <span className="flex items-center gap-2 text-[12px] font-semibold text-sage">
                  <Check size={14} /> {appliedPromo} · {PROMOS[appliedPromo].label}
                </span>
                <button onClick={removePromo} className="text-[11px] text-muted hover:text-ink" aria-label="Remove promo">Remove</button>
              </div>
            ) : (
              <div className="mt-2.5 flex gap-2">
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value.toUpperCase())}
                  onKeyDown={(e) => { if (e.key === 'Enter') applyPromo() }}
                  placeholder="Try DAVI10"
                  className="h-9 min-w-0 flex-1 rounded-full border border-line bg-white px-3.5 text-[12px] font-medium outline-none placeholder:font-normal placeholder:text-muted/70 focus:border-ink/40"
                />
                <button onClick={applyPromo} className="pill h-9 border-ink bg-ink px-4 text-[12px] font-semibold text-white">
                  Apply
                </button>
              </div>
            )}
            {promoError && <p className="mt-2 text-[11px] font-medium text-gold">{promoError}</p>}
            {!appliedPromo && !promoError && <p className="mt-2 text-[10.5px] text-muted">Codes: DAVI10, FREESHIP, FIRSTBITE</p>}
          </div>

          {/* Totals */}
          <div className="mt-5 space-y-2.5 border-t border-line pt-4 text-[12.5px]">
            <Row label="Subtotal" value={currency(subtotal)} />
            <Row label="Delivery fee" value={deliveryFee === 0 ? 'Free' : currency(deliveryFee)} accent={deliveryFee === 0} />
            <Row label="Service fee" value={currency(serviceFee)} />
            {discount > 0 && <Row label={`Promo (${appliedPromo})`} value={`−${currency(discount)}`} accent />}
            <div className="flex items-center justify-between border-t border-line pt-3">
              <span className="text-[13.5px] font-bold">Total</span>
              <span className="editorial text-[30px] leading-none tabular-nums">{currency(total)}</span>
            </div>
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-muted">
            <Clock3 size={12} /> {fulfillment === 'delivery' ? 'Estimated delivery 20–35 min' : 'Ready for pickup in 15–25 min'}
          </p>
        </div>
      )}

      {/* Checkout footer */}
      {cart.length > 0 && (
        <div className="shrink-0 border-t border-line bg-white px-5 py-4">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={placeOrder}
            className="btn-gold h-12 w-full"
          >
            {fulfillment === 'delivery' ? <Bike size={16} /> : <Store size={16} />}
            Place order · {currency(total)}
            <ArrowRight size={15} className="ml-1" />
          </motion.button>
          <p className="mt-2 text-center text-[10.5px] text-muted">Secure checkout · Cancel anytime before the kitchen starts</p>
        </div>
      )}
    </>
  )
}

function Row({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{label}</span>
      <span className={`font-semibold tabular-nums ${accent ? 'text-sage' : ''}`}>{value}</span>
    </div>
  )
}
