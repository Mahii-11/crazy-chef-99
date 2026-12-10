import { useRef } from 'react'
import { gsap, motionOK, useGSAP } from '../../animations/gsap.js'
import { images, initiatives } from '../../data/social.js'
import Photo from '../ui/Photo.jsx'

function Philosophy() {
  const list = useRef(null)

  // scroll er sathe laal line bhore, ar ek ek kore item jole uthe
  useGSAP(
    () => {
      gsap.matchMedia().add(motionOK, () => {
        gsap.fromTo(
          '[data-line]',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 75%', end: 'bottom 60%', scrub: true } },
        )
        gsap.utils.toArray('li', list.current).forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0.25, x: 24 },
            { opacity: 1, x: 0, ease: 'none', scrollTrigger: { trigger: item, start: 'top 85%', end: 'top 65%', scrub: true } },
          )
        })
      })
    },
    { scope: list },
  )

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-16">
      <div data-curtain className="rounded border border-gold p-1">
        <Photo src={images.portrait} alt="Nusret Gökçe" className="aspect-[33/40] w-full rounded" />
      </div>

      <div>
        <h2 data-split className="text-3xl font-semibold text-ember uppercase md:text-4xl">
          Our Philosophy
        </h2>
        <p data-reveal className="mt-5 leading-relaxed text-ink/75">
          Culture, colour, religion, language: our vision reaches far beyond them. We see the same
          light in everyone, and through the events we have held since day one, we share love and joy.
        </p>

        <div ref={list} className="relative mt-10">
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-6 w-0.5 bg-ember/15">
            <div data-line className="size-full origin-top bg-ember" />
          </div>
          <ol className="space-y-10">
            {initiatives.map(({ title, text }, i) => (
              <li key={title} className="relative flex gap-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-ember text-sm font-semibold text-cream">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-semibold tracking-wide text-ember uppercase">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Philosophy
