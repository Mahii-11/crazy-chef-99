import { useEffect, useState } from 'react'
import HeaderBar from './HeaderBar.jsx'
import MenuOverlay from './MenuOverlay.jsx'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // upore thakle shocchho, scroll korle kalo background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-20 transition-colors duration-300 ${
          // kacher moto: halka rong + blur. bg-ink/10 ar blur komale aro shocchho
          scrolled ? 'border-b border-white/25 bg-ink/10 shadow-lg backdrop-blur-[6px] backdrop-saturate-150' : ''
        }`}
      >
        <nav>
          <HeaderBar open={false} onToggle={() => setOpen(true)} />
        </nav>
      </header>
      {open && <MenuOverlay onClose={() => setOpen(false)} />}
    </>
  )
}

export default Navbar
