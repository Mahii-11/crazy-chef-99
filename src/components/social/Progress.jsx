import { images, progress } from '../../data/social.js'

function Progress() {
  return (
    <section className="relative overflow-hidden text-cream">
      <div data-parallax className="absolute inset-0">
        <img src={images.forest} alt="" className="size-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/60 to-ink" />

      <div className="relative mx-auto max-w-5xl px-5 py-24 text-center">
        <h2 data-split className="text-3xl font-semibold uppercase [text-shadow:0_2px_12px_rgb(0_0_0/0.8)] md:text-4xl">
          2022 and 2023
          <br />
          Our Progress
        </h2>

        <ul data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {progress.map(({ quarter, bread, bone }) => (
            <li key={quarter} className="rounded-lg border border-white/20 bg-ink/40 p-6 backdrop-blur-sm">
              <h3 className="font-display text-3xl text-gold italic">{quarter}</h3>
              <p className="mt-3 text-sm">{bread} of bread</p>
              <p className="text-sm text-cream/70">{bone} of bone</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Progress
