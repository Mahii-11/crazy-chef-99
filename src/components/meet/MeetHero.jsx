import { heroImage } from '../../data/meet.js'

function MeetHero() {
  return (
    <section data-hero className="relative flex h-svh max-h-[52rem] min-h-[32rem] items-center justify-center overflow-hidden">
      <div data-hero-image className="absolute inset-0">
        <img src={heroImage} alt="Nusret Gökçe" className="size-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />

      <div data-hero-content className="relative px-5 pt-24 text-center">
        <h1
          data-split="hero"
          className="font-display text-5xl leading-[1.1] italic [text-shadow:0_4px_24px_rgb(0_0_0/0.9)] md:text-7xl"
        >
          Meet Nusret Gökçe
          <br />
          The Iconic &ldquo;Saltbae&rdquo;
        </h1>
      </div>
    </section>
  )
}

export default MeetHero
