import { Link } from 'react-router'
import Logo from '../components/ui/Logo.jsx'
import { corporateLinks, menuLinks, socialLinks } from '../data/site.js'

const heading = 'mb-4 text-xs font-semibold tracking-widest text-gold uppercase'

function LinkColumn({ title, links }) {
  return (
    <div>
      <h2 className={heading}>{title}</h2>
      <ul className="space-y-2 text-sm text-cream/60">
        {links.map(({ label, to, href }) => (
          <li key={label}>
            {to ? (
              <Link to={to} className="hover:text-cream">
                {label}
              </Link>
            ) : (
              <a href={href} target="_blank" rel="noreferrer" className="hover:text-cream">
                {label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <>
      <Link to="/reservation" className="block bg-ember py-5 text-center text-lg font-semibold tracking-[0.3em] uppercase hover:bg-ember/85">
        Make a Reservation ◆ Rezervasyon Yapın
      </Link>
      <footer className="mx-auto w-full max-w-6xl px-5 py-16">
        <div className="grid gap-10 sm:grid-cols-3">
          <LinkColumn title="Menu" links={menuLinks} />
          <LinkColumn title="Corporate" links={corporateLinks} />
          <LinkColumn title="Social Media" links={socialLinks} />
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-8">
          <p className="text-xs text-cream/50">&copy; {new Date().getFullYear()} Nusr-Et. All Rights Reserved.</p>
          <Logo />
        </div>
      </footer>
    </>
  )
}

export default Footer
