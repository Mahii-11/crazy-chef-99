import { useRef } from 'react'
import { useScrollEffects } from '../animations/useScrollEffects.js'
import ContactHero from '../components/contact/ContactHero.jsx'
import HeadOffice from '../components/contact/HeadOffice.jsx'
import Moments from '../components/home/Moments.jsx'

function Contact() {
  const page = useRef(null)
  useScrollEffects(page)

  return (
    <div ref={page}>
      <ContactHero />
      <HeadOffice />
      <Moments />
    </div>
  )
}

export default Contact
