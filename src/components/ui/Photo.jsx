function Photo({ src, alt, className = '' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#6b2a1f,#2a1814_55%,#171110)] p-3 text-center text-xs tracking-widest text-cream/40 uppercase ${className}`}
    >
      {alt}
    </div>
  )
}

export default Photo
