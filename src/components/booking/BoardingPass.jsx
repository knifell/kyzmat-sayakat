import { Logo, Icon } from '../../art/index.js'
import BrandLogo from '../BrandLogo.jsx'
import { fmtDate, fmtMonth, findGroup, money } from '../../lib/format.js'
import { effectivePkg } from './BookingContext.jsx'
import './BoardingPass.css'

// Что показать в поле «Дата» и какой год у поездки
export function describeWhen(when, lang, t) {
  if (!when) return { text: '', year: null }
  if (when === 'unsure') return { text: t.wizard.unsure, year: null, long: true }
  if (when.startsWith('m:')) return { text: fmtMonth(when.slice(2), lang, false), year: when.slice(2, 6), month: true }
  const g = findGroup(when.slice(2))
  if (!g) return { text: '', year: null }
  return { text: fmtDate(g.date, lang), year: g.date.slice(0, 4), group: g }
}

function Value({ value, className = 'pass__value' }) {
  if (!value && value !== 0) return <span className="pass__empty" aria-hidden="true">— — —</span>
  return <span key={String(value)} className={className}>{value}</span>
}

// Посадочный талон: дата крупно, маршрут, сетка 2×2 (пассажир, люди, пакет, цена), итог, корешок со штрихкодом.
// live — режим заполнения вживую (ПК, пока идут шаги).
export default function BoardingPass({ state, t, lang, live = false }) {
  const w = t.wizard
  const pkg = effectivePkg(state)
  const when = describeWhen(state.when, lang, t)
  const showPeople = !live || state.reached >= 2
  const pkgText = pkg ? t.pkgName[pkg.id] : state.pkg === 'unsure' ? w.unsurePkgShort : ''
  const total = pkg ? pkg.price * state.people : null

  return (
    <article className={`pass${live ? ' pass--live' : ''}`} aria-label={w.passTitle}>
      <div className="pass__main">
        <div className="pass__top">
          <BrandLogo size="pass" dark={false} />
          <span className="pass__year num">{w.umra}{when.year ? ` ${when.year}` : ''}</span>
        </div>

        <div className="pass__date">
          <span className="pass__label">{w.date}</span>
          <span className={`pass__date-value${when.long ? ' is-long' : ''}`}>
            <Value value={when.text} />
          </span>
          {when.group && <span className="pass__date-days">{t.days(when.group.days)}</span>}
        </div>

        <div className="pass__route" role="img" aria-label={t.boardRouteAria}>
          <span className="pass__city" aria-hidden="true">{t.boardFrom}</span>
          <span className="pass__line" aria-hidden="true">
            <Icon name="plane" size={22} accent={false} className="pass__plane" />
          </span>
          <span className="pass__city" aria-hidden="true">{t.boardTo}</span>
        </div>

        <dl className="pass__grid">
          <div className="pass__field">
            <dt>{w.passenger}</dt>
            <dd><Value value={state.name.trim()} /></dd>
          </div>
          <div className="pass__field">
            <dt>{w.peopleShort}</dt>
            <dd><Value value={showPeople ? state.people : ''} /></dd>
          </div>
          <div className="pass__field">
            <dt>{w.pkg}</dt>
            <dd><Value value={pkgText} /></dd>
          </div>
          <div className="pass__field">
            <dt>{w.price}</dt>
            <dd>
              <Value value={pkg ? money(pkg.price) : ''} />
              {pkg && <span className="pass__per">{w.perPersonShort}</span>}
            </dd>
          </div>
        </dl>

        <div className="pass__total">
          <span className="pass__label">{w.approx}{total ? ` (${w.approxNote(state.people)})` : ''}</span>
          <span className="pass__total-value num"><Value value={total ? money(total) : ''} /></span>
        </div>
      </div>

      <div className="pass__stub">
        <Logo mark variant="onLight" decorative className="pass__stub-mark" />
        <div className="pass__stub-text">
          <span className="pass__stub-name">Кызмат Саякат</span>
          <span className="pass__stub-addr">{w.stub}</span>
        </div>
        <span className="pass__barcode" aria-hidden="true" />
      </div>
    </article>
  )
}
