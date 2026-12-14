import { forwardRef } from 'react'
import { Icon } from '../art/index.js'
import './Button.css'

// variant: gold | outline | ghostDark | green | text ; size: md | lg | xl
const Button = forwardRef(function Button(
  { variant = 'gold', size = 'lg', as, href, icon, iconAccent = false, loading = false, full = false, external = false,
    newWindowText, className = '', children, ...rest },
  ref,
) {
  const Tag = as || (href ? 'a' : 'button')
  const cls = ['btn', `btn--${variant}`, `btn--${size}`, full && 'btn--full', loading && 'is-loading', className].filter(Boolean).join(' ')
  const extra = Tag === 'button' ? { type: rest.type || 'button' } : {}
  const ext = external ? { target: '_blank', rel: 'noopener' } : {}
  return (
    <Tag ref={ref} className={cls} href={href} {...ext} {...extra} {...rest}
      aria-busy={loading || undefined} aria-disabled={loading || undefined}
      onClick={loading ? e => e.preventDefault() : rest.onClick}>
      {loading ? <span className="btn__spin" aria-hidden="true" /> : icon && <Icon name={icon} size={22} accent={iconAccent} className="btn__icon" />}
      <span className="btn__label">{children}</span>
      {external && newWindowText && <span className="visually-hidden"> {newWindowText}</span>}
    </Tag>
  )
})

export default Button
