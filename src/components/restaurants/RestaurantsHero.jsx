import { heroImage } from '../../data/restaurants.js'
import Photo from '../ui/Photo.jsx'

function RestaurantsHero() {
  return (
    <section data-hero className="relative flex h-[70svh] max-h-[40rem] min-h-[26rem] items-center justify-center overflow-hidden">
      <div data-hero-image className="absolute inset-0">
        <Photo src={heroImage} alt="" className="size-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink" />

      <div data-hero-content className="relative px-5 pt-16 text-center">
        <h1 data-split="hero" className="font-display text-5xl leading-[1.1] italic md:text-7xl">
          Discover Our
          <br />
          Restaurants
        </h1>
      </div>
    </section>
  )
}

export default RestaurantsHero
