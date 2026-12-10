import { useRef } from 'react'
import { dishes } from '../../data/site.js'
import Photo from '../ui/Photo.jsx'

function SignatureDishes() {
  const track = useRef(null)

  const slide = (direction) => {
    const card = track.current.firstElementChild
    track.current.scrollBy({ left: direction * (card.offsetWidth + 24) })
  }

  return (
    <section className="bg-cream py-20 text-ink">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 data-split className="max-w-md text-3xl font-semibold text-ember uppercase md:text-4xl">
            Our worldwide acclaimed signature dishes
          </h2>
          <div className="flex gap-3">
            {[
              [-1, '←', 'Previous dish'],
              [1, '→', 'Next dish'],
            ].map(([direction, icon, label]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => slide(direction)}
                className="size-12 cursor-pointer rounded-full border border-ink/30 text-lg hover:bg-ink hover:text-cream"
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        <ul ref={track} data-stagger className="mt-10 flex scroll-smooth snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none]">
          {dishes.map(({ name, text, image }, i) => (
            <li key={name} className="w-[80%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
              <Photo src={image} alt={name} className="aspect-square w-full" />
              <div className="mt-4 flex items-baseline justify-between border-b border-ink/15 pb-2">
                <h3 className="text-xl font-semibold text-ember uppercase">{name}</h3>
                <span className="font-display text-ink/40 italic">0{i + 1}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default SignatureDishes
