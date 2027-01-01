import { ArrowRight, Clock3, MapPin, Plus, Star } from 'lucide-react'
import { currency, dishes, restaurants } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from '../components/SmartImage'

export default function KitchensPage() {
  const { setQuery, navigate, quickAdd, openModal } = useApp()

  const viewKitchen = (name: string) => {
    setQuery(name)
    navigate('/', { hash: '#discover' })
  }

  return (
    <section className="mx-auto mt-10 max-w-[1100px]">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((r) => {
          const menu = dishes.filter((d) => d.restaurantId === r.id)
          const hero = menu[0]
          return (
            <div key={r.id} className="group overflow-hidden rounded-[22px] border border-white/70 bg-white/85 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
              <div className="relative h-[170px] overflow-hidden">
                <SmartImage src={hero.image} alt={r.name} accent={hero.accent} className="h-full w-full" imgClassName="group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[10.5px] font-bold text-ink">
                  <Star size={11} className="fill-brightgold text-brightgold" /> {r.rating.toFixed(1)}
                </span>
                <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ink/65 px-2.5 py-1 text-[10.5px] font-semibold text-champagne">
                  <Clock3 size={11} /> {r.eta}
                </span>
                <h2 className="editorial absolute bottom-3 left-4 text-[28px] leading-none text-champagne">{r.name}</h2>
              </div>
              <div className="p-4">
                <p className="flex items-center gap-1.5 text-[11.5px] font-medium text-gold">{r.cuisine}</p>
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted"><MapPin size={12} /> {r.neighborhood} · {menu.length} signature dishes</p>
                <div className="mt-3 space-y-1.5">
                  {menu.slice(0, 3).map((d) => (
                    <div key={d.id} className="flex items-center gap-2">
                      <button onClick={() => openModal(d)} className="min-w-0 flex-1 truncate text-left text-[11.5px] text-ink/80 hover:text-gold">{d.name}</button>
                      <span className="text-[11px] font-semibold tabular-nums text-muted">{currency(d.price)}</span>
                      <button onClick={() => quickAdd(d)} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 text-ink transition-colors hover:bg-ink hover:text-champagne" aria-label={`Add ${d.name}`}><Plus size={12} /></button>
                    </div>
                  ))}
                </div>
                <button onClick={() => viewKitchen(r.name)} className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-ink bg-ink px-4 py-2.5 text-[12px] font-semibold text-champagne transition-colors hover:bg-gold">
                  See all dishes <ArrowRight size={13} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-10 flex flex-col items-start gap-4 rounded-[22px] border border-white/70 bg-white/85 p-6 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Partner with us</p>
          <p className="editorial mt-1.5 text-[27px] leading-tight text-ink">Your kitchen belongs in this collection.</p>
          <p className="mt-1 text-[12px] text-muted">We work with independent kitchens that care about the details.</p>
        </div>
        <button onClick={() => navigate('/contact')} className="btn-gold h-10 shrink-0 px-5">Get in touch <ArrowRight size={14} /></button>
      </div>
    </section>
  )
}
