import { ArrowRight, Bookmark, Plus, Trash2 } from 'lucide-react'
import { boards, currency, dishes, restaurantById } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from '../components/SmartImage'

export default function BoardsPage() {
  const { saved, setActiveBoard, navigate, toggleSave, quickAdd, openModal } = useApp()
  const savedDishes = dishes.filter((d) => saved.includes(d.id))

  const viewBoard = (id: string) => {
    setActiveBoard(id)
    navigate('/', { hash: '#discover' })
  }

  return (
    <section className="mx-auto mt-10 max-w-[1100px]">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board, i) => {
          const boardDishes = dishes.filter((d) => d.boardIds.includes(board.id))
          return (
            <button
              key={board.id}
              onClick={() => viewBoard(board.id)}
              className="group overflow-hidden rounded-[22px] border border-white/70 bg-white/85 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float"
            >
              <div className="relative h-[160px] overflow-hidden" style={{ backgroundColor: board.tint }}>
                <div className="absolute inset-0 flex gap-0.5">
                  {board.images.map((img) => (
                    <SmartImage key={img} src={img} alt="" accent={board.tint} className="h-full flex-1" imgClassName="group-hover:scale-110" />
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink">Board 0{i + 1}</span>
                <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-semibold text-champagne">{savedDishes.filter((d) => d.boardIds.includes(board.id)).length} of {boardDishes.length} saved</span>
              </div>
              <div className="p-4">
                <h2 className="editorial text-[27px] leading-none text-ink">{board.title}</h2>
                <p className="mt-2 text-[11.5px] leading-relaxed text-muted">{board.subtitle}</p>
                <p className="mt-3 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-gold">
                  View board <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </button>
          )
        })}
        <div className="flex flex-col justify-center rounded-[22px] border border-dashed border-white/80 bg-white/50 p-6 text-center backdrop-blur-md">
          <Bookmark size={24} strokeWidth={1.4} className="mx-auto text-gold" />
          <p className="editorial mt-3 text-[24px] leading-tight text-ink">Start a new board</p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">Tap the bookmark on any dish in the feed to keep it here.</p>
          <button onClick={() => navigate('/', { hash: '#discover' })} className="pill mt-4 h-9 self-center border-ink bg-ink px-4 text-[11.5px] font-semibold text-champagne">Browse dishes</button>
        </div>
      </div>

      <div className="mt-12 rounded-[22px] border border-white/70 bg-white/85 p-5 backdrop-blur-md sm:p-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Your collection</p>
            <h2 className="editorial mt-1 text-[30px] leading-none text-ink sm:text-[36px]">Saved dishes</h2>
          </div>
          <span className="text-[11.5px] text-muted">{savedDishes.length} items</span>
        </div>
        {savedDishes.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-line bg-canvas/60 p-8 text-center text-[12.5px] text-muted">Nothing saved yet — the feed is a good place to start.</p>
        ) : (
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {savedDishes.map((dish) => (
              <div key={dish.id} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5">
                <button onClick={() => openModal(dish)} className="shrink-0">
                  <SmartImage src={dish.image} alt={dish.name} accent={dish.accent} className="h-[60px] w-[60px] rounded-xl" />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold text-ink">{dish.name}</p>
                  <p className="truncate text-[11px] text-muted">{restaurantById(dish.restaurantId).name}</p>
                  <p className="mt-0.5 text-[12px] font-bold text-ink">{currency(dish.price)}</p>
                </div>
                <button onClick={() => quickAdd(dish)} className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-champagne transition-colors hover:bg-gold" aria-label={`Add ${dish.name}`}><Plus size={15} /></button>
                <button onClick={() => toggleSave(dish.id)} className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted hover:text-gold" aria-label={`Remove ${dish.name}`}><Trash2 size={13} /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
