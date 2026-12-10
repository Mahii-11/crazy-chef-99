// Chobi gula public/images e rekhe nicher image path boshao,
// jemon: hero: '/images/hero.jpg'. Path khali thakle placeholder dekhabe.

export const images = {
  hero: '/images/hero.avif',
  chef: '/images/nusret.avif',
  experienceVideo: '/video/home-video.mp4',
  neon: '/images/neon-1.avif',
  signatureLarge: '/images/signature-dishes-1.avif',
  signatureSmall: '/images/nusr-et-special.avif',
  interior: '/images/nusret-miami.avif',
  eventCircle: '/images/events-circle.avif',
}

export const stats = [
  { value: '3', label: 'Continents' },
  { value: '8', label: 'Countries' },
  { value: '20+', label: 'Restaurants' },
]

// lon/lat diye map e pin boshe. dx/dy holo label er sora.
export const locations = [
  { name: 'Mexico', lon: -99, lat: 19, dx: -30, dy: -26 },
  { name: 'USA', lon: -80, lat: 28, dx: 6, dy: -28 },
  { name: 'United Kingdom', lon: -1, lat: 52, dx: -62, dy: -22 },
  { name: 'Italy', lon: 12, lat: 43, dx: 8, dy: -48 },
  { name: 'Greece', lon: 23, lat: 38, dx: -30, dy: 34 },
  { name: 'Türkiye', lon: 32, lat: 40, dx: 30, dy: -36 },
  { name: 'Qatar', lon: 51, lat: 25, dx: -26, dy: 36 },
  { name: 'UAE', lon: 55, lat: 24, dx: 42, dy: -26 },
]

export const dishes = [
  { name: 'Nusr-Et Sushi', text: 'New York strip over sushi rice with avocado cream, crispy potato and parmesan.', image: '/images/sushi.avif' },
  { name: 'Steak Tartare', text: 'Hand-cut beef finished at your table with capers, chilli and cognac.', image: '/images/steak-tartare.avif' },
  { name: 'Lokum', text: 'Tender, thinly sliced tenderloin, grilled and served warm.', image: '/images/lokum.avif' },
  { name: 'Nusr-Et Special', text: 'Thin slices of steak finished in sizzling butter, tableside.', image: '' },
  { name: 'Tomahawk', text: 'A bone-in ribeye from the charcoal grill, made for sharing.', image: '' },
  { name: 'Golden Baklava', text: 'Baklava from Gaziantep, served with Maraş ice cream.', image: '' },
]

export const moments = [1, 2, 3, 4].map((n) => `/images/moment-${n}.avif`)

export const menuLinks = [
  { label: 'Home', to: '/' },
  { label: 'Meet Nusret Gökçe', to: '/meet-nusret-gokce' },
  { label: 'Restaurants', to: '/restaurants' },
  { label: 'Contact', to: '/contact' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Investors', to: '/investors' },
  { label: 'Press', to: '/press' },
  { label: 'Careers', to: '/careers' },
]

export const corporateLinks = [
  { label: 'Corporate Conduct Principles', to: '/code-of-conduct' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Health and Safety Policy', to: '/health-and-safety' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'Terms of Use', to: '/terms-of-use' },
  { label: 'Social Responsibility', to: '/social-responsibility' },
]

export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/wearenusret' },
  { label: 'Facebook', href: 'https://www.facebook.com/wearenusret' },
]
