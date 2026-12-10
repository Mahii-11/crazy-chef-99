import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { corporateLinks, images, menuLinks } from '../data/site.js'
import HeaderBar from './HeaderBar.jsx'

const social = corporateLinks.find((link) => link.to === '/social-responsibility')
// Bam column e 5 ta, dan column e 4 ta.
const links = [...menuLinks.slice(0, 4), social, ...menuLinks.slice(4)]

// <dialog> nijei Esc, focus ar background lock samlay.
function MenuOverlay({ onClose }) {
  const dialog = useRef(null)
  const [closing, setClosing] = useState(false)
  // age bondho howar animation chole, tarpor menu soray
  const close = () => setClosing(true)

  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      // browser nije bondho kore dile (Esc duibar) state o milay
      onClose={() => !dialog.current.open && onClose()}
      onAnimationEnd={(e) => e.animationName === 'menu-up' && onClose()}
      // panel er baire (kalo jaygay) click korle bondho hoy
      onClick={(e) => e.target === dialog.current && close()}
      className={`m-0 max-h-dvh w-full max-w-none overflow-y-auto bg-[#1b1b1b] text-cream backdrop:bg-black/80 motion-reduce:[animation-duration:1ms] ${
        closing ? 'animate-menu-up backdrop:animate-fade-out' : 'animate-menu-down backdrop:animate-fade-in'
      }`}
    >
      <HeaderBar open onToggle={close} onNavigate={close} />

      <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 pt-6 pb-14 lg:grid-cols-[1fr_24rem]">
        <ul className="grid content-start gap-x-8 gap-y-4 md:grid-flow-col md:grid-cols-2 md:grid-rows-5">
          {links.map(({ label, to }, i) => (
            <li
              key={to}
              className="animate-menu-item motion-reduce:animate-none"
              style={{ animationDelay: `${0.2 + i * 0.05}s` }}
            >
              <NavLink
                to={to}
                end
                onClick={close}
                className={({ isActive }) =>
                  `inline-block text-sm font-semibold tracking-wide uppercase transition hover:translate-x-1 hover:text-gold md:text-base ${isActive ? 'text-gold' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <img
          src={images.hero}
          alt=""
          className="hidden aspect-[3/2] w-full animate-menu-item object-cover grayscale [animation-delay:0.35s] motion-reduce:animate-none lg:block"
        />
      </div>
    </dialog>
  )
}

export default MenuOverlay
