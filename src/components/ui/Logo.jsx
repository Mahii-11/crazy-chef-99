import { Link } from 'react-router'

function Logo({ className = 'text-3xl' }) {
  return (
    <Link to="/" className={`font-display italic ${className}`}>
      Nusr<span className="text-ember">·Et</span>
    </Link>
  )
}

export default Logo
