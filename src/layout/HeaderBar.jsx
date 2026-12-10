import { Link, NavLink } from 'react-router'
import Logo from '../components/ui/Logo.jsx'

// Navbar ar menu panel duitai ei ek bar use kore, tai button gula nore na.
const label = 'text-xs font-bold tracking-wider uppercase'

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2 text-gold group-aria-[current=page]:text-ink">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const icons = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M5 5l14 14M19 5L5 19',
  cutlery: 'M6 3v6a2 2 0 004 0V3M8 11v10M17 21V3c-2 1-3 4-3 8h3',
  bell: 'M3 18h18M5 18a7 7 0 0114 0M12 11V8M10 8h4',
}

function HeaderBar({ open, onToggle, onNavigate }) {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 py-4">
      <div className="flex items-center gap-6 justify-self-start">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className={`${label} flex cursor-pointer items-center gap-2 rounded-full border border-cream/40 bg-ink/45 px-5 py-2.5 hover:border-gold`}
        >
          <Icon d={open ? icons.close : icons.menu} />
          {open ? 'Close' : 'Menu'}
        </button>
        <span className={`${label} hidden drop-shadow-[0_1px_3px_rgb(0_0_0/0.9)] sm:block`}>EN</span>
      </div>

      <Logo className="text-4xl [text-shadow:0_1px_3px_rgb(0_0_0/0.9),0_0_16px_rgb(0_0_0/0.6)] md:text-5xl" />

      <div className="flex justify-self-end rounded-full border border-cream/40 bg-ink/45">
        <NavLink to="/restaurants" onClick={onNavigate} className={`${label} group hidden items-center gap-2 rounded-full px-5 py-2.5 hover:text-gold aria-[current=page]:bg-gold aria-[current=page]:text-ink md:flex`}>
          Restaurants <Icon d={icons.cutlery} />
        </NavLink>
        <Link to="/reservation" onClick={onNavigate} aria-label="Reservation" className={`${label} flex items-center gap-2 px-4 py-2.5 hover:text-gold sm:px-5`}>
          <span className="hidden sm:inline">Reservation</span> <Icon d={icons.bell} />
        </Link>
      </div>
    </div>
  )
}

export default HeaderBar
