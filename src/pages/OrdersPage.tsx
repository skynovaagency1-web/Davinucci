import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bike, Check, ChefHat, ClipboardCheck, MapPin, PackageCheck,
  RotateCcw, Truck,
} from 'lucide-react'
import { currency, dishById } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from '../components/SmartImage'

const steps = [
  { label: 'Order confirmed', detail: 'Sent to the kitchen', Icon: ClipboardCheck },
  { label: 'Preparing in kitchen', detail: 'Chefs are on it', Icon: ChefHat },
  { label: 'Courier picked up', detail: 'On the way to you', Icon: Bike },
  { label: 'Arriving soon', detail: 'Get the door', Icon: MapPin },
]
const past = ['d06', 'd12', 'd18']

export default function OrdersPage() {
  const { orderStage, advanceOrder, resetOrder, orderTotal, orderCount, address, navigate, quickAdd, notify, cartCount, setCartOpen } = useApp()
  const [seconds, setSeconds] = useState(28 * 60)
  const stage = orderStage ?? 0

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])
  const clock = useMemo(() => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`, [seconds])

  if (orderStage === null) {
    return (
      <section className="mx-auto mt-10 max-w-[940px]">
        <div className="rounded-[22px] border border-white/70 bg-white/90 p-8 text-center backdrop-blur-md sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-champagne/70 text-gold"><Truck size={24} strokeWidth={1.5} /></span>
          <h2 className="editorial mt-5 text-[34px] leading-none text-ink">No order on the way</h2>
          <p className="mx-auto mt-2 max-w-[400px] text-[12.5px] leading-relaxed text-muted">
            {cartCount > 0 ? `You have ${cartCount} ${cartCount === 1 ? 'item' : 'items'} waiting in your cart. Ready when you are.` : 'When you place an order, you can follow every step from the pass to your door right here.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {cartCount > 0 ? (
              <button onClick={() => setCartOpen(true)} className="btn-gold h-10 px-5">Finish checkout</button>
            ) : (
              <button onClick={() => navigate('/menu')} className="btn-gold h-10 px-5">Explore the menu</button>
            )}
            <button onClick={() => navigate('/gallery')} className="pill h-10 px-5 text-[12px]">Visit the gallery</button>
          </div>
        </div>

        <div className="mt-8 rounded-[22px] border border-white/70 bg-white/90 p-5 backdrop-blur-md sm:p-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Order again</p>
              <h2 className="editorial mt-1 text-[30px] leading-none text-ink">Favourites from past orders</h2>
            </div>
            <span className="text-[11px] text-muted">Delivered previously</span>
          </div>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {past.map((id) => {
              const dish = dishById(id)!
              return (
                <div key={id} className="overflow-hidden rounded-2xl border border-line bg-white">
                  <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="h-[110px] w-full" />
                  <div className="p-3">
                    <p className="truncate text-[12.5px] font-semibold text-ink">{dish.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{currency(dish.price)}</p>
                    <button onClick={() => quickAdd(dish)} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full border border-ink bg-ink px-3 py-2 text-[11.5px] font-semibold text-champagne transition-colors hover:bg-gold">
                      <RotateCcw size={12} /> Order again
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto mt-10 max-w-[940px] space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex-1 rounded-[22px] border border-sage/30 bg-white/90 p-5 backdrop-blur-md">
          <span className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-sage"><Check size={14} /> Order #DV-2048 placed</span>
          <p className="editorial mt-3 text-[34px] leading-none text-ink">It's on its way.</p>
          <p className="mt-2 text-[12px] text-muted">{orderCount} {orderCount === 1 ? 'item' : 'items'} · {currency(orderTotal)} · to {address.split('·')[0].trim()}</p>
        </motion.div>
        <div className="flex items-center justify-between rounded-[22px] border border-white/70 bg-ink px-5 py-4 text-champagne sm:w-[260px]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brightgold">Estimated arrival</p>
            <p className="editorial mt-1 text-[38px] leading-none tabular-nums">{clock}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"><Bike size={20} /></span>
        </div>
      </div>

      <div className="rounded-[22px] border border-white/70 bg-white/90 p-5 backdrop-blur-md sm:p-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[13.5px] font-bold text-ink">Order progress</h2>
          <span className="text-[11px] font-medium text-muted">Step {stage + 1} of 4</span>
        </div>
        <div className="relative mt-5 h-1.5 rounded-full bg-line">
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-sage to-gold" initial={{ width: 0 }} animate={{ width: `${(stage / 3) * 100}%` }} transition={{ type: 'spring', stiffness: 90, damping: 18 }} />
          <div className="absolute -top-[7px] left-0 flex w-full justify-between">
            {steps.map((_, i) => <span key={i} className={`h-5 w-5 rounded-full border-[3px] bg-white ${i < stage ? 'border-sage bg-sage' : i === stage ? 'border-gold' : 'border-line'}`} />)}
          </div>
        </div>
        <div className="mt-6 grid gap-1.5 sm:grid-cols-2">
          {steps.map(({ label, detail, Icon }, i) => {
            const done = i < stage, active = i === stage
            return (
              <div key={label} className={`flex items-center gap-3 rounded-xl border px-3 py-3 ${active ? 'border-gold/40 bg-champagne/30' : 'border-transparent'}`}>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${done ? 'bg-sage/10 text-sage' : active ? 'bg-gold text-white' : 'bg-canvas text-muted/50'}`}>
                  {done ? <Check size={16} strokeWidth={2.5} /> : <Icon size={16} strokeWidth={1.9} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`text-[12.5px] font-semibold ${i > stage ? 'text-muted/60' : 'text-ink'}`}>{label}</p>
                  <p className="text-[11px] text-muted">{detail}</p>
                </div>
                {active && <span className="rounded-full bg-gold/10 px-2 py-1 text-[10px] font-bold uppercase text-gold">Now</span>}
              </div>
            )
          })}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-5">
          <button onClick={advanceOrder} disabled={stage >= 3} className="pill h-10 border-ink bg-ink px-5 text-[12px] font-semibold text-champagne disabled:opacity-40">Next step</button>
          <button onClick={() => { resetOrder(); notify('Order marked complete') }} className="pill h-10 px-5 text-[12px]">Mark delivered</button>
          <button onClick={() => navigate('/menu')} className="pill h-10 px-5 text-[12px]">Order something else</button>
          {stage >= 3 && <span className="flex items-center gap-1.5 text-[12px] font-medium text-sage"><PackageCheck size={15} /> Delivered — enjoy every bite.</span>}
        </div>
      </div>
    </section>
  )
}
