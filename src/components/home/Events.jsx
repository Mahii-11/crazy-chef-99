import { images } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import Eyebrow from '../ui/Eyebrow.jsx'
import Photo from '../ui/Photo.jsx'

function Events() {
  return (
    <section className="overflow-x-clip bg-ink">
      <div className="h-[22rem] overflow-hidden md:h-[32rem]">
        <div data-parallax className="size-full">
          <Photo src={images.interior} alt="Restaurant interior" className="size-full" />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <div data-reveal>
            <Eyebrow>Events</Eyebrow>
          </div>
          <h2 data-split className="text-3xl font-semibold uppercase md:text-4xl">
            Atmosphere that turns every moment into a special experience
          </h2>
          <p data-reveal className="mt-6 max-w-md leading-relaxed font-light text-cream/70">
            Private celebrations and corporate gatherings, with distinctive food, attentive service
            and a room people remember.
          </p>
          <Button to="/restaurants" variant="outline" className="mt-8">
            Plan Your Event
          </Button>
        </div>

        <div data-reveal className="relative mx-auto aspect-square w-full max-w-sm md:-mt-44">
          <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow rounded-full bg-ink motion-reduce:animate-none" aria-hidden="true">
            <path id="ring" fill="none" d="M100,100 m-87,0 a87,87 0 1,1 174,0 a87,87 0 1,1 -174,0" />
            <text className="fill-gold text-[11px] font-semibold tracking-widest">
              <textPath href="#ring" textLength="540">
                PLAN YOUR EVENT ◆ ETKİNLİK PLANLAYIN ◆ PLAN YOUR EVENT ◆
              </textPath>
            </text>
          </svg>
          <Photo src={images.eventCircle} alt="Event dinner" className="absolute inset-[13%] size-[74%] rounded-full" />
        </div>
      </div>
    </section>
  )
}

export default Events
