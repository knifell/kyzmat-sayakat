import { useEffect, useRef, useState } from 'react'
import { PACKAGES } from '../i18n.js'
import { nextGroupOf } from '../lib/format.js'
import useMediaQuery, { DESKTOP } from '../hooks/useMediaQuery.js'
import PackageCard from './PackageCard.jsx'
import { PackageDetailsColumns } from './PackageDetails.jsx'
import { useBooking } from './booking/BookingContext.jsx'
import './Packages.css'

const WIDE = '(min-width: 768px)'

export default function PackagesSection({ t, lang }) {
  const isWide = useMediaQuery(WIDE)        // ≥768: общая панель деталей под рядом
  const isDesktop = useMediaQuery(DESKTOP)  // ≥1024: 4 карточки в ряд, иначе 2
  const cols = isDesktop ? 4 : 2
  const { open } = useBooking()
  const [openSet, setOpenSet] = useState(() => new Set()) // телефон: можно раскрыть несколько
  const [panelId, setPanelId] = useState(null)            // планшет/ПК: одна общая панель
  const moreRefs = useRef({})
  const panelHeadRef = useRef(null)
  const focusPanel = useRef(false)

  const toggle = id => {
    if (isWide) {
      const nextId = panelId === id ? null : id
      focusPanel.current = !!nextId
      setPanelId(nextId)
      return
    }
    setOpenSet(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  const closePanel = () => {
    const id = panelId
    setPanelId(null)
    // фокус возвращаем на «Толугураак» этой карточки
    setTimeout(() => moreRefs.current[id]?.focus(), 0)
  }

  // открыли панель — фокус на её заголовок
  useEffect(() => {
    if (panelId && focusPanel.current) {
      focusPanel.current = false
      setTimeout(() => panelHeadRef.current?.focus({ preventScroll: true }), 0)
    }
  }, [panelId])

  // при закрытии содержимое остаётся до конца анимации
  const lastPanel = useRef(null)
  if (panelId) lastPanel.current = panelId
  const shownId = isWide ? (panelId || lastPanel.current) : null
  const shownIndex = PACKAGES.findIndex(p => p.id === shownId)
  const panelPkg = shownIndex >= 0 ? PACKAGES[shownIndex] : null
  // панель встаёт сразу после ряда выбранной карточки
  const panelAfter = shownIndex >= 0 ? Math.min(PACKAGES.length - 1, Math.floor(shownIndex / cols) * cols + cols - 1) : -1

  const panel = panelPkg && (
    <div key="panel" className={`pkg-panel-wrap${panelId ? ' is-open' : ''}`}>
      <div id="pkg-panel" className="pkg-panel" role="region" inert={!panelId}
        aria-labelledby="pkg-panel-h" style={{ '--col': shownIndex % cols, '--cols': cols }}>
        <div key={panelPkg.id} className="pkg-panel__inner">
          <div className="pkg-panel__head">
            <h3 id="pkg-panel-h" ref={panelHeadRef} tabIndex={-1} className="pkg-panel__title">{t.detailsTitle(t.pkgName[panelPkg.id])}</h3>
            <button type="button" className="pkg-panel__close" onClick={closePanel} aria-label={t.close}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <PackageDetailsColumns pkg={panelPkg} t={t} lang={lang} />
        </div>
      </div>
    </div>
  )

  return (
    <section id="packages" className="section section--stone" aria-labelledby="packages-h">
      <div className="container">
        <div className="section-head">
          <h2 id="packages-h" tabIndex={-1}>{t.pkgTitle}</h2>
          <p>{t.pkgText}</p>
        </div>

        <div className="pkg-grid">
          {PACKAGES.map((p, i) => [
            <PackageCard key={p.id} pkg={p} t={t} lang={lang} nextGroup={nextGroupOf(p.id)}
              expanded={isWide ? panelId === p.id : openSet.has(p.id)}
              inlineDetails={!isWide} controls="pkg-panel"
              moreRef={el => { moreRefs.current[p.id] = el }}
              onToggle={() => toggle(p.id)}
              onChoose={id => open({ pkg: id })}
              onPickGroup={g => open({ pkg: g.pkg, group: g.date })} />,
            i === panelAfter ? panel : null,
          ])}
        </div>
      </div>
    </section>
  )
}
