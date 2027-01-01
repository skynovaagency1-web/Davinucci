import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { dishes, type Dish } from '../data/dishes'
import { VALID_ROUTES } from '../pages/pages'

export interface CartLine {
  key: string
  dishId: string
  quantity: number
  unitPrice: number
  selections: string[]
  instructions: string
}

export type Fulfillment = 'delivery' | 'pickup'
export type Route =
  | '/' | '/gallery' | '/trending' | '/featured' | '/menu' | '/boards' | '/kitchens' | '/atelier'
  | '/contact' | '/orders' | '/privacy' | '/terms' | '/accessibility'

interface AppState {
  route: Route
  navigate: (r: Route, opts?: { hash?: string }) => void
  query: string
  setQuery: (v: string) => void
  category: string
  setCategory: (v: string) => void
  activeBoard: string | null
  setActiveBoard: (v: string | null) => void
  saved: string[]
  toggleSave: (id: string) => void
  cart: CartLine[]
  addToCart: (dish: Dish, unitPrice: number, quantity: number, selections: string[], instructions: string) => void
  quickAdd: (dish: Dish) => void
  setLineQuantity: (key: string, quantity: number) => void
  clearCart: () => void
  cartCount: number
  subtotal: number
  deliveryFee: number
  serviceFee: number
  discount: number
  total: number
  fulfillment: Fulfillment
  setFulfillment: (v: Fulfillment) => void
  promo: string
  setPromo: (v: string) => void
  appliedPromo: string | null
  applyPromo: () => boolean
  removePromo: () => void
  promoError: string
  modalDish: Dish | null
  openModal: (dish: Dish) => void
  closeModal: () => void
  cartOpen: boolean
  setCartOpen: (v: boolean) => void
  boardsOpen: boolean
  setBoardsOpen: (v: boolean) => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  addressOpen: boolean
  setAddressOpen: (v: boolean) => void
  address: string
  setAddress: (v: string) => void
  deliveryTime: string
  setDeliveryTime: (v: string) => void
  toast: string | null
  notify: (v: string) => void
  orderStage: number | null
  placeOrder: () => void
  advanceOrder: () => void
  resetOrder: () => void
  orderTotal: number
  orderCount: number
}

const AppContext = createContext<AppState | null>(null)

export const PROMOS: Record<string, { kind: 'percent' | 'shipping'; label: string }> = {
  DAVI10: { kind: 'percent', label: '10% off your order' },
  FREESHIP: { kind: 'shipping', label: 'Delivery fee waived' },
  FIRSTBITE: { kind: 'percent', label: '10% off your order' },
}

export function AppProvider({ children }: { children: ReactNode }) {
  const readHash = (): Route => {
    const raw = window.location.hash.replace(/^#/, '').split('?')[0] || '/'
    return (VALID_ROUTES as readonly string[]).includes(raw) ? (raw as Route) : '/'
  }
  const [route, setRoute] = useState<Route>(readHash)
  const navigate = useCallback((r: Route, opts?: { hash?: string }) => {
    const next = `#${r}${opts?.hash ? `?to=${opts.hash.replace('#', '')}` : ''}`
    if (window.location.hash !== next) window.location.hash = next
    setRoute(r)
    setModalDish(null)
    setCartOpen(false)
    setBoardsOpen(false)
    setMenuOpen(false)
    setAddressOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (opts?.hash) {
      setTimeout(() => document.getElementById(opts.hash!.replace('#', ''))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
    }
  }, [])

  useEffect(() => {
    const onHash = () => {
      setRoute(readHash())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [activeBoard, setActiveBoard] = useState<string | null>(null)
  const [saved, setSaved] = useState<string[]>(['d06', 'd08', 'd18'])
  const [cart, setCart] = useState<CartLine[]>([])
  const [fulfillment, setFulfillment] = useState<Fulfillment>('delivery')
  const [promo, setPromo] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)
  const [promoError, setPromoError] = useState('')
  const [modalDish, setModalDish] = useState<Dish | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [boardsOpen, setBoardsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [addressOpen, setAddressOpen] = useState(false)
  const [address, setAddress] = useState('Current Location · Kololo')
  const [deliveryTime, setDeliveryTime] = useState('Deliver now')
  const [toast, setToast] = useState<string | null>(null)
  const [orderStage, setOrderStage] = useState<number | null>(null)
  const [orderTotal, setOrderTotal] = useState(0)
  const [orderCount, setOrderCount] = useState(0)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const notify = useCallback((v: string) => {
    setToast(v)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const toggleSave = useCallback(
    (id: string) => {
      setSaved((prev) => {
        const has = prev.includes(id)
        notify(has ? 'Removed from your boards' : 'Saved to your craving boards')
        return has ? prev.filter((s) => s !== id) : [...prev, id]
      })
    },
    [notify],
  )

  const addToCart = useCallback(
    (dish: Dish, unitPrice: number, quantity: number, selections: string[], instructions: string) => {
      const key = `${dish.id}|${[...selections].sort().join(',')}|${instructions.trim()}`
      setCart((prev) => {
        const existing = prev.find((l) => l.key === key)
        if (existing) {
          return prev.map((l) => (l.key === key ? { ...l, quantity: l.quantity + quantity } : l))
        }
        return [...prev, { key, dishId: dish.id, quantity, unitPrice, selections, instructions }]
      })
      notify(`${dish.name} added to your order`)
    },
    [notify],
  )

  const quickAdd = useCallback(
    (dish: Dish) => {
      const key = `${dish.id}|quick|`
      setCart((prev) => {
        const existing = prev.find((l) => l.key === key)
        if (existing) return prev.map((l) => (l.key === key ? { ...l, quantity: l.quantity + 1 } : l))
        return [...prev, { key, dishId: dish.id, quantity: 1, unitPrice: dish.price, selections: [], instructions: '' }]
      })
      notify(`${dish.name} added to your order`)
    },
    [notify],
  )

  const setLineQuantity = useCallback((key: string, quantity: number) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, quantity } : l)),
    )
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const subtotal = useMemo(
    () => cart.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0),
    [cart],
  )
  const cartCount = useMemo(() => cart.reduce((sum, l) => sum + l.quantity, 0), [cart])
  const baseDelivery = fulfillment === 'pickup' ? 0 : 2.99
  const promoInfo = appliedPromo ? PROMOS[appliedPromo] : null
  const deliveryFee =
    subtotal >= 45 || promoInfo?.kind === 'shipping' ? 0 : baseDelivery
  const serviceFee = Math.round(subtotal * 0.06 * 100) / 100
  const discount = promoInfo?.kind === 'percent' ? Math.round(subtotal * 0.1 * 100) / 100 : 0
  const total = Math.max(0, Math.round((subtotal + deliveryFee + serviceFee - discount) * 100) / 100)

  const applyPromo = useCallback(() => {
    const code = promo.trim().toUpperCase()
    if (!PROMOS[code]) {
      setPromoError('That code isn’t valid. Try DAVI10')
      return false
    }
    setAppliedPromo(code)
    setPromoError('')
    notify(`${code} applied`)
    return true
  }, [promo, notify])

  const removePromo = useCallback(() => {
    setAppliedPromo(null)
    setPromo('')
    setPromoError('')
  }, [])

  const placeOrder = useCallback(() => {
    if (!cart.length) return
    setOrderTotal(total)
    setOrderCount(cartCount)
    setOrderStage(0)
    setCart([])
    setAppliedPromo(null)
    setPromo('')
    setCartOpen(true)
  }, [cart.length, cartCount, total])

  const advanceOrder = useCallback(() => setOrderStage((s) => (s === null ? null : Math.min(3, s + 1))), [])
  const resetOrder = useCallback(() => setOrderStage(null), [])

  useEffect(() => {
    if (orderStage === null || orderStage >= 3) return
    const timer = setTimeout(() => setOrderStage((s) => (s === null ? null : Math.min(3, s + 1))), 7000)
    return () => clearTimeout(timer)
  }, [orderStage])

  const value: AppState = {
    route, navigate, query, setQuery, category, setCategory, activeBoard, setActiveBoard,
    saved, toggleSave, cart, addToCart, quickAdd, setLineQuantity, clearCart,
    cartCount, subtotal, deliveryFee, serviceFee, discount, total,
    fulfillment, setFulfillment, promo, setPromo, appliedPromo, applyPromo, removePromo, promoError,
    modalDish, openModal: setModalDish, closeModal: () => setModalDish(null),
    cartOpen, setCartOpen, boardsOpen, setBoardsOpen, menuOpen, setMenuOpen, addressOpen, setAddressOpen,
    address, setAddress, deliveryTime, setDeliveryTime,
    toast, notify, orderStage, placeOrder, advanceOrder, resetOrder, orderTotal, orderCount,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}

export const allDishes = dishes
