import { Link } from 'react-router'
import { office } from '../../data/contact.js'

const icons = {
  pin: 'M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.800 7 12 7 12zM12 11.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z',
  phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  bell: 'M3 18h18M5 18a7 7 0 0114 0M12 11V8M10 8h4',
}

function Row({ icon, children }) {
  return (
    <li className="flex items-start gap-5 border-b border-cream/10 py-6">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/50">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-gold stroke-[1.6]">
          <path d={icons[icon]} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="min-w-0 self-center text-lg font-light break-words">{children}</div>
    </li>
  )
}

function HeadOffice() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address.join(' '))}`

  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <h2 data-split className="text-2xl font-semibold tracking-widest uppercase">
        Head Office
      </h2>

      <address className="mt-6 max-w-2xl not-italic">
        <ul data-stagger>
          <Row icon="pin">
            <a href={map} target="_blank" rel="noreferrer" className="hover:text-gold">
              {office.address[0]}
              <br />
              {office.address[1]}
            </a>
          </Row>
          <Row icon="phone">
            <a href={`tel:${office.phone.replace(/[^+\d]/g, '')}`} className="hover:text-gold">
              {office.phone}
            </a>
          </Row>
          <Row icon="mail">
            <a href={`mailto:${office.email}`} className="hover:text-gold">
              {office.email}
            </a>
          </Row>
          <Row icon="bell">
            For reservations, please{' '}
            <Link to="/reservation" className="border-b border-gold font-semibold text-gold hover:text-cream">
              click here
            </Link>
            .
          </Row>
        </ul>
      </address>
    </section>
  )
}

export default HeadOffice
