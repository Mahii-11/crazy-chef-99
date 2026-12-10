import { useEffect, useRef, useState } from 'react'
import { timeline } from '../../data/meet.js'
import Photo from '../ui/Photo.jsx'
import SliderButtons from '../ui/SliderButtons.jsx'

const last = timeline.length - 1

function Timeline() {
  const [active, setActive] = useState(0)
  const track = useRef(null)
  const { year, image, text } = timeline[active]

  // choto screen e active bochor ta majhe niye ashe (page scroll na kore)
  useEffect(() => {
    const list = track.current
    const item = list.querySelectorAll('li')[active]
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <section aria-label="Timeline" className="mx-auto max-w-6xl px-5 py-20">
      <div ref={track} data-reveal className="overflow-x-auto [scrollbar-width:none]">
        <div className="relative min-w-[44rem] py-3">
          {/* pichoner line, ar koto dur gelam tar golden line */}
          <div aria-hidden="true" className="absolute right-[7.14%] bottom-[21px] left-[7.14%] h-px bg-cream/15">
            <span
              className="block h-full origin-left bg-gold transition-transform duration-700"
              style={{ transform: `scaleX(${active / last})` }}
            />
          </div>
          <ol className="relative flex">
            {timeline.map((entry, i) => (
              <li key={entry.year} className="relative flex-1">
                <button
                  type="button"
                  aria-current={i === active ? 'step' : undefined}
                  onClick={() => setActive(i)}
                  className={`group flex w-full cursor-pointer flex-col items-center gap-3 ${i <= active ? 'text-gold' : 'text-cream/50'}`}
                >
                  <span className={`font-display italic transition-all group-hover:text-gold ${i === active ? 'text-2xl' : 'text-lg'}`}>
                    {entry.year}
                  </span>
                  <span
                    className={`size-5 rounded-full border transition-all group-hover:border-gold ${
                      i === active ? 'scale-125 border-gold bg-gold shadow-[0_0_16px_var(--color-gold)]' : 'border-gold/50 bg-ink'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* key bodlale animation abar chole */}
      <div key={year} className="mt-16 grid animate-menu-item items-center gap-10 motion-reduce:animate-none md:min-h-[26rem] md:grid-cols-2">
        <Photo src={image} alt={`Nusret Gökçe, ${year}`} className="mx-auto aspect-square w-full max-w-md" />
        <div>
          <p className="font-display mb-4 text-5xl text-gold italic">{year}</p>
          <p className="max-w-lg leading-relaxed font-light text-cream/75">{text}</p>
        </div>
      </div>

      <SliderButtons
        className="mt-10 justify-center"
        atStart={active === 0}
        atEnd={active === last}
        onSlide={(direction) => setActive((i) => Math.min(last, Math.max(0, i + direction)))}
      />
    </section>
  )
}

export default Timeline
