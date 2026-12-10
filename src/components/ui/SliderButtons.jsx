const button =
  'size-12 cursor-pointer rounded-full border border-gold/60 text-lg hover:bg-gold hover:text-ink disabled:pointer-events-none disabled:opacity-30'

function SliderButtons({ onSlide, atStart = false, atEnd = false, className = '' }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      <button type="button" aria-label="Previous" disabled={atStart} onClick={() => onSlide(-1)} className={button}>
        ←
      </button>
      <button type="button" aria-label="Next" disabled={atEnd} onClick={() => onSlide(1)} className={button}>
        →
      </button>
    </div>
  )
}

export default SliderButtons
