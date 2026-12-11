import { Link } from 'react-router'

function Logo({ className = 'h-28' }) {
  return (
    <Link to="/" className="block shrink-0">
      <img src="/images/logo.png" alt="Crazy_chef_tuhin" width="600" height="400" className={`w-auto ${className}`} />
    </Link>
  )
}

export default Logo
