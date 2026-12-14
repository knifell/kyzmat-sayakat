import { useEffect, useState } from 'react'
import './Disclosure.css'

// Раскрывающийся блок: h3 > button[aria-expanded] + div[role=region]. variant: faq | inline
// openRequest — число; когда меняется, блок раскрывается (например, по ссылке #faq-payment)
export default function Disclosure({ id, title, level = 3, defaultOpen = false, variant = 'faq', openRequest = 0, children }) {
  const [open, setOpen] = useState(defaultOpen)
  useEffect(() => { if (openRequest) setOpen(true) }, [openRequest])
  const H = `h${level}`
  const btnId = `${id}-btn`
  const panelId = `${id}-panel`
  return (
    <div className={`disc disc--${variant}${open ? ' is-open' : ''}`} id={id}>
      <H className="disc__head">
        <button type="button" id={btnId} className="disc__btn" aria-expanded={open} aria-controls={panelId}
          onClick={() => setOpen(o => !o)}>
          {variant === 'inline' && <Chevron />}
          <span className="disc__title">{title}</span>
          {variant === 'faq' && <span className="disc__icon" aria-hidden="true"><i /><i /></span>}
        </button>
      </H>
      <div className="disc__wrap">
        <div id={panelId} role="region" aria-labelledby={btnId} className="disc__panel" inert={!open}>
          <div className="disc__inner">{children}</div>
        </div>
      </div>
    </div>
  )
}

function Chevron() {
  return (
    <svg className="disc__chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5" /></svg>
  )
}
