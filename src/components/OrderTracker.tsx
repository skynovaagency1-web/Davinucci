import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bike, Check, ChefHat, ClipboardCheck, MapPin, MessageCircle, PackageCheck,
  Sparkles, Timer, Truck,
} from 'lucide-react'
import { currency } from '../data/dishes'
import { useApp } from '../store/AppContext'

const steps = [
  { label: 'Order confirmed', detail: 'Sent to the kitchen', Icon: ClipboardCheck },
  { label: 'Preparing in kitchen', detail: 'Chefs are on it', Icon: ChefHat },
  { label: 'Courier picked up', detail: 'On the way to you', Icon: Bike },
  { label: 'Arriving soon', detail: 'Get the door', Icon: MapPin },
]

export default function OrderTracker() {
  const { orderStage, advanceOrder, resetOrder, setCartOpen, orderTotal, orderCount, notify, address } = useApp()
  const stage = orderStage ?? 0
  const [seconds, setSeconds] = useState(28 * 60)

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(timer)
  }, [])

  const clock = useMemo(() => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }, [seconds])

  return (
    <div className="thin-scrollbar flex-1 overflow-y-auto px-5 pb-6">
      {/* Success block */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-5 overflow-hidden rounded-[20px] border border-sage/20 bg-gradient-to-br from-sage/[0.09] to-white p-5"
      >
        <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-sage">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage text-white"><Check size={13} strokeWidth={3} /></span>
          Order #DV-2048 placed
        </div>
        <p className="editorial mt-3 text-[32px] leading-[1.05]">It's on its way.</p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
          {orderCount} {orderCount === 1 ? 'item' : 'items'} · {currency(orderTotal)} · delivering to {address.split('·')[0].trim()}
        </p>
      </motion.div>

      {/* Countdown */}
      <div className="mt-4 flex items-center justify-between rounded-[18px] border border-line bg-ink px-5 py-4 text-white">
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
            <Timer size={12} /> Estimated arrival
          </p>
          <p className="editorial mt-1 text-[36px] leading-none tabular-nums">{clock}</p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-white/60">Live tracker preview</p>
          <p className="mt-1 flex items-center justify-end gap-1.5 text-[12px] font-semibold text-sage">
            <span className="h-1.5 w-1.5 animate-pulsesoft rounded-full bg-sage" /> Updating live
          </p>
        </div>
      </div>

      {/* Animated progress bar */}
      <div className="mt-7">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="text-[13px] font-bold">Order progress</h3>
          <span className="text-[11px] font-medium text-muted">Step {stage + 1} of 4</span>
        </div>
        <div className="relative h-1.5 rounded-full bg-line">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-sage to-gold"
            initial={{ width: '0%' }}
            animate={{ width: `${(stage / 3) * 100}%` }}
            transition={{ type: 'spring', stiffness: 90, damping: 18 }}
          />
          <div className="absolute -top-[7px] left-0 flex w-full justify-between">
            {steps.map((_, i) => (
              <span
                key={i}
                className={`h-5 w-5 rounded-full border-[3px] bg-white transition-colors duration-500 ${
                  i < stage ? 'border-sage bg-sage' : i === stage ? 'border-gold' : 'border-line'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-1">
          {steps.map(({ label, detail, Icon }, i) => {
            const done = i < stage
            const active = i === stage
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className={`flex items-center gap-3 rounded-xl border px-3 py-3 transition-colors duration-500 ${
                  active ? 'border-gold/40 bg-gold/[0.06]' : 'border-transparent'
                }`}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                  done ? 'bg-sage/10 text-sage' : active ? 'bg-gold text-white' : 'bg-canvas text-muted/50'
                }`}>
                  {done ? <Check size={16} strokeWidth={2.5} /> : <Icon size={16} strokeWidth={1.9} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`text-[12.5px] font-semibold ${i > stage ? 'text-muted/60' : ''}`}>{label}</p>
                  <p className="text-[11px] text-muted">{detail}</p>
                </div>
                {active && (
                  <span className="flex items-center gap-1 rounded-full bg-gold/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-gold">
                    <span className="h-1.5 w-1.5 animate-pulsesoft rounded-full bg-gold" /> Now
                  </span>
                )}
                {done && <span className="text-[10.5px] font-medium text-sage">Done</span>}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Courier card */}
      <div className="mt-5 flex items-center gap-3 rounded-[18px] border border-line bg-white p-3.5 shadow-sm">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white">
          <Bike size={20} strokeWidth={1.6} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] font-semibold">Brian K. is your courier</p>
          <p className="text-[11px] text-muted">4.9 ★ · 1,240 deliveries · on a bike</p>
        </div>
        <button
          onClick={() => notify('Message sent to Brian — he says hi!')}
          className="icon-btn h-9 w-9"
          aria-label="Message courier"
        >
          <MessageCircle size={15} />
        </button>
      </div>

      {/* Demo controls */}
      <div className="mt-5 rounded-[18px] border border-dashed border-line bg-canvas/70 p-4">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-muted">
          <Sparkles size={12} className="text-gold" /> Interactive demo
        </p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
          Steps advance automatically every few seconds, or move the tracker along yourself.
        </p>
        <div className="mt-3 flex gap-2">
          <button
            onClick={advanceOrder}
            disabled={stage >= 3}
            className="pill h-9 flex-1 border-ink bg-ink px-3 text-[12px] font-semibold text-white disabled:opacity-40"
          >
            <Truck size={13} /> {stage >= 3 ? 'Order delivered' : 'Next step'}
          </button>
          <button
            onClick={() => { resetOrder(); setCartOpen(false); notify('Thanks for ordering with Davinucci!') }}
            className="pill h-9 px-4 text-[12px] hover:border-ink/30"
          >
            Done
          </button>
        </div>
      </div>

      {stage >= 3 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-center gap-2 rounded-xl bg-sage/10 px-4 py-3 text-[12px] font-medium text-sage">
          <PackageCheck size={16} /> Delivered — enjoy every bite.
        </motion.div>
      )}
    </div>
  )
}
