// Card er chobi: public/images/restaurants/<slug>.avif
// Je restaurant er chobi nai, tar image: '' (placeholder dekhay).
export const heroImage = '/images/restaurants/nusret-ny.avif'

export const regions = ['All', 'Türkiye', 'USA', 'Europe', 'Middle East', 'Latin America']

const place = (slug, city, country, region, extra) => ({ slug, city, country, region, image: `/images/restaurants/${slug}.avif`, events: true, ...extra })

export const restaurants = [
  place('etiler', 'Etiler', 'Türkiye', 'Türkiye'),
  place('grand-bazaar', 'Grand Bazaar', 'Türkiye', 'Türkiye'),
  place('macka-palas', 'Maçka Palas', 'Türkiye', 'Türkiye'),
  place('istinye-park', 'Istinye Park', 'Türkiye', 'Türkiye'),
  place('kapadokya', 'Kapadokya', 'Türkiye', 'Türkiye'),
  place('ankara', 'Ankara', 'Türkiye', 'Türkiye', { image: '' }),
  place('bodrum-yalikavak', 'Bodrum Yalıkavak', 'Türkiye', 'Türkiye'),
  place('d-maris-bay', 'D Maris Bay', 'Türkiye', 'Türkiye'),
  place('new-york', 'New York', 'USA', 'USA'),
  place('miami', 'Miami', 'USA', 'USA', { image: '/images/nusret-miami.avif' }),
  place('london', 'London', 'United Kingdom', 'Europe'),
  place('milan', 'Milan', 'Italy', 'Europe'),
  place('mykonos', 'Mykonos', 'Greece', 'Europe', { events: false }),
  place('dubai', 'Dubai', 'UAE', 'Middle East', { image: '' }),
  place('abu-dhabi', 'Abu Dhabi', 'UAE', 'Middle East'),
  place('doha', 'Doha', 'Qatar', 'Middle East'),
  place('mexico-city', 'Mexico City', 'Mexico', 'Latin America'),
]
