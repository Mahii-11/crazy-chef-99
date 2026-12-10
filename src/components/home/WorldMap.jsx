import { locations } from '../../data/site.js'

// Mohadesh gulor mota-muti outline, [lon, lat] hishebe.
const land = [
  [[-168, 66], [-140, 70], [-95, 72], [-62, 60], [-55, 48], [-70, 43], [-81, 31], [-80, 25], [-90, 30], [-97, 26], [-95, 18], [-87, 21], [-83, 9], [-95, 16], [-106, 22], [-117, 32], [-125, 48], [-152, 59]],
  [[-50, 60], [-22, 70], [-30, 82], [-60, 80]],
  [[-80, 8], [-60, 10], [-35, -7], [-40, -22], [-58, -38], [-68, -55], [-74, -45], [-71, -18], [-81, -5]],
  [[-10, 36], [-9, 43], [-1, 46], [-5, 48], [8, 55], [6, 62], [20, 70], [40, 68], [60, 68], [60, 48], [40, 46], [28, 41], [23, 36], [19, 42], [13, 45], [18, 40], [15, 38], [8, 44], [3, 42]],
  [[-6, 50], [2, 52], [-2, 58], [-6, 58]],
  [[-17, 15], [-10, 35], [11, 37], [32, 31], [43, 12], [51, 12], [40, -5], [35, -24], [20, -35], [12, -18], [9, 4], [-8, 5]],
  [[28, 41], [42, 42], [60, 48], [60, 68], [90, 76], [140, 72], [180, 66], [160, 60], [142, 52], [130, 42], [122, 38], [121, 25], [106, 20], [109, 11], [104, 2], [98, 8], [95, 17], [88, 22], [80, 8], [72, 20], [62, 25], [56, 27], [48, 30], [57, 22], [52, 16], [43, 13], [35, 29], [36, 36], [28, 37]],
  [[114, -22], [130, -12], [142, -11], [153, -27], [146, -39], [130, -32], [115, -34]],
]

const x = (lon) => ((lon + 180) / 360) * 1000
const y = (lat) => ((80 - lat) / 140) * 440

function WorldMap() {
  return (
    <svg viewBox="0 0 1000 440" className="w-full" role="img" aria-label="Map of Nusr-Et countries">
      <defs>
        <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.8" className="fill-ember/35" />
        </pattern>
      </defs>

      {land.map((shape, i) => (
        <polygon key={i} fill="url(#dots)" points={shape.map(([lon, lat]) => `${x(lon)},${y(lat)}`).join(' ')} />
      ))}

      {locations.map(({ name, lon, lat, dx, dy }, i) => {
        const width = name.length * 7 + 22

        return (
          <g key={name} data-pin transform={`translate(${x(lon)} ${y(lat)})`}>
            {/* dheu er moto pulse, ekta ekta kore */}
            <circle
              r="11"
              className="origin-center animate-ping fill-ember/50 [transform-box:fill-box] motion-reduce:animate-none"
              style={{ animationDelay: `${i * 0.25}s`, animationDuration: '2s' }}
            />
            <line x2={dx} y2={dy} className="hidden stroke-ember md:block" strokeWidth="1.5" />
            <circle r="6" className="fill-ember stroke-white" strokeWidth="2" />
            <g transform={`translate(${dx} ${dy})`} className="hidden md:block">
              <rect x={-width / 2} y="-11" width={width} height="22" rx="11" className="fill-ink stroke-gold" />
              <text y="4.5" textAnchor="middle" className="fill-cream text-[12px] font-semibold">
                {name}
              </text>
            </g>
          </g>
        )
      })}
    </svg>
  )
}

export default WorldMap
