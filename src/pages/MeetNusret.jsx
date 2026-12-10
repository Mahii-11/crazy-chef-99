import { useRef } from 'react'
import { useScrollEffects } from '../animations/useScrollEffects.js'
import Moments from '../components/home/Moments.jsx'
import Gallery from '../components/meet/Gallery.jsx'
import MeetHero from '../components/meet/MeetHero.jsx'
import Quote from '../components/meet/Quote.jsx'
import Timeline from '../components/meet/Timeline.jsx'
import Marquee from '../components/ui/Marquee.jsx'

function MeetNusret() {
  const page = useRef(null)
  useScrollEffects(page)

  return (
    <div ref={page}>
      <MeetHero />
      <Quote />
      <div className="overflow-hidden">
        <Marquee
          text="An innovative chef · An unstoppable force"
          repeat={2}
          className="font-display -mx-4 -rotate-2 py-8 text-6xl text-cream/10 italic md:text-8xl"
        />
      </div>
      <Timeline />
      <Gallery />
      <Moments />
    </div>
  )
}

export default MeetNusret
