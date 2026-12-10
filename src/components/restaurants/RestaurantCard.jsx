import { Link } from 'react-router'
import Photo from '../ui/Photo.jsx'

const action = 'border-b border-gold pb-0.5 text-xs font-bold tracking-wider text-gold uppercase hover:border-cream hover:text-cream'

function RestaurantCard({ slug, city, country, image, events }) {
  return (
    <article className="group">
      <Link to={`/restaurants/${slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded border border-gold/50 transition-colors group-hover:border-gold">
        <Photo src={image} alt={`Nusr-Et ${city}`} className="aspect-[8/7] w-full transition-transform duration-700 group-hover:scale-110" />
      </Link>
      <p className="font-display mt-4 text-lg text-gold italic">{country}</p>
      <h2 className="text-xl font-semibold tracking-wide uppercase">{city}</h2>
      <div className="mt-5 flex gap-6">
        <Link to={`/restaurants/${slug}`} className={action}>
          View Details<span className="sr-only">: {city}</span>
        </Link>
        {events && (
          <Link to="/reservation" className={action}>
            Plan an Event<span className="sr-only">: {city}</span>
          </Link>
        )}
      </div>
    </article>
  )
}

export default RestaurantCard
