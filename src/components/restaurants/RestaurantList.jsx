import { useRef } from 'react'
import { useSearchParams } from 'react-router'
import { gsap, motionOK, ScrollTrigger, useGSAP } from '../../animations/gsap.js'
import { regions, restaurants } from '../../data/restaurants.js'
import RestaurantCard from './RestaurantCard.jsx'

function RestaurantList() {
  // filter URL e thake (?region=USA), tai link share ba back korle thik thake
  const [params, setParams] = useSearchParams()
  const region = regions.includes(params.get('region')) ? params.get('region') : 'All'
  const list = region === 'All' ? restaurants : restaurants.filter((r) => r.region === region)
  const scope = useRef(null)

  const select = (name) =>
    setParams(name === 'All' ? {} : { region: name }, { replace: true, preventScrollReset: true })

  // card gulo screen e ashle ekta ekta kore uthe; filter bodlale abar.
  // IntersectionObserver layout bodlaleo thik thake, tai card lukiye thake na.
  useGSAP(
    () => {
      ScrollTrigger.refresh() // page er uchchota bodleche
      if (!window.matchMedia(motionOK).matches) return

      const cards = gsap.utils.toArray('li[data-card]', scope.current)
      gsap.set(cards, { autoAlpha: 0, y: 60 })

      const observer = new IntersectionObserver((entries) => {
        const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target)
        visible.forEach((card) => observer.unobserve(card))
        if (visible.length) {
          gsap.to(visible, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out' })
        }
      })
      cards.forEach((card) => observer.observe(card))

      return () => observer.disconnect()
    },
    { scope, dependencies: [region], revertOnUpdate: true },
  )

  return (
    <section ref={scope} className="mx-auto min-h-screen max-w-6xl px-5 pb-20">
      <div className="flex gap-7 overflow-x-auto border-b border-cream/15 [scrollbar-width:none]">
        {regions.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === region}
            onClick={() => select(name)}
            className={`-mb-px shrink-0 cursor-pointer border-b-2 py-4 font-semibold tracking-wider transition-colors ${
              name === region ? 'border-gold text-gold' : 'border-transparent text-cream/60 hover:text-cream'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <ul key={region} className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((restaurant) => (
          <li key={restaurant.slug} data-card>
            <RestaurantCard {...restaurant} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default RestaurantList
