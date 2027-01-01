import type { Route } from '../store/AppContext'

export const VALID_ROUTES: Route[] = [
  '/', '/gallery', '/trending', '/featured', '/menu', '/boards', '/kitchens',
  '/atelier', '/contact', '/orders', '/privacy', '/terms', '/accessibility',
]

export interface PageMeta {
  route: Route
  label: string
  eyebrow: string
  title: string
  intro: string
  group: 'Main' | 'Company' | 'Legal'
}

export const PAGES: PageMeta[] = [
  { route: '/', label: 'Discover', eyebrow: 'The discovery feed', title: 'Something worth craving', intro: 'A visual little corner of the internet for your next meal.', group: 'Main' },
  { route: '/gallery', label: 'The Gallery', eyebrow: 'Cover flow', title: 'The Gallery', intro: 'A curated exhibition of signature dishes, one plate at a time.', group: 'Main' },
  { route: '/trending', label: 'Trending', eyebrow: 'Davinucci tv', title: 'Trending', intro: 'A cinematic shelf of the dishes everyone is ordering right now.', group: 'Main' },
  { route: '/featured', label: 'Your Video', eyebrow: 'Davinucci tv', title: 'Your video', intro: 'One plate, centre stage — with the full collection just behind it.', group: 'Main' },
  { route: '/menu', label: 'Full Menu', eyebrow: 'À la carte', title: 'The Full Menu', intro: 'Every dish, organised by craving. Add anything in a single tap.', group: 'Main' },
  { route: '/boards', label: 'Craving Boards', eyebrow: 'Collections', title: 'Craving Boards', intro: 'Save what makes you hungry. Come back to it whenever the mood returns.', group: 'Main' },
  { route: '/kitchens', label: 'Kitchens', eyebrow: 'Our partners', title: 'The Kitchens', intro: 'Six independent kitchens, each with a point of view worth tasting.', group: 'Main' },
  { route: '/orders', label: 'Your Orders', eyebrow: 'Live tracking', title: 'Your Orders', intro: 'Follow your order from the pass to your door.', group: 'Main' },
  { route: '/atelier', label: 'The Atelier', eyebrow: 'Our story', title: 'The Atelier', intro: 'Good food, found by feeling. Delivered with the care of a fine atelier.', group: 'Company' },
  { route: '/contact', label: 'Contact', eyebrow: 'Say hello', title: 'Say Hello', intro: 'Questions, partnerships, or a craving you cannot name — we read everything.', group: 'Company' },
  { route: '/privacy', label: 'Privacy', eyebrow: 'Policies', title: 'Privacy Policy', intro: 'How Davinucci handles your information.', group: 'Legal' },
  { route: '/terms', label: 'Terms', eyebrow: 'Policies', title: 'Terms of Service', intro: 'The details of using Davinucci.', group: 'Legal' },
  { route: '/accessibility', label: 'Accessibility', eyebrow: 'Policies', title: 'Accessibility', intro: 'Our commitment to a usable experience for everyone.', group: 'Legal' },
]

export const pageMeta = (r: Route) => PAGES.find((p) => p.route === r) ?? PAGES[0]
export const pageIndex = (r: Route) => Math.max(0, PAGES.findIndex((p) => p.route === r))
