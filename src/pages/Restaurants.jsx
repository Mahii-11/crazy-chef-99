import { useRef } from 'react'
import { useScrollEffects } from '../animations/useScrollEffects.js'
import Moments from '../components/home/Moments.jsx'
import RestaurantList from '../components/restaurants/RestaurantList.jsx'
import RestaurantsHero from '../components/restaurants/RestaurantsHero.jsx'

function Restaurants() {
  const page = useRef(null)
  useScrollEffects(page)

  return (
    <div ref={page}>
      <RestaurantsHero />
      <RestaurantList />
      <Moments />
    </div>
  )
}

export default Restaurants
