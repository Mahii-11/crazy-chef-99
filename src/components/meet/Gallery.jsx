import { useRef } from 'react'
import { gallery } from '../../data/meet.js'
import SliderButtons from '../ui/SliderButtons.jsx'

function Gallery() {
  const track = useRef(null)

  const slide = (direction) => {
    const card = track.current.firstElementChild
    track.current.scrollBy({ left: direction * (card.offsetWidth + 24) })
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 data-split className="text-3xl font-semibold uppercase md:text-4xl">
        Gallery
      </h2>

      <ul ref={track} data-stagger className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth [scrollbar-width:none]">
        {gallery.map((src, i) => (
          <li key={src} className="w-[85%] shrink-0 snap-start sm:w-[55%] lg:w-[40%]">
            <div className="group aspect-square overflow-hidden rounded bg-gradient-to-r from-[#7d6527] to-[#9c8a5c]">
              <img
                src={src}
                alt={`Nusret Gökçe, photo ${i + 1}`}
                loading="lazy"
                className="size-full object-contain transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </li>
        ))}
      </ul>

      <SliderButtons className="mt-8 justify-end" onSlide={slide} />
    </section>
  )
}

export default Gallery
