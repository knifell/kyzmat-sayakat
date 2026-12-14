import { makeProgram } from '../i18n.js'
import Disclosure from './Disclosure.jsx'

function Includes({ pkg, t }) {
  return (
    <>
      <ul className="pkg-inc">
        {pkg.includes.map(k => (
          <li key={k} className="pkg-inc__item">
            <svg className="pkg-inc__yes" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            <span>{t.incShort[k]}</span>
          </li>
        ))}
      </ul>
      <p className="pkg-inc__not-title">{t.notIncluded}</p>
      <ul className="pkg-inc">
        {pkg.excludes.map(k => (
          <li key={k} className="pkg-inc__item is-not">
            <svg className="pkg-inc__no" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>
            <span>{t.excl[k]}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function Hotels({ pkg, t, lang }) {
  return (
    <dl className="pkg-hotels">
      {['mecca', 'medina'].map(city => {
        const h = pkg.hotels[city]
        return (
          <div key={city} className="pkg-hotels__row">
            <dt>{t[city]}</dt>
            <dd>
              <span className="pkg-hotels__stars" aria-label={t.hotel(h.stars)} role="img">
                {'★'.repeat(h.stars)}
              </span>
              <span>{h.distance[lang]}</span>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

function Program({ pkg, lang }) {
  return (
    <ol className="pkg-prog">
      {makeProgram(pkg, lang).map(([day, text]) => (
        <li key={day} className="pkg-prog__item">
          <span className="pkg-prog__day num">{day}</span>
          <span className="pkg-prog__text">{text}</span>
        </li>
      ))}
    </ol>
  )
}

// Телефон/планшет: три вложенных раскрывающихся строки (первая открыта)
export function PackageDetailsInline({ pkg, t, lang }) {
  return (
    <div className="pkg-details">
      <Disclosure id={`pkg-${pkg.id}-inc`} title={t.incTab} variant="inline" level={4} defaultOpen>
        <Includes pkg={pkg} t={t} />
      </Disclosure>
      <Disclosure id={`pkg-${pkg.id}-hotel`} title={t.hotelTab} variant="inline" level={4}>
        <Hotels pkg={pkg} t={t} lang={lang} />
      </Disclosure>
      <Disclosure id={`pkg-${pkg.id}-prog`} title={t.programTab} variant="inline" level={4}>
        <Program pkg={pkg} lang={lang} />
      </Disclosure>
      <p className="pkg-note">{t.example}</p>
    </div>
  )
}

// ПК: три колонки рядом, без вложенных аккордеонов
export function PackageDetailsColumns({ pkg, t, lang }) {
  return (
    <div className="pkg-cols">
      <div className="pkg-cols__col">
        <h4 className="pkg-cols__title">{t.incTab}</h4>
        <Includes pkg={pkg} t={t} />
      </div>
      <div className="pkg-cols__col">
        <h4 className="pkg-cols__title">{t.hotelTab}</h4>
        <Hotels pkg={pkg} t={t} lang={lang} />
      </div>
      <div className="pkg-cols__col">
        <h4 className="pkg-cols__title">{t.programTab}</h4>
        <Program pkg={pkg} lang={lang} />
      </div>
      <p className="pkg-note pkg-cols__note">{t.example}</p>
    </div>
  )
}
