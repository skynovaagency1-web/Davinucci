import { ArrowRight, Clock3, Leaf, Sparkles, UtensilsCrossed } from 'lucide-react'
import { IMAGES, restaurants } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from '../components/SmartImage'

const values = [
  { Icon: UtensilsCrossed, title: 'Craft first', copy: 'We only list kitchens that cook with intent. Every dish on Davinucci is a signature, not a filler.' },
  { Icon: Leaf, title: 'Honest sourcing', copy: 'Real ingredients, real dietary notes, and no mystery labels. What you read is what arrives.' },
  { Icon: Clock3, title: 'Care in transit', copy: 'Packaging, timing and couriers chosen so the plate reaches you the way the kitchen meant it.' },
]

export default function AtelierPage() {
  const { navigate } = useApp()
  return (
    <section className="mx-auto mt-10 max-w-[1040px] space-y-5">
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[22px] border border-white/70 bg-white/90 p-6 backdrop-blur-md sm:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Our story</p>
          <h2 className="editorial mt-3 text-[34px] leading-[1.05] text-ink sm:text-[42px]">A food atelier for people who order with their eyes first.</h2>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
            Davinucci began as a simple frustration: the best meals in the city were the hardest to discover. Menus were lists, photos were afterthoughts, and nothing captured the feeling of wanting something specific at 9pm on a Tuesday.
          </p>
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
            So we built a visual little corner of the internet instead — a place to browse by mood, save what stays with you, and order from independent kitchens that care about the details. Good food, found by feeling.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5 text-center">
            {[['22', 'Signature dishes'], ['6', 'Partner kitchens'], ['15–35', 'Minutes to your door']].map(([n, l]) => (
              <div key={l}><p className="editorial text-[30px] leading-none text-ink">{n}</p><p className="mt-1 text-[10.5px] uppercase tracking-[0.1em] text-muted">{l}</p></div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-[22px] border border-white/70 bg-white/85 backdrop-blur-md">
          <SmartImage src={IMAGES.smashBurger} alt="A signature dish from a partner kitchen" accent="#EAD4A6" className="h-[260px] w-full sm:h-[320px]" />
          <div className="p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">The edit · 01</p>
            <p className="editorial mt-1 text-[25px] leading-tight text-ink">Plated with intent, photographed honestly.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {values.map(({ Icon, title, copy }) => (
          <div key={title} className="rounded-[22px] border border-white/70 bg-white/85 p-5 backdrop-blur-md">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-champagne/70 text-gold"><Icon size={18} strokeWidth={1.7} /></span>
            <h3 className="editorial mt-4 text-[25px] leading-none text-ink">{title}</h3>
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{copy}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[22px] border border-white/70 bg-white/85 p-5 backdrop-blur-md sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">The kitchens</p>
            <h2 className="editorial mt-1 text-[30px] leading-none text-ink">Six points of view</h2>
          </div>
          <button onClick={() => navigate('/kitchens')} className="pill h-9 gap-1.5 px-4 text-[12px]">Meet them all <ArrowRight size={13} /></button>
        </div>
        <div className="no-scrollbar mt-5 flex gap-2.5 overflow-x-auto pb-1">
          {restaurants.map((r) => (
            <button key={r.id} onClick={() => navigate('/kitchens')} className="pill h-9 shrink-0 px-3.5 text-[11.5px]">{r.name}</button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 rounded-[22px] border border-white/70 bg-ink px-6 py-8 text-center text-champagne backdrop-blur-md sm:flex-row sm:justify-between sm:text-left">
        <div>
          <Sparkles size={16} className="text-brightgold" />
          <p className="editorial mt-2 text-[30px] leading-none">Hungry yet?</p>
          <p className="mt-1.5 text-[12px] text-champagne/70">The gallery is a good place to start.</p>
        </div>
        <button onClick={() => navigate('/gallery')} className="btn-gold h-10 shrink-0 px-5">Enter the gallery <ArrowRight size={14} /></button>
      </div>
    </section>
  )
}
