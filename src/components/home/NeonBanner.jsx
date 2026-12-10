import { images } from '../../data/site.js'

// Chobir ujjol tube gulo ke alada kore (contrast) laal rong kora hoy,
// tarpor mul chobir upore "screen" blend e boshe. Tai alo ek chul o sore na.
// clip-path: shudhu lekhar jayga ta, jate deyal e alada daag na pore.
function RedTubes() {
  return (
    <div className="absolute inset-0 isolate bg-black [clip-path:inset(39%_4%_37%_4%)]">
      <img src={images.neon} alt="" className="size-full [filter:grayscale(1)_brightness(1.15)_contrast(3.5)]" />
      <div className="absolute inset-0 bg-[#ff2a1f] mix-blend-multiply" />
    </div>
  )
}

// blur barale alo beshi chhoray.
const layers = ['', 'blur-[0.4vw]', 'blur-[1.5vw]']

function NeonBanner() {
  return (
    <div className="relative isolate overflow-hidden">
      <img src={images.neon} alt="No Salt No Life" width="1920" height="889" className="h-auto w-full" />

      {/* mix-blend-screen: flicker er shomoy o kalo ongsho dekha jay na */}
      <div data-neon className="absolute inset-0 mix-blend-screen">
        {/* deyale halka laal abha */}
        <div className="absolute inset-0 bg-[radial-gradient(50%_28%_at_50%_50%,rgb(255_30_20/0.35),transparent)] mix-blend-screen" />

        {layers.map((blur) => (
          <div key={blur} aria-hidden="true" className={`absolute inset-0 mix-blend-screen ${blur}`}>
            <RedTubes />
          </div>
        ))}
      </div>
    </div>
  )
}

export default NeonBanner
