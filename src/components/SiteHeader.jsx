import { useEffect, useRef, useState } from 'react'
import BrandLogo from './BrandLogo.jsx'
import LangSwitch from './LangSwitch.jsx'
import MenuButton from './MenuButton.jsx'
import MobileMenu from './MobileMenu.jsx'
import Button from './Button.jsx'
import { PHONE, PHONE_HREF } from '../i18n.js'
import { useBooking } from './booking/BookingContext.jsx'
import './SiteHeader.css'

export default function SiteHeader({ t, lang, onLang, items, activeId, menuOpen, onOpenMenu, onCloseMenu, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const menuBtnRef = useRef(null)
  const { goToForm } = useBooking()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header ref={headerRef} className={`site-header on-dark${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <BrandLogo href="#top" />
        <nav className="site-nav" aria-label={t.navAria}>
          <ul>
            {items.map(it => (
              <li key={it.id}>
                <a href={`#${it.id}`} aria-current={activeId === it.id ? 'true' : undefined}
                  onClick={e => { e.preventDefault(); onNavigate(it.id) }}>{it.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__tools">
          <LangSwitch lang={lang} onChange={onLang} />
          <a className="site-header__phone num" href={PHONE_HREF}>{PHONE}</a>
          <Button size="md" className="site-header__cta" href="#book" onClick={e => { e.preventDefault(); goToForm() }}>{t.cta}</Button>
          <MenuButton buttonRef={menuBtnRef} open={menuOpen} onClick={onOpenMenu} controls="mobile-menu" t={t} />
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={onCloseMenu} headerRef={headerRef} returnFocusRef={menuBtnRef}
        items={items} activeId={activeId} t={t} lang={lang} onLang={onLang} onNavigate={onNavigate} />
    </header>
  )
}
