import { Icon } from '../art/index.js'
import './Included.css'

export default function IncludedSection({ t }) {
  return (
    <section id="included" className="section section--sand" aria-labelledby="included-h">
      <div className="container">
        <div className="section-head inc-head">
          <h2 id="included-h" tabIndex={-1}>{t.incTitle}</h2>
          <p className="inc-head__not">
            <svg className="inc-head__x" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>
            <span>{t.incNot}</span>
          </p>
        </div>
        <ul className="inc-list">
          {t.inc.map(([icon, title, text]) => (
            <li key={icon} className="inc-item">
              <span className="inc-item__icon" aria-hidden="true"><Icon name={icon} size={48} strokeWidth={1.5} /></span>
              <span className="inc-item__text">
                <span className="inc-item__title">{title}</span>
                <span className="inc-item__desc">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
