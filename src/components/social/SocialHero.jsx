import { images } from '../../data/social.js'
import Photo from '../ui/Photo.jsx'

function SocialHero() {
  return (
    <section data-hero className="relative flex h-[70svh] max-h-[40rem] min-h-[26rem] items-center justify-center overflow-hidden">
      <div data-hero-image className="absolute inset-0">
        <Photo src={images.hero} alt="" className="size-full" />
      </div>
      {/* niche porer cream section e milay jay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/10 via-70% to-cream" />

      <div data-hero-content className="relative px-5 text-center">
        <h1 data-split="hero" className="font-display text-5xl italic [text-shadow:0_2px_20px_rgb(0_0_0/0.7)] md:text-7xl">
          Social Responsibility
        </h1>
      </div>
    </section>
  )
}

export default SocialHero
