import { Pattern, Icon, PALETTE } from '../art/index.js'
import BrandLogo from './BrandLogo.jsx'
import LangSwitch from './LangSwitch.jsx'
import Button from './Button.jsx'
import { PHONE, PHONE_HREF, MAP_URL, SOCIAL } from '../i18n.js'
import { waLink } from '../lib/format.js'
import './SiteFooter.css'

export default function SiteFooter({ t, lang, onLang }) {
  return (
    <footer className="footer on-dark">
      <div className="footer__strip" aria-hidden="true"><Pattern color={PALETTE.gold} opacity={0.18} size={48} /></div>
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <BrandLogo size="footer" />
          <p className="footer__about">{t.footerAbout}</p>
        </div>

        <div className="footer__col">
          <p className="footer__line">
            <Icon name="pin" size={22} accent={false} className="footer__icon" />
            <span>
              {t.address}<br />
              <a className="link" href={MAP_URL} target="_blank" rel="noopener">
                {t.mapLink}<span className="visually-hidden"> {t.newWindow}</span>
              </a>
            </span>
          </p>
          <p className="footer__line">
            <Icon name="clock" size={22} accent={false} className="footer__icon" />
            <span>{t.hours}</span>
          </p>
        </div>

        <div className="footer__col">
          <a className="footer__phone num" href={PHONE_HREF}>{PHONE}</a>
          <Button full icon="whatsapp" href={waLink(t.waHello)} external newWindowText={t.newWindow}>{t.heroBtn2}</Button>
        </div>

        <div className="footer__col">
          <ul className="footer__social" aria-label={t.footerSocial}>
            {Object.entries(SOCIAL).map(([key, s]) => (
              <li key={key}>
                <a className="footer__soc" href={s.href} target="_blank" rel="noopener" aria-label={`${s.name} ${t.newWindow}`}>
                  <Icon name={key} size={22} accent={false} />
                </a>
              </li>
            ))}
          </ul>
          <LangSwitch lang={lang} onChange={onLang} />
        </div>
      </div>
      <div className="container">
        <p className="footer__copy">{t.copyright}</p>
      </div>
    </footer>
  )
}
