import type { Route } from '../store/AppContext'
import { useApp } from '../store/AppContext'
import { ArrowUpRight } from 'lucide-react'

interface Section { id: string; heading: string; body: string[] }

const CONTENT: Record<string, { updated: string; summary: string; sections: Section[] }> = {
  '/privacy': {
    updated: '12 December 2026',
    summary: 'This policy explains what Davinucci collects, why we collect it, and the choices you have. It applies to the Davinucci website and ordering experience.',
    sections: [
      { id: 'collect', heading: '01 · What we collect', body: ['Account and contact details you give us, such as your name, email address and delivery address.', 'Order details: the dishes you view, save to boards, customise and purchase, plus delivery instructions.', 'Basic device and usage information — browser type, pages visited and approximate location — so the experience works on your screen.'] },
      { id: 'use', heading: '02 · How we use it', body: ['To place, prepare, deliver and support your orders, and to show accurate prices, fees and arrival estimates.', 'To improve discovery: which boards and dishes are popular helps us curate the gallery and feed.', 'To send service messages about an order. Marketing notes are only sent if you ask for them.'] },
      { id: 'sharing', heading: '03 · Who we share with', body: ['Partner kitchens receive only the order details they need to cook your meal.', 'Couriers receive the delivery address and any instructions you provided.', 'We never sell personal data. We may disclose information where required by law.'] },
      { id: 'choices', heading: '04 · Your choices', body: ['You can edit your saved boards, remove delivery addresses and clear your order history from the app at any time.', 'You can ask for a copy of your data, corrections, or deletion by writing to hello@davinucci.com.', 'Promo codes and cart contents are stored in your browser session only.'] },
      { id: 'security', heading: '05 · Security & retention', body: ['We use encrypted transport and limit access to order information to staff and partners who need it.', 'Order records are kept for up to 24 months for support and accounting, then anonymised.'] },
    ],
  },
  '/terms': {
    updated: '12 December 2026',
    summary: 'These terms cover the use of the Davinucci ordering experience. By placing an order you agree to them, along with our privacy policy.',
    sections: [
      { id: 'service', heading: '01 · The service', body: ['Davinucci is a discovery and ordering platform that connects you with independent kitchens and couriers.', 'We present menus, prices and estimated times supplied by our partners. Availability may change without notice.'] },
      { id: 'orders', heading: '02 · Orders & pricing', body: ['An order is accepted when the kitchen confirms it. Prices include applicable taxes unless stated otherwise.', 'Delivery and service fees are shown before you place an order; orders over $45 receive free delivery.', 'Promo codes are single-use per order, cannot be combined, and may be withdrawn.'] },
      { id: 'cancellations', heading: '03 · Changes & cancellations', body: ['You may cancel before the kitchen starts preparing your order for a full refund.', 'Once preparation has started, changes are at the kitchen\'s discretion.', 'If an item is unavailable we will contact you to substitute or refund it.'] },
      { id: 'accounts', heading: '04 · Conduct & content', body: ['Please provide accurate delivery details and treat couriers and kitchen staff with respect.', 'Boards and saved dishes are personal collections. Do not upload unlawful or offensive material.'] },
      { id: 'liability', heading: '05 · Liability & contact', body: ['Davinucci is not liable for indirect losses arising from delays outside our reasonable control.', 'Questions about these terms: hello@davinucci.com.'] },
    ],
  },
  '/accessibility': {
    updated: '12 December 2026',
    summary: 'Davinucci should be usable by everyone. This page describes what we support today and how to tell us where we fall short.',
    sections: [
      { id: 'commitment', heading: '01 · Our commitment', body: ['We aim to meet WCAG 2.1 AA across the ordering experience, from browsing boards to tracking a courier.', 'Accessibility is reviewed whenever we add a new page or interaction pattern.'] },
      { id: 'features', heading: '02 · What is supported', body: ['Full keyboard navigation: all cards, drawers, dialogs and buttons can be reached and operated without a mouse.', 'Visible focus styles, descriptive labels on icon-only controls, and Escape to close any overlay.', 'Reduced-motion support — animations are shortened when your system asks for it.', 'Text contrast targets at least 4.5:1 against the champagne canvas and dark surfaces.'] },
      { id: 'assistive', heading: '03 · Assistive technology', body: ['Semantic headings, buttons and landmarks are used throughout, with image alternatives on all dish photography.', 'Order progress updates are announced as text, not colour alone.'] },
      { id: 'feedback', heading: '04 · Feedback', body: ['If something gets in your way, email hello@davinucci.com with the page and what happened. We aim to reply within two business days.', 'We welcome suggestions and test with keyboard-only and screen-reader users on a regular basis.'] },
    ],
  },
}

export default function InfoPage({ route }: { route: Route }) {
  const { navigate } = useApp()
  const data = CONTENT[route] ?? CONTENT['/privacy']

  return (
    <section className="mx-auto mt-10 grid max-w-[1000px] gap-5 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit rounded-[22px] border border-white/70 bg-white/85 p-5 backdrop-blur-md lg:sticky lg:top-[176px]">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">On this page</p>
        <nav className="mt-3 space-y-1">
          {data.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="block rounded-lg px-2.5 py-2 text-[12px] text-ink/80 transition-colors hover:bg-champagne/60 hover:text-ink">{s.heading}</a>
          ))}
        </nav>
        <div className="mt-4 border-t border-line pt-4">
          <p className="text-[10.5px] text-muted">Last updated<br /><span className="font-semibold text-ink">{data.updated}</span></p>
          <button onClick={() => navigate('/contact')} className="mt-3 flex items-center gap-1 text-[11.5px] font-semibold text-gold hover:underline">Ask a question <ArrowUpRight size={12} /></button>
        </div>
      </aside>

      <article className="rounded-[22px] border border-white/70 bg-white/90 p-5 backdrop-blur-md sm:p-8">
        <p className="text-[12.5px] leading-relaxed text-ink/80">{data.summary}</p>
        <div className="mt-7 space-y-8">
          {data.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-[200px]">
              <h2 className="editorial text-[28px] leading-none text-ink sm:text-[32px]">{s.heading}</h2>
              <div className="mt-3 space-y-2.5">
                {s.body.map((p) => <p key={p} className="text-[12.5px] leading-relaxed text-muted">{p}</p>)}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap gap-2 border-t border-line pt-6">
          <button onClick={() => navigate('/privacy')} className="pill h-9 px-4 text-[11.5px]">Privacy</button>
          <button onClick={() => navigate('/terms')} className="pill h-9 px-4 text-[11.5px]">Terms</button>
          <button onClick={() => navigate('/accessibility')} className="pill h-9 px-4 text-[11.5px]">Accessibility</button>
          <button onClick={() => navigate('/contact')} className="pill h-9 border-ink bg-ink px-4 text-[11.5px] font-semibold text-champagne">Contact us</button>
        </div>
      </article>
    </section>
  )
}
