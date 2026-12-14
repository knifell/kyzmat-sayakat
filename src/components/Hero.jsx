import { HeroScene } from '../art/index.js'
import Button from './Button.jsx'
import DepartureBoard from './DepartureBoard.jsx'
import { waLink } from '../lib/format.js'
import './Hero.css'

export default function Hero({ t, lang, groups, onPickGroup, onNavigate }) {
  return (
    <section id="top" className="hero on-dark" aria-labelledby="hero-h">
      <div className="hero__copy container">
        <h1 id="hero-h" className="hero__title">{t.heroTitle}</h1>
        <p className="hero__lead">{t.heroText}</p>
        <div className="hero-actions">
          <Button href="#packages" onClick={e => { e.preventDefault(); onNavigate('packages') }}>{t.heroBtn}</Button>
          <Button variant="ghostDark" icon="whatsapp" href={waLink(t.waHello)} external newWindowText={t.newWindow}>{t.heroBtn2}</Button>
        </div>
      </div>
      <div className="hero__scene" aria-hidden="true">
        <HeroScene animate={false} preserveAspectRatio="xMidYMax slice" />
      </div>
      <div className="hero__board container">
        <DepartureBoard t={t} lang={lang} groups={groups} onPick={onPickGroup} />
      </div>
    </section>
  )
}
