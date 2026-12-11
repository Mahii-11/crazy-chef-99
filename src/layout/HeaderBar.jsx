import { Link, NavLink } from 'react-router'
import Logo from '../components/ui/Logo.jsx'
import { menuLinks } from '../data/site.js'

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
  cutlery: 'M6 3v6a2 2 0 004 0V3M8 11v10M17 21V3c-2 1-3 4-3 8h3',
  bell: 'M3 18h18M5 18a7 7 0 0114 0M12 11V8M10 8h4',
}

// md theke boro screen e link gula sorasori navbar e thake
function NavLinks({ links }) {
  return (
    <ul className="hidden items-center gap-4 md:flex lg:gap-6">
      {links.map(({ label: text, to }) => (
        <li key={to}>
          <NavLink to={to} end className={`${label} drop-shadow-[0_1px_3px_rgb(0_0_0/0.9)] hover:text-gold aria-[current=page]:text-gold`}>
            {text}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

function HeaderBar({ open, onOpen }) {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 py-4">
      <div className="flex items-center gap-6 justify-self-start">
        <button
          type="button"
          onClick={onOpen}
          aria-expanded={open}
          aria-label="Menu"
          className="cursor-pointer rounded-full border border-cream/40 bg-ink/45 p-3 hover:border-gold md:hidden"
        >
          <Icon d={icons.menu} />
        </button>
        <NavLinks links={menuLinks.slice(0, 3)} />
      </div>

      {/* -my diye logo boro rakha hoy, header beshi uchu hoy na */}
      <Logo className="-my-3 h-14 md:h-20" />

      <div className="flex items-center gap-4 justify-self-end lg:gap-6">
        <NavLinks links={menuLinks.slice(3)} />
        <div className="flex rounded-full border border-cream/40 bg-ink/45">
          <NavLink to="/restaurants" aria-label="Restaurants" className={`${label} group hidden items-center gap-2 rounded-full px-4 py-2.5 hover:text-gold aria-[current=page]:bg-gold aria-[current=page]:text-ink md:flex xl:px-5`}>
            <span className="hidden xl:inline">Restaurants</span> <Icon d={icons.cutlery} />
          </NavLink>
          <Link to="/reservation" aria-label="Reservation" className={`${label} flex items-center gap-2 px-4 py-2.5 hover:text-gold xl:px-5`}>
            <span className="hidden sm:inline md:hidden lg:inline">Reservation</span> <Icon d={icons.bell} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HeaderBar
