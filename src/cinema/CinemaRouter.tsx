import { useState } from 'react'
import { useApp } from '../store/AppContext'
import CinemaNav from './CinemaNav'
import TrendingScreen from './TrendingScreen'
import FeaturedScreen from './FeaturedScreen'

export default function CinemaRouter() {
  const { route } = useApp()
  const [query, setQuery] = useState('')
  return (
    <div className="cinema-root relative min-h-screen pb-8 text-champagne">
      <CinemaNav query={query} setQuery={setQuery} />
      {route === '/featured' ? <FeaturedScreen query={query} /> : <TrendingScreen query={query} />}
    </div>
  )
}
