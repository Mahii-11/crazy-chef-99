import { Link } from 'react-router'

const variants = {
  solid: 'bg-ember text-cream hover:bg-ember/85',
  outline: 'border border-gold/60 bg-ink/50 text-cream hover:bg-gold hover:text-ink',
  dark: 'border border-ink/30 text-ink hover:bg-ink hover:text-cream',
}

function Button({ to, variant = 'solid', className = '', children, ...props }) {
  const classes = `inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-widest uppercase ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
