function Eyebrow({ children, className = 'text-gold' }) {
  return <p className={`font-display mb-3 text-2xl italic ${className}`}>{children}</p>
}

export default Eyebrow
