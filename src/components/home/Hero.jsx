import { images } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import Photo from '../ui/Photo.jsx'

function Hero() {
  return (
    <section data-hero className="relative flex overflow-hidden h-svh max-h-[60rem] min-h-[36rem] items-center justify-center">
      <div data-hero-image className="absolute inset-0">
        <Photo src={images.hero} alt="" className="size-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink" />

      <div data-hero-content className="relative max-w-4xl px-5 text-center">
        <p data-hero-item className="mb-5 text-xs tracking-[0.4em] text-gold uppercase">Nusr-Et Steakhouse</p>
        <h1 data-split="hero" className="font-display text-5xl leading-[1.05] italic md:text-7xl lg:text-8xl">
          The World&rsquo;s Most Iconic Steak Experience
        </h1>
        <div data-hero-item className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/reservation">Reserve Your Place</Button>
          <Button to="/restaurants" variant="outline">
            Our Restaurants
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
