import { useRef } from 'react'
import { useScrollEffects } from '../animations/useScrollEffects.js'
import Moments from '../components/home/Moments.jsx'
import FoodWaste from '../components/social/FoodWaste.jsx'
import Philosophy from '../components/social/Philosophy.jsx'
import Progress from '../components/social/Progress.jsx'
import SocialHero from '../components/social/SocialHero.jsx'

function SocialResponsibility() {
  const page = useRef(null)
  useScrollEffects(page)

  return (
    <div ref={page}>
      <SocialHero />
      <div className="bg-cream text-ink">
        <Philosophy />
        <FoodWaste />
      </div>
      <Progress />
      <Moments />
    </div>
  )
}

export default SocialResponsibility
