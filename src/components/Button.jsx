import './Button.css'

export default function Button({ href, children, className, ...props }) {
  const classes = className ? `button ${className}` : 'button'

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type="button" {...props}>
      {children}
    </button>
  )
}
