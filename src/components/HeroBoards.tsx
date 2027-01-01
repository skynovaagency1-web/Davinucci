import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { boards } from '../data/dishes'
import { useApp } from '../store/AppContext'
import SmartImage from './SmartImage'

export default function HeroBoards() {
  const { activeBoard, setActiveBoard, setCategory, setQuery, navigate } = useApp()
  const scroller = useRef<HTMLDivElement>(null)

  const scroll = (direction: 1 | -1) =>
    scroller.current?.scrollBy({ left: direction * 320, behavior: 'smooth' })

  const selectBoard = (id: string) => {
    const next = activeBoard === id ? null : id
    setActiveBoard(next)
    if (next) {
      setCategory('All')
      setQuery('')
    }
    document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="sunlit-wash relative mx-auto max-w-[1480px] px-4 pt-[190px] sm:px-6 sm:pt-[185px] lg:pt-[170px]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-muted">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage/10 text-sage">
              <Sparkles size={11} />
            </span>
            Discover by feeling, not by filter
          </div>
          <h1 className="editorial mt-4 text-balance text-[46px] leading-[0.98] tracking-[-0.02em] sm:text-[64px] lg:text-[72px]">
            Good food, found by <span className="gold-text italic">feeling.</span>
          </h1>
          <p className="mt-4 max-w-[490px] text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
            A visual little corner of the internet for your next meal. Browse craving boards,
            save what makes you hungry, and let it arrive at your door.
          </p>
        </motion.div>

        <motion.button
          onClick={() => navigate('/kitchens')}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex shrink-0 items-center gap-5 rounded-2xl border border-brightgold/60 bg-white/85 p-4 text-left shadow-sm backdrop-blur-sm transition-shadow hover:shadow-card lg:mb-2"
        >
          <div className="flex -space-x-2">
            {boards.slice(0, 3).map((b) => (
              <SmartImage key={b.id} src={b.images[0]} alt="" accent={b.tint} className="h-9 w-9 rounded-full border-2 border-white" />
            ))}
          </div>
          <div className="text-[12px] leading-tight">
            <p className="font-semibold">22 kitchens nearby</p>
            <p className="mt-1 flex items-center gap-1.5 text-muted">
              <span className="h-1.5 w-1.5 animate-pulsesoft rounded-full bg-sage" />
              Delivering now · 15–35 min
            </p>
          </div>
        </motion.button>
      </div>

      {/* Boards header */}
      <div className="mt-12 flex items-end justify-between gap-4 sm:mt-14">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-muted">Curated mood boards</p>
          <h2 className="editorial mt-1.5 text-[28px] leading-none sm:text-[34px]">What's the mood today?</h2>
        </div>
        <div className="flex items-center gap-2">
          {activeBoard && (
            <button
              onClick={() => setActiveBoard(null)}
              className="pill h-9 gap-1.5 border-gold/30 bg-gold/5 px-3 text-[12px] text-gold hover:bg-gold/10"
            >
              <X size={13} /> Clear board
            </button>
          )}
          <button onClick={() => scroll(-1)} className="icon-btn hidden h-9 w-9 sm:inline-flex" aria-label="Scroll boards left">
            <ChevronLeft size={17} />
          </button>
          <button onClick={() => scroll(1)} className="icon-btn hidden h-9 w-9 sm:inline-flex" aria-label="Scroll boards right">
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      {/* Horizontal boards */}
      <div
        ref={scroller}
        className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6"
      >
        {boards.map((board, i) => {
          const active = activeBoard === board.id
          return (
            <motion.button
              key={board.id}
              onClick={() => selectBoard(board.id)}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 340, damping: 22 } }}
              whileTap={{ scale: 0.985 }}
              className={`group relative flex h-[188px] w-[270px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[18px] border p-4 text-left transition-colors duration-300 sm:w-[300px] ${
                active ? 'border-ink shadow-card' : 'border-line hover:shadow-card'
              }`}
              style={{ backgroundColor: board.tint }}
            >
              {/* collage */}
              <div className="absolute inset-0 opacity-95">
                <SmartImage src={board.images[0]} alt="" accent={board.tint} className="absolute right-0 top-0 h-full w-[58%]" imgClassName="group-hover:scale-110" />
                <div className="absolute inset-y-0 right-[58%] w-[38%] overflow-hidden rounded-r-xl">
                  <SmartImage src={board.images[1]} alt="" accent={board.tint} className="h-1/2 w-full" />
                  <SmartImage src={board.images[2]} alt="" accent={board.tint} className="h-1/2 w-full" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent" />
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${active ? 'bg-ink text-white' : 'bg-white/85 text-ink/70'}`}>
                  {active ? 'Viewing board' : `Board 0${i + 1}`}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-transform duration-300 group-hover:rotate-[-35deg]">
                  <ArrowRight size={15} />
                </span>
              </div>

              <div className="relative z-10 max-w-[72%]">
                <h3 className="editorial text-[26px] leading-[1.02] sm:text-[29px]">{board.title}</h3>
                <p className="mt-1 text-[11.5px] leading-snug text-ink/60">{board.subtitle}</p>
                <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-gold">{board.count}</p>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
