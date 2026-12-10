import { locations, stats } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import WorldMap from './WorldMap.jsx'

function WorldPresence() {
  return (
    <section className="bg-cream px-5 py-24 text-ink">
      <div className="mx-auto max-w-5xl text-center">
        <h2 data-split className="mx-auto max-w-2xl text-4xl font-semibold text-ember uppercase md:text-5xl">
          We are waiting to welcome you around the world
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-xl leading-relaxed text-ink/70">
          A meeting point for people who value taste, with more than 20 locations across 8
          countries.
        </p>
        <Button to="/restaurants" variant="dark" className="mt-8">
          All Restaurants
        </Button>

        <dl data-reveal className="mt-16 grid grid-cols-3 divide-x divide-ink/15 border-y border-ink/15 py-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse px-2">
              <dt className="mt-1 text-xs tracking-widest uppercase">{label}</dt>
              <dd data-count={value} className="font-display text-5xl text-ember md:text-7xl">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <WorldMap />
        </div>

        <ul data-stagger className="mt-8 flex flex-wrap justify-center gap-2">
          {locations.map(({ name }) => (
            <li key={name} className="rounded-full border border-ink/15 px-4 py-1.5 text-sm">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default WorldPresence
