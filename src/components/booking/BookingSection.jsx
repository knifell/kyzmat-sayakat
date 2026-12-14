import { Pattern, PALETTE } from '../../art/index.js'
import BookingWizard from './BookingWizard.jsx'
import './BookingSection.css'

export default function BookingSection({ t, lang }) {
  return (
    <section id="book" className="section section--night book on-dark" aria-labelledby="book-h">
      <div className="book__pattern" aria-hidden="true"><Pattern color={PALETTE.gold} opacity={0.08} size={120} /></div>
      <div className="container book__inner">
        <div className="section-head book__head">
          <h2 id="book-h" tabIndex={-1}>{t.formTitle}</h2>
          <p>{t.formText}</p>
        </div>
        <div className="book__panel">
          <BookingWizard t={t} lang={lang} />
        </div>
      </div>
    </section>
  )
}
