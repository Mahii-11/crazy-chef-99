// Bochorer chobi public/images/meet-nusret e rekhe image e path boshao.
// Path khali thakle placeholder dekhabe.
const folder = '/images/meet-nusret'

export const heroImage = `${folder}/hero.avif`

export const timeline = [
  {
    year: '1983',
    image: `${folder}/1983.avif`,
    text: 'The story begins in a small village in Erzurum, where Nusret Gökçe was born to a miner and a housewife. The family moved to Istanbul when he was three. Money was tight, so he left school in the sixth grade and became an apprentice at one of the pioneering butcher shops of the time.',
  },
  {
    year: '1995',
    image: '',
    text: 'From the age of 13 until his military service he worked every single day. Determined to master the craft and be the best at it, he spent his journeyman years in every part of the business, from production to the kitchen.',
  },
  {
    year: '2000',
    image: '',
    text: 'The moment he was trusted with a knife, his talent was clear. Aiming to be the best butcher in the world, he worked tirelessly, and at 25 he was put in charge of butchery at an important branch of the company.',
  },
  {
    year: '2008/2009',
    image: '',
    text: 'He travelled to Argentina and the United States, both known for their meat culture. Combining their cutting, cooking and presentation techniques with his own knowledge, he developed a signature style.',
  },
  {
    year: '2010',
    image: '',
    text: 'Back in Türkiye, he opened the first Nusr-Et in Etiler with his customer and partner Mithat Erdem: 10 tables and a team of 10. A simple, meat-focused menu and his personal tableside presentations soon had guests queuing at the door.',
  },
  {
    year: '2012/2017',
    image: '',
    text: 'Nusr-Et joined Doğuş Group’s d.ream family in 2012 and opened its first restaurant abroad in Dubai in 2014. Abu Dhabi, Doha, Miami, New York, London and more followed, while his salt-sprinkling gesture made him known around the world.',
  },
  {
    year: 'Today',
    image: '',
    text: 'Nusr-Et now welcomes guests on three continents and keeps growing with new concepts. It is more than a steakhouse known for its meat: it is a dining experience for all the senses.',
  },
]

export const gallery = [1, 2, 3].map((n) => `${folder}/gallery-${n}.avif`)
