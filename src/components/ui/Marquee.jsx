// Same lekha duibar pashapashi thake, track ta thik ordhek (-50%) sore
// abar shuru hoy, tai jora dekha jay na.
function Marquee({ text, repeat = 4, className = '' }) {
  return (
    <div aria-hidden="true" className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {Array.from({ length: repeat }, (_, i) => (
              <span key={i} className="pr-[0.4em]">
                {text} ·
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee
