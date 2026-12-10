import { useRef } from 'react'
import { useScrollEffects } from '../animations/useScrollEffects.js'
import Events from '../components/home/Events.jsx'
import Experience from '../components/home/Experience.jsx'
import Hero from '../components/home/Hero.jsx'
import Moments from '../components/home/Moments.jsx'
import NeonBanner from '../components/home/NeonBanner.jsx'
import SignatureDishes from '../components/home/SignatureDishes.jsx'
import SignatureIntro from '../components/home/SignatureIntro.jsx'

function Home() {
  const page = useRef(null)
  useScrollEffects(page)

  return (
    <div ref={page}>
      <Hero />
      <Experience />
      <NeonBanner />
      <SignatureIntro />
      <SignatureDishes />
      <Events />
      <Moments />
    </div>
  )
}

export default Home
