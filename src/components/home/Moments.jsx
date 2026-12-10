import { moments, socialLinks } from '../../data/site.js'
import Eyebrow from '../ui/Eyebrow.jsx'
import Marquee from '../ui/Marquee.jsx'
import Photo from '../ui/Photo.jsx'

const instagram = socialLinks[0].href

function Moments() {
  return (
    <section className="overflow-hidden pb-24 text-center">
      <Marquee
        text="We are Nusr-Et"
        className="font-display -mx-4 -rotate-2 py-4 text-6xl text-cream/10 italic md:text-8xl"
      />

      <div className="mx-auto mt-16 max-w-6xl px-5">
        <Eyebrow>We are Nusr-Et</Eyebrow>
        <h2 data-split className="text-3xl font-semibold uppercase md:text-4xl">
          Don&rsquo;t miss Nusr-Et moments
        </h2>
        <a href={instagram} target="_blank" rel="noreferrer" className="mt-4 inline-block tracking-widest text-gold hover:underline">
          @WEARENUSRET
        </a>

        <ul data-stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {moments.map((src, i) => (
            <li key={i} className="even:md:mt-10">
              <a href={instagram} target="_blank" rel="noreferrer" className="block hover:opacity-80">
                <Photo src={src} alt={`Moment ${i + 1}`} className="aspect-[3/5] w-full rounded-lg" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Moments
