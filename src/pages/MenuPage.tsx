import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search } from 'lucide-react'
import { currency, dishes, restaurantById, type Category } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from '../components/SmartImage'

const groups: Category[] = ['Burgers', 'Sushi', 'Healthy', 'Desserts', 'Street Food', 'Pizza', 'Ramen', 'Bowls']

export default function MenuPage() {
  const { quickAdd, openModal, query, setQuery } = useApp()
  const [active, setActive] = useState<Category | 'All'>('All')
  const q = query.trim().toLowerCase()
  const visible = dishes.filter((d) => {
    const r = restaurantById(d.restaurantId)
    if (active !== 'All' && d.category !== active && !d.tags.includes(active)) return false
    if (q && !`${d.name} ${d.description} ${r.name} ${d.tags.join(' ')}`.toLowerCase().includes(q)) return false
    return true
  })

  return (
    <section className="mx-auto mt-10 max-w-[980px]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-white/70 bg-white/85 px-4 backdrop-blur-md">
          <Search size={16} className="shrink-0 text-gold" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a dish, kitchen, or ingredient…"
            className="min-w-0 flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-muted/80"
            aria-label="Search the menu"
          />
        </div>
        <span className="shrink-0 text-[11.5px] font-medium text-ink/70">{visible.length} dishes</span>
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        {(['All', ...groups] as const).map((g) => (
          <button
            key={g}
            onClick={() => setActive(g as Category | 'All')}
            className={`pill h-9 shrink-0 px-4 text-[12px] ${active === g ? 'border-ink bg-ink text-champagne' : 'border-white/70 bg-white/70 backdrop-blur-md'}`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-7 space-y-9">
        {groups.filter((g) => active === 'All' || active === g).map((group) => {
          const list = visible.filter((d) => d.category === group || d.tags.includes(group))
          if (list.length === 0 && q) return null
          return (
            <motion.div key={group} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
              <div className="flex items-end justify-between border-b border-ink/20 pb-2">
                <h2 className="editorial text-[30px] leading-none text-ink sm:text-[36px]">{group}</h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">{list.length} dishes</span>
              </div>
              {list.length === 0 ? (
                <p className="py-5 text-[12px] text-ink/60">Nothing in this section matches your search.</p>
              ) : (
                <div className="mt-3 grid gap-2.5">
                  {list.map((dish) => {
                    const r = restaurantById(dish.restaurantId)
                    return (
                      <div key={`${group}-${dish.id}`} className="group flex items-center gap-3 rounded-2xl border border-white/70 bg-white/85 p-2.5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:shadow-card">
                        <button onClick={() => openModal(dish)} className="shrink-0">
                          <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="h-[68px] w-[68px] rounded-xl sm:h-[78px] sm:w-[78px]" imgClassName="group-hover:scale-110" />
                        </button>
                        <div className="min-w-0 flex-1">
                          <button onClick={() => openModal(dish)} className="block max-w-full truncate text-left text-[13.5px] font-semibold text-ink hover:text-gold">{dish.name}</button>
                          <p className="mt-0.5 line-clamp-1 text-[11.5px] text-muted">{dish.description}</p>
                          <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[10.5px] text-ink/65">
                            <span className="font-semibold text-gold">{r.name}</span>
                            <span>·</span><span>{dish.minutes} min</span>
                            <span>·</span><span>{dish.tags.slice(0, 2).join(', ')}</span>
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <span className="text-[13px] font-bold tabular-nums text-ink">{currency(dish.price)}</span>
                          <button onClick={() => quickAdd(dish)} className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-champagne/60 text-ink transition-colors hover:bg-ink hover:text-champagne" aria-label={`Add ${dish.name} to order`}>
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          )
        })}
        {visible.length === 0 && (
          <div className="rounded-[22px] border border-white/70 bg-white/85 p-10 text-center backdrop-blur-md">
            <p className="editorial text-[28px] text-ink">Nothing on the menu by that name</p>
            <button onClick={() => { setQuery(''); setActive('All') }} className="pill mt-4 h-10 border-ink bg-ink px-5 text-[12px] font-semibold text-champagne">Show everything</button>
          </div>
        )}
      </div>
    </section>
  )
}
