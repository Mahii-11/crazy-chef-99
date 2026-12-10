import { heroImage } from '../../data/contact.js'
import Photo from '../ui/Photo.jsx'

function ContactHero() {
  return (
    <section data-hero className="relative flex h-[70svh] max-h-[42rem] min-h-[26rem] items-end overflow-hidden">
      <div data-hero-image className="absolute inset-0">
        <Photo src={heroImage} alt="" className="size-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink" />
      {/* chobir sign jeno header logo r sathe guliye na jay */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink via-ink/70 to-transparent" />

      <div data-hero-content className="relative mx-auto w-full max-w-6xl px-5 pb-20">
        <h1 data-split="hero" className="font-display text-6xl italic md:text-8xl">
          Contact
        </h1>
      </div>
    </section>
  )
}

export default ContactHero
