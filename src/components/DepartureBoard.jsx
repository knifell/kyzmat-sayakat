import { useEffect, useState } from 'react'
import { Icon } from '../art/index.js'
import Button from './Button.jsx'
import { fmtDate, waLink, prefersReducedMotion } from '../lib/format.js'
import './DepartureBoard.css'

const FLAP_KEY = 'ks-board-flap'

function shouldFlap() {
  try {
    return !sessionStorage.getItem(FLAP_KEY) && !prefersReducedMotion()
  } catch {
    return false
  }
}

function BoardRow({ group, t, lang, index, onPick }) {
  const few = group.seats <= 5
  const date = fmtDate(group.date, lang)
  const pkgName = t.pkgName[group.pkg]
  const label = `${date}, ${pkgName}, ${t.days(group.days)}, ${t.seatsAria(group.seats)}. ${t.boardRowAction}`
  return (
    <li>
      <button type="button" className="board__row" aria-label={label} onClick={() => onPick(group)} style={{ '--i': index }}>
        <span className="board__when" aria-hidden="true">
          <span className="flap"><span className="flap__text">{date}</span></span>
          <span className="board__pkg">{pkgName}, {t.days(group.days)}</span>
        </span>
        <span className={`board__seats${few ? ' is-few' : ''}`} aria-hidden="true">
          <span className="flap"><span className="flap__text num">{group.seats}</span></span>
          <span className="board__seats-label">{t.seatsLabel(group.seats, few)}</span>
        </span>
        <span className="board__go" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5.5l6.5 6.5L9 18.5" /></svg>
        </span>
      </button>
    </li>
  )
}

// Табло ближайших групп. Один раз за сессию даты и места «перелистываются» (split-flap).
export default function DepartureBoard({ t, lang, groups, onPick }) {
  const [phase, setPhase] = useState(() => (shouldFlap() ? 'blank' : 'static'))

  useEffect(() => {
    if (phase !== 'blank') return
    try { sessionStorage.setItem(FLAP_KEY, '1') } catch { /* ignore */ }
    // один кадр пустых пластинок, затем «перелистывание» (таймер, а не rAF — в фоновой вкладке rAF спит)
    const id = setTimeout(() => setPhase('flip'), 40)
    return () => clearTimeout(id)
  }, [phase])

  return (
    <section id="dates" className="board on-dark" aria-labelledby="dates-h" data-phase={phase}>
      <div className="board__head">
        <h2 id="dates-h" tabIndex={-1} className="board__title">{t.board}</h2>
        <p className="board__route" role="img" aria-label={t.boardRouteAria}>
          <span aria-hidden="true">{t.boardFrom}</span>
          <Icon name="plane" size={18} accent={false} className="board__plane" />
          <span aria-hidden="true">{t.boardTo}</span>
        </p>
      </div>

      {groups.length ? (
        <ul className="board__list">
          {groups.map((g, i) => <BoardRow key={g.date} group={g} t={t} lang={lang} index={i} onPick={onPick} />)}
        </ul>
      ) : (
        <div className="board__empty">
          <p>{t.boardEmpty}</p>
          <Button variant="ghostDark" icon="whatsapp" href={waLink(t.waHello)} external newWindowText={t.newWindow}>{t.boardAsk}</Button>
        </div>
      )}

      {groups.length > 0 && (
        <p className="board__other">
          {t.boardOther}{' '}
          <a className="link" href={waLink(t.waHello)} target="_blank" rel="noopener">
            {t.boardOtherLink}<span className="visually-hidden"> {t.newWindow}</span>
          </a>
        </p>
      )}
    </section>
  )
}
