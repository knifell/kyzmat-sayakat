import { Icon } from '../art/index.js'
import BrandLogo from './BrandLogo.jsx'
import { PHONE, PHONE_HREF, MAP_URL, SOCIAL } from '../i18n.js'
import './SiteFooter.css'

// Компактный подвал: лого и соцсети, телефон, адрес, копирайт
export default function SiteFooter({ t }) {
  return (
    <footer className="footer on-dark">
      <div className="container footer__inner">
        <div className="footer__row">
          <BrandLogo />
          <ul className="footer__social" aria-label={t.footerSocial}>
            {Object.entries(SOCIAL).map(([key, s]) => (
              <li key={key}>
                <a className="footer__soc" href={s.href} target="_blank" rel="noopener" aria-label={`${s.name} ${t.newWindow}`}>
                  <Icon name={key} size={20} accent={false} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a className="footer__phone num" href={PHONE_HREF}>{PHONE}</a>
        <a className="footer__addr" href={MAP_URL} target="_blank" rel="noopener">
          <Icon name="pin" size={18} accent={false} />
          <span>{t.address}<span className="visually-hidden"> {t.newWindow}</span></span>
        </a>
        <p className="footer__copy">{t.copyright}</p>
      </div>
    </footer>
  )
}
