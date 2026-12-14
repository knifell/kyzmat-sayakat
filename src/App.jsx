import { useState, useEffect } from 'react'
import { T, WA, SOCIAL, GROUPS, PACKAGES, PHONE } from './i18n.js'
import Pattern from './Pattern.jsx'
import Icon from './Icon.jsx'

const fmtDate = (iso, lang) => {
  const d = new Date(iso + 'T00:00:00')
  // браузеры не знают кыргызских месяцев — пишем сами: «14-январь»
  if (lang === 'ky') return `${d.getDate()}-${T.ky.months[d.getMonth()].toLowerCase()}`
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
}
const fmtNum = n => n.toLocaleString('ru-RU').replace(/ /g, ' ')
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const monthKey = (iso, t) => { const d = new Date(iso + 'T00:00:00'); return `${t.months[d.getMonth()]} ${d.getFullYear()}` }

export default function App() {
  const [lang, setLang] = useState(() => (new URLSearchParams(location.search).get('lang') === 'ru' ? 'ru' : 'ky'))
  const t = T[lang]
  useEffect(() => { document.documentElement.lang = lang === 'ky' ? 'ky' : 'ru' }, [lang])

  // форма
  const [name, setName] = useState('')
  const [pkg, setPkg] = useState('standard')
  const [month, setMonth] = useState('')
  const [people, setPeople] = useState('1')
  const [err, setErr] = useState(false)
  const [sent, setSent] = useState(false)

  const pick = (id, iso) => {
    setPkg(id)
    setMonth(iso ? monthKey(iso, t) : '')
    document.getElementById('book')?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
    setTimeout(() => document.getElementById('fName')?.focus({ preventScroll: true }), reduced() ? 0 : 500)
  }

  const submit = e => {
    e.preventDefault()
    if (!name.trim()) { setErr(true); document.getElementById('fName')?.focus(); return }
    setErr(false)
    const msg = t.msg(name.trim(), t.pkgName[pkg], shownMonth || t.any, people)
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setSent(true)
  }

  const now = new Date()
  const todayIso = now.toISOString().slice(0, 10)
  const groups = GROUPS.filter(g => g.date >= todayIso)
  const monthOpts = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    return `${t.months[d.getMonth()]} ${d.getFullYear()}`
  })
  // месяц из табло всегда есть в списке
  groups.forEach(g => { const k = monthKey(g.date, t); if (!monthOpts.includes(k)) monthOpts.push(k) })
  // при смене языка переводим выбранный месяц
  const shownMonth = month && !monthOpts.includes(month) ? '' : month

  return (
    <>
      <p className="demo">{t.demo}</p>

      <header className="top">
        <a href="#" className="brand" aria-label="Кызмат Саякат">
          <svg viewBox="0 0 40 40" className="brand-mark" aria-hidden="true">
            <polygon points="20,2 24.6,9 32.7,7.3 31,15.4 38,20 31,24.6 32.7,32.7 24.6,31 20,38 15.4,31 7.3,32.7 9,24.6 2,20 9,15.4 7.3,7.3 15.4,9" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="20" cy="20" r="5" fill="currentColor" />
          </svg>
          <span>Кызмат Саякат</span>
        </a>
        <nav className="nav" aria-label={t.menu}>
          <a href="#packages">{t.nav.packages}</a>
          <a href="#dates">{t.nav.dates}</a>
          <a href="#docs">{t.nav.docs}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <div className="lang" role="group" aria-label="Тил / Язык">
          <button className={lang === 'ky' ? 'on' : ''} aria-pressed={lang === 'ky'} onClick={() => setLang('ky')}>KG</button>
          <button className={lang === 'ru' ? 'on' : ''} aria-pressed={lang === 'ru'} onClick={() => setLang('ru')}>RU</button>
        </div>
        <a className="btn btn-gold btn-sm hide-sm" href="#book">{t.cta}</a>
        <a className="wa-round show-sm" href={`https://wa.me/${WA}`} target="_blank" rel="noopener" aria-label="WhatsApp"><Icon name="wa" size={22} /></a>
      </header>

      <main>
        {/* HERO + табло ближайших групп */}
        <section className="hero" id="dates">
          <Pattern className="hero-pattern" />
          <div className="hero-in">
            <div className="hero-text">
              <p className="kicker">{t.heroKicker}</p>
              <h1>{t.heroTitle}</h1>
              <p className="lead">{t.heroText}</p>
              <div className="actions">
                <a className="btn btn-gold" href="#packages">{t.heroBtn}</a>
                <a className="btn btn-ghost" href={`https://wa.me/${WA}`} target="_blank" rel="noopener">
                  <Icon name="wa" size={20} /> {t.heroBtn2}
                </a>
              </div>
            </div>

            <div className="board" role="region" aria-labelledby="board-h">
              <div className="board-head">
                <h2 id="board-h">{t.board}</h2>
                <span className="board-route">OSS → JED</span>
              </div>
              <ul>
                {groups.map(g => (
                  <li key={g.date}>
                    <button className="row" onClick={() => pick(g.pkg, g.date)}>
                      <span className="row-date">{fmtDate(g.date, lang)}</span>
                      <span className="row-pkg">{t.pkgName[g.pkg]} · {g.days} {t.boardDays}</span>
                      <span className={'row-seats' + (g.seats <= 5 ? ' few' : '')}>
                        <b>{g.seats}</b> {g.seats <= 5 ? t.boardFew : t.boardSeats}
                      </span>
                      <span className="row-go"><Icon name="arrow" size={18} /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Пакеты */}
        <section className="sec" id="packages">
          <div className="sec-head">
            <h2>{t.pkgTitle}</h2>
            <p>{t.pkgText}</p>
          </div>
          <div className="pkgs">
            {PACKAGES.map(p => (
              <article key={p.id} className={'pkg' + (p.featured ? ' featured' : '')}>
                {p.featured && <span className="badge">{t.popular}</span>}
                <h3>{t.pkgName[p.id]}</h3>
                <p className="price">{t.price(fmtNum(p.price))}</p>
                <p className="per">{t.perPerson}</p>
                <ul className="facts">
                  <li><Icon name="check" size={18} /> {p.days} {t.boardDays}</li>
                  <li><Icon name="check" size={18} /> {t.hotel(p.stars)}</li>
                  <li><Icon name="check" size={18} /> {p.distance[lang]}</li>
                </ul>
                <button className={'btn ' + (p.featured ? 'btn-gold' : 'btn-line')} onClick={() => pick(p.id)}>{t.choose}</button>
              </article>
            ))}
          </div>
        </section>

        {/* Что входит */}
        <section className="sec" aria-labelledby="inc-h">
          <div className="sec-head"><h2 id="inc-h">{t.incTitle}</h2></div>
          <ul className="inc">
            {t.inc.map(([ic, h, d]) => (
              <li key={ic}>
                <span className="inc-ic"><Icon name={ic} /></span>
                <div><h3>{h}</h3><p>{d}</p></div>
              </li>
            ))}
          </ul>
        </section>

        {/* Шаги — реальная последовательность */}
        <section className="sec steps-sec" aria-labelledby="st-h">
          <div className="sec-head"><h2 id="st-h">{t.stepsTitle}</h2></div>
          <ol className="steps">
            {t.steps.map(([h, d], i) => (
              <li key={h}><span className="step-n">{i + 1}</span><h3>{h}</h3><p>{d}</p></li>
            ))}
          </ol>
        </section>

        {/* Документы */}
        <section className="sec docs" id="docs">
          <div className="docs-card">
            <h2>{t.docsTitle}</h2>
            <ul>
              {t.docs.map(d => <li key={d}><Icon name="check" size={20} /> {d}</li>)}
            </ul>
            <p className="note">{t.docsNote}</p>
          </div>
        </section>

        {/* Запись */}
        <section className="sec" id="book">
          <div className="book">
            <Pattern className="book-pattern" />
            <div className="book-intro">
              <h2>{t.formTitle}</h2>
              <p>{t.formText}</p>
            </div>
            <form onSubmit={submit} noValidate>
              <label className={'field' + (err ? ' bad' : '')}>
                <span>{t.fName}</span>
                <input id="fName" value={name} onChange={e => { setName(e.target.value); if (e.target.value.trim()) setErr(false) }}
                  autoComplete="name" aria-invalid={err} aria-describedby={err ? 'fNameErr' : undefined} />
                {err && <em id="fNameErr" className="err">{t.fNameErr}</em>}
              </label>
              <label className="field">
                <span>{t.fPkg}</span>
                <select value={pkg} onChange={e => setPkg(e.target.value)}>
                  {['econom', 'standard', 'vip', 'ramadan'].map(id => <option key={id} value={id}>{t.pkgName[id]}</option>)}
                </select>
              </label>
              <label className="field">
                <span>{t.fMonth}</span>
                <select value={shownMonth} onChange={e => setMonth(e.target.value)}>
                  <option value="">{t.any}</option>
                  {monthOpts.map(m => <option key={m}>{m}</option>)}
                </select>
              </label>
              <label className="field">
                <span>{t.fPeople}</span>
                <select value={people} onChange={e => setPeople(e.target.value)}>
                  {['1', '2', '3', '4', '5', '6+'].map(n => <option key={n}>{n}</option>)}
                </select>
              </label>
              <button className="btn btn-gold wide" type="submit"><Icon name="wa" size={20} /> {t.fSend}</button>
              {sent && <p className="sent" role="status">{t.fSent}</p>}
            </form>
          </div>
        </section>

        {/* Соцсети вместо выдуманных отзывов */}
        <section className="sec social">
          <h2>{t.socialTitle}</h2>
          <p>{t.socialText}</p>
          <div className="social-links">
            <a className="btn btn-line" href={SOCIAL.tiktok} target="_blank" rel="noopener">TikTok</a>
            <a className="btn btn-line" href={SOCIAL.instagram} target="_blank" rel="noopener">Instagram</a>
            <a className="btn btn-line" href={SOCIAL.facebook} target="_blank" rel="noopener">Facebook</a>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec faq" id="faq">
          <h2>{t.faqTitle}</h2>
          {t.faq.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </section>
      </main>

      <footer className="foot">
        <div>
          <p className="foot-brand">Кызмат Саякат</p>
          <p>{t.footer}</p>
          <p>{t.hours}</p>
          <p><a href={`tel:${PHONE.replace(/\s/g, '')}`} className="foot-tel">{PHONE}</a></p>
        </div>
        <a className="btn btn-gold" href={`https://wa.me/${WA}`} target="_blank" rel="noopener"><Icon name="wa" size={20} /> WhatsApp</a>
      </footer>
    </>
  )
}
