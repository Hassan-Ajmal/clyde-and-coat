/*
  variant: "primary" (accent fill) | "secondary" (outline) | "ghost" (text)
  Renders an <a> when href is given, otherwise a <button>.
*/
const styles = {
  primary: 'bg-accent text-white hover:bg-accent-dark',
  secondary: 'border border-line bg-surface text-ink hover:border-ink/30',
  ghost: 'text-ink hover:text-accent',
}

export default function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-btn px-5 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
