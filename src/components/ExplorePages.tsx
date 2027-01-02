import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Compass, X } from 'lucide-react'
import { PAGES } from '../pages/pages'
import { useApp } from '../store/AppContext'

const GROUPS = ['Main', 'Company', 'Legal'] as const

function PageLink({ page, index, compact = false, onNavigate }: { page: typeof PAGES[number]; index: number; compact?: boolean; onNavigate?: () => void }) {
  const { navigate } = useApp()
  return (
    <button
      onClick={() => { onNavigate?.(); navigate(page.route) }}
      className={`group flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-line/80 bg-white/70 text-left transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white hover:shadow-pill ${compact ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}
    >
      <span className={`shrink-0 font-semibold tabular-nums text-gold/70 ${compact ? 'text-[10px]' : 'text-[11px]'}`}>
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate font-semibold text-ink ${compact ? 'text-[12px]' : 'text-[13.5px]'}`}>{page.label}</span>
        {!compact && <span className="mt-0.5 block truncate text-[11px] text-muted">{page.intro}</span>}
        {compact && <span className="mt-0.5 block truncate text-[10px] text-muted">{page.eyebrow}</span>}
      </span>
      <ArrowUpRight size={compact ? 13 : 15} className="shrink-0 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </button>
  )
}

/** Dropdown in the floating nav listing every page on the site. */
export function PagesDropdown({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { route, navigate } = useApp()
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="glass absolute left-0 top-[calc(100%+10px)] z-50 w-[min(560px,calc(100vw-2rem))] rounded-2xl border border-white/80 p-4 shadow-float sm:p-5"
            aria-label="All Davinucci pages"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Site map</p>
                <h3 className="editorial mt-1 text-[26px] leading-none sm:text-[30px]">Every page of Davinucci</h3>
              </div>
              <button onClick={onClose} className="icon-btn h-8 w-8" aria-label="Close page menu"><X size={14} /></button>
            </div>
            <div className="mt-4 max-h-[min(60vh,430px)] space-y-3 overflow-y-auto pr-1">
              {GROUPS.map((group) => (
                <div key={group}>
                  <p className="mb-1.5 text-[9.5px] font-bold uppercase tracking-[0.22em] text-muted">{group}</p>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {PAGES.filter((p) => p.group === group).map((p) => (
                      <div key={p.route} className={route === p.route ? 'rounded-xl ring-2 ring-gold/60' : ''}>
                        <PageLink page={p} index={PAGES.indexOf(p)} compact onNavigate={onClose} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => { onClose(); navigate('/', { hash: '#page-directory' }) }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-2.5 text-[12px] font-semibold text-champagne transition-colors hover:bg-bronze"
            >
              See the full page directory <ArrowUpRight size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {open && <button className="fixed inset-0 z-30 cursor-default" aria-label="Close page menu" onClick={onClose} />}
    </>
  )
}

/** Visible home-page directory so the built pages are discoverable without the drawer. */
export default function PagesDirectory() {
  return (
    <section id="page-directory" className="relative mx-auto max-w-[1480px] scroll-mt-[210px] px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-sm backdrop-blur-sm sm:p-9">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-gold">
              <Compass size={13} /> The complete site
            </p>
            <h2 className="editorial mt-2 text-[34px] leading-none sm:text-[44px]">Every page, one glance.</h2>
            <p className="mt-3 max-w-[540px] text-[12.5px] leading-relaxed text-muted sm:text-[13.5px]">
              Thirteen places to explore — from the discovery feed and the museum-style gallery to the two Davinucci tv screens, your orders and the fine print.
            </p>
          </div>
          <span className="editorial shrink-0 text-[44px] text-gold/40 sm:text-[60px]">{String(PAGES.length).padStart(2, '0')}</span>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PAGES.map((p, i) => <PageLink key={p.route} page={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
