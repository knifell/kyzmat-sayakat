import { Icon } from '../art/index.js'
import Button from './Button.jsx'
import { PackageDetailsInline } from './PackageDetails.jsx'
import { fmtDate, money } from '../lib/format.js'

export default function PackageCard({ pkg, t, lang, nextGroup, expanded, inlineDetails, controls, moreRef, onToggle, onChoose, onPickGroup }) {
  const name = t.pkgName[pkg.id]
  const hId = `pkg-${pkg.id}-h`
  const detailsId = `pkg-${pkg.id}-details`
  const facts = [
    ['clock', t.days(pkg.days)],
    ['star', t.hotel(pkg.stars)],
    ['pin', pkg.hotels.mecca.distance[lang]],
  ]
  if (pkg.ramadan) facts.push(['calendar', t.ramadanFact])

  return (
    <article className={`pkg-card${pkg.featured ? ' is-featured' : ''}${expanded ? ' is-expanded' : ''}`} aria-labelledby={hId}>
      <div className="pkg-card__top">
        <h3 id={hId} className="pkg-card__name">{name}</h3>
        {pkg.featured && <span className="pkg-card__badge">{t.popular}</span>}
      </div>

      {/* KG: «1 550 $дан баштап» · RU: «от 1 550 $»; справа — «бир кишиге / за 1 человека» */}
      <p className="pkg-card__price">
        <span className="pkg-card__amount">
          {t.pricePre && <span className="pkg-card__pre">{t.pricePre} </span>}
          <span className="pkg-card__sum num">{money(pkg.price)}</span>
        </span>
        <span className="pkg-card__side">
          {t.priceSuf && <span className="pkg-card__suf">{t.priceSuf}</span>}
          <span className="pkg-card__per">{t.perPerson}</span>
        </span>
      </p>

      <ul className="pkg-card__facts">
        {facts.map(([icon, text]) => (
          <li key={icon}><Icon name={icon} size={20} accent={false} className="pkg-card__fact-icon" /><span>{text}</span></li>
        ))}
      </ul>

      <div className="pkg-card__bottom">
        {nextGroup && (
          <button type="button" className="pkg-card__next" onClick={() => onPickGroup(nextGroup)}
            aria-label={t.nextGroupAria(fmtDate(nextGroup.date, lang), nextGroup.seats)}>
            {t.nextGroup(fmtDate(nextGroup.date, lang), nextGroup.seats)}
          </button>
        )}
        <div className="pkg-card__actions">
          <Button variant={pkg.featured ? 'gold' : 'outline'} onClick={() => onChoose(pkg.id)} aria-label={t.chooseAria(name)}>
            {t.choose}
          </Button>
          <button ref={moreRef} type="button" className="pkg-card__more" onClick={onToggle}
            aria-expanded={expanded} aria-controls={inlineDetails ? detailsId : controls}>
            <span>{expanded ? t.less : t.more}</span>
            <svg className="pkg-card__chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9.5l6 6 6-6" /></svg>
          </button>
        </div>
      </div>

      {inlineDetails && (
        <div className="pkg-card__wrap">
          <div id={detailsId} className="pkg-card__details" inert={!expanded} aria-label={t.detailsTitle(name)} role="region">
            <PackageDetailsInline pkg={pkg} t={t} lang={lang} />
          </div>
        </div>
      )}
    </article>
  )
}
