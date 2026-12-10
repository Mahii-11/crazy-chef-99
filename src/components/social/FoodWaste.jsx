import { wasteStats } from '../../data/social.js'

function FoodWaste() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 text-center">
      <h2 data-split className="text-3xl font-semibold text-ember uppercase md:text-4xl">
        Food Waste Prevention
      </h2>
      <p data-reveal className="mx-auto mt-5 max-w-xl leading-relaxed text-ink/75">
        During 2022 and 2023, 41.8 tons of bread and 3.8 tons of bones were sent to dog shelters.
      </p>

      <ul data-stagger className="mt-12 grid gap-10 sm:grid-cols-2 sm:divide-x sm:divide-ink/15">
        {wasteStats.map(({ value, label, text }) => (
          <li key={label} className="px-4">
            <p className="font-display text-5xl text-ember uppercase md:text-6xl">
              <span data-count={value}>{value}</span> tons
            </p>
            <p className="mt-3 text-sm font-semibold tracking-widest uppercase">{label}</p>
            <p className="mt-1 text-sm text-ink/70">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FoodWaste
