import { images } from '../../data/site.js'
import Eyebrow from '../ui/Eyebrow.jsx'
import Photo from '../ui/Photo.jsx'

function Experience() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2 md:gap-20">
      <div data-curtain className="self-start rounded-t-full border border-gold/40 p-3">
        <Photo src={images.chef} alt="Chef Nusret" className="aspect-[3/4] w-full rounded-t-full" />
      </div>

      <div className="flex flex-col justify-center">
        <div data-reveal>
          <Eyebrow>The Nusr-Et Experience</Eyebrow>
        </div>
        <h2 data-split className="text-4xl font-semibold uppercase md:text-5xl">
          A spectacular meat feast for all your senses
        </h2>
        <p data-reveal className="mt-6 max-w-md leading-relaxed font-light text-cream/70">
          A distinguished menu, rich aromas and a lively room. Dinner here is part cooking, part
          show, and made to be remembered.
        </p>
        <video
          data-curtain
          src={images.experienceVideo}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Inside a Nusr-Et kitchen"
          className="mt-10 aspect-[9/16] w-full max-w-72 border border-gold/40 object-cover"
        />
      </div>
    </section>
  )
}

export default Experience
