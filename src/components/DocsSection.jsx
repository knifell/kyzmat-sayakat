import { useRef } from 'react'
import { DocsArt } from '../art/index.js'
import Button from './Button.jsx'
import useStoredState from '../hooks/useStoredState.js'
import { waLink } from '../lib/format.js'
import { useBooking } from './booking/BookingContext.jsx'
import './Docs.css'

function DocsChecklist({ items, t, storageKey = 'ks-docs-v1' }) {
  const [checked, setChecked] = useStoredState(storageKey, [])
  const { goToForm } = useBooking()
  const firstRef = useRef(null)
  const set = new Set(Array.isArray(checked) ? checked.filter(i => i < items.length) : [])
  const n = set.size
  const all = n === items.length

  const toggle = i => setChecked(() => {
    const next = new Set(set)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    return [...next].sort()
  })

  return (
    <div className="docs-card">
      <ul className="docs-list" aria-label={t.docsListLabel}>
        {items.map((label, i) => {
          const on = set.has(i)
          return (
            <li key={i}>
              <label className={`docs-item${on ? ' is-on' : ''}`}>
                <input ref={i === 0 ? firstRef : undefined} type="checkbox" className="docs-item__input" checked={on} onChange={() => toggle(i)} />
                <span className="docs-item__box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </span>
                <span className="docs-item__text">{label}</span>
                {on && <span className="docs-item__done" aria-hidden="true">{t.done}</span>}
              </label>
            </li>
          )
        })}
      </ul>
      <div className="docs-progress">
        <div className="docs-progress__row">
          <p className="docs-progress__text num" aria-live="polite">{t.docsProgress(n, items.length)}</p>
          {n > 0 && <button type="button" className="docs-progress__reset" onClick={() => { setChecked([]); firstRef.current?.focus() }}>{t.docsReset}</button>}
        </div>
        <div className="docs-progress__bar" aria-hidden="true"><span style={{ transform: `scaleX(${n / items.length})` }} /></div>
      </div>
      {all && (
        <div className="docs-all on-dark">
          <p>{t.docsAllDone}</p>
          <Button href="#book" onClick={e => { e.preventDefault(); goToForm() }}>{t.cta}</Button>
        </div>
      )}
    </div>
  )
}

export default function DocsSection({ t }) {
  return (
    <section id="docs" className="section section--sand" aria-labelledby="docs-h">
      <div className="container docs-layout">
        <div className="docs-intro">
          <h2 id="docs-h" tabIndex={-1}>{t.docsTitle}</h2>
          <div className="docs-art" role="img" aria-label={t.docsArt}><DocsArt /></div>
          <p className="docs-hint">{t.docsHint}</p>
        </div>
        <div className="docs-main">
          <DocsChecklist items={t.docs} t={t} />
          <p className="docs-ask">
            {t.docsAsk}{' '}
            <a className="link" href={waLink(t.waHello)} target="_blank" rel="noopener">
              {t.docsAskLink}<span className="visually-hidden"> {t.newWindow}</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
