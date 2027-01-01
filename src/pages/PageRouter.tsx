import { useApp } from '../store/AppContext'
import PageChrome from './PageChrome'
import GalleryPage from './GalleryPage'
import MenuPage from './MenuPage'
import BoardsPage from './BoardsPage'
import KitchensPage from './KitchensPage'
import ContactPage from './ContactPage'
import OrdersPage from './OrdersPage'
import AtelierPage from './AtelierPage'
import InfoPage from './InfoPage'

export default function PageRouter() {
  const { route } = useApp()

  const content = (() => {
    switch (route) {
      case '/gallery': return <GalleryPage />
      case '/menu': return <MenuPage />
      case '/boards': return <BoardsPage />
      case '/kitchens': return <KitchensPage />
      case '/contact': return <ContactPage />
      case '/orders': return <OrdersPage />
      case '/atelier': return <AtelierPage />
      case '/privacy':
      case '/terms':
      case '/accessibility': return <InfoPage route={route} />
      default: return <GalleryPage />
    }
  })()

  return <PageChrome key={route}>{content}</PageChrome>
}
