import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import Logo from '../components/ui/Logo.jsx'
import { menuLinks } from '../data/site.js'

// Phone er jonno bam pash theke drawer.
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

  // phone ghuriye screen boro hole drawer ar dorkar nai
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onChange = () => desktop.matches && onClose()
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [onClose])

  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      // browser nije bondho kore dile (Esc duibar) state o milay
      onClose={() => !dialog.current.open && onClose()}
      onAnimationEnd={(e) => e.animationName === 'drawer-out' && onClose()}
      // drawer er baire (kalo jaygay) click korle bondho hoy
      onClick={(e) => e.target === dialog.current && close()}
      className={`m-0 h-dvh max-h-dvh w-72 max-w-[80vw] overflow-y-auto bg-[#1b1b1b] text-cream backdrop:bg-black/80 motion-reduce:[animation-duration:1ms] ${
        closing ? 'animate-drawer-out backdrop:animate-fade-out' : 'animate-drawer-in backdrop:animate-fade-in'
      }`}
    >
      {/* vitorer div puro jayga jure, tai drawer er vitore click korle bondho hoy na */}
      <div className="flex min-h-full flex-col gap-10 p-5">
        <div className="flex items-center justify-between">
          <div onClick={close}>
            <Logo className="h-16" />
          </div>
          <button type="button" onClick={close} aria-label="Close menu" className="cursor-pointer rounded-full border border-cream/40 p-3 hover:border-gold">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2 text-gold">
              <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <ul className="space-y-5">
          {menuLinks.map(({ label, to }, i) => (
            <li
              key={to}
              className="animate-menu-item motion-reduce:animate-none"
              style={{ animationDelay: `${0.15 + i * 0.05}s` }}
            >
              <NavLink
                to={to}
                end
                onClick={close}
                className={({ isActive }) =>
                  `inline-block text-base font-semibold tracking-wide uppercase transition hover:translate-x-1 hover:text-gold ${isActive ? 'text-gold' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}

export default MenuOverlay
