import { useEffect, useRef, useState } from 'react'
import BrandLogo from './BrandLogo.jsx'
import LangSwitch from './LangSwitch.jsx'
import MenuButton from './MenuButton.jsx'
import Button from './Button.jsx'
import { Pattern, Icon, PALETTE } from '../art/index.js'
import { PHONE_HREF } from '../i18n.js'
import { waLink, prefersReducedMotion } from '../lib/format.js'
import { useBooking } from './booking/BookingContext.jsx'
import './MobileMenu.css'

const OPEN_MS = 360
const CLOSE_MS = 240

function lockScroll(on) {
  const html = document.documentElement
  if (on) {
    const sb = window.innerWidth - html.clientWidth
    html.style.setProperty('--sb', `${sb}px`)
    html.style.paddingRight = sb ? `${sb}px` : ''
    html.classList.add('is-locked')
  } else {
    html.classList.remove('is-locked')
    html.style.paddingRight = ''
  }
}

// Полноэкранное меню на телефоне: нативный <dialog>, шторка сверху вниз из-под шапки
export default function MobileMenu({ open, onClose, headerRef, returnFocusRef, items, activeId, t, lang, onLang, onNavigate }) {
  const ref = useRef(null)
  const firstRef = useRef(null)
  const [phase, setPhase] = useState('closed') // closed | open | closing
  const pending = useRef(null) // куда перейти после закрытия
  const { goToForm } = useBooking()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    let timer
    if (open && !d.open) {
      const top = Math.max(0, headerRef.current?.getBoundingClientRect().top || 0)
      d.style.setProperty('--menu-top', `${top}px`)
      d.showModal()
      lockScroll(true)
      firstRef.current?.focus()
      timer = setTimeout(() => setPhase('open'), 20)
    } else if (!open && d.open) {
      setPhase('closing')
      timer = setTimeout(() => {
        d.close()
        lockScroll(false)
        setPhase('closed')
        const go = pending.current
        pending.current = null
        if (go) go()
        else returnFocusRef.current?.focus({ preventScroll: true })
      }, prefersReducedMotion() ? 120 : CLOSE_MS)
    }
    return () => clearTimeout(timer)
  }, [open, headerRef, returnFocusRef])

  // Экран стал широким (поворот планшета, окно браузера) — меню больше не нужно: закрываем сразу,
  // иначе модальный диалог, спрятанный CSS, оставит страницу «замороженной»
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      const d = ref.current
      if (!mq.matches || !d?.open) return
      d.close()
      lockScroll(false)
      setPhase('closed')
      pending.current = null
      onClose()
    }
    mq.addEventListener('change', onChange)
    window.addEventListener('resize', onChange)
    return () => { mq.removeEventListener('change', onChange); window.removeEventListener('resize', onChange) }
  }, [onClose])

  // Esc: закрываем с анимацией и через историю
  const onCancel = e => { e.preventDefault(); onClose() }
  // если браузер всё же закрыл диалог сам — синхронизируемся
  const onNativeClose = () => { lockScroll(false); if (open) onClose() }

  const go = (fn) => { pending.current = fn; onClose() }

  return (
    <dialog id="mobile-menu" ref={ref} className="menu" data-phase={phase} aria-labelledby="mobile-menu-title"
      onCancel={onCancel} onClose={onNativeClose}>
      <h2 id="mobile-menu-title" className="visually-hidden">{t.menu}</h2>
      <div className="menu__bar on-dark">
        <div className="container site-header__inner">
          <BrandLogo href="#top" onClick={e => { e.preventDefault(); go(() => { window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }) }) }} />
          <div className="site-header__tools">
            <LangSwitch lang={lang} onChange={onLang} />
            <MenuButton open={phase === 'open'} onClick={onClose} t={t} inDialog />
          </div>
        </div>
      </div>

      <div className="menu__panel on-dark">
        <div className="menu__pattern" aria-hidden="true"><Pattern color={PALETTE.gold} opacity={0.06} size={96} /></div>
        <div className="container menu__body">
          <nav aria-label={t.navAria}>
            <ul className="menu__list">
              {items.map((it, i) => (
                <li key={it.id} style={{ '--i': i }}>
                  <a ref={i === 0 ? firstRef : undefined} href={`#${it.id}`} className="menu__item"
                    aria-current={activeId === it.id ? 'true' : undefined}
                    onClick={e => { e.preventDefault(); go(() => onNavigate(it.id)) }}>
                    <span>{it.label}</span>
                    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5.5l6.5 6.5L9 18.5" /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu__extra" style={{ '--i': items.length }}>

            <Button full href="#book" onClick={e => { e.preventDefault(); go(() => goToForm()) }}>{t.cta}</Button>
            <div className="menu__contact">
              <Button variant="ghostDark" href={waLink(t.waHello)} external newWindowText={t.newWindow} icon="whatsapp">WhatsApp</Button>
              <Button variant="ghostDark" href={PHONE_HREF} icon="phone">{t.call}</Button>
            </div>
            <p className="menu__addr">
              <Icon name="pin" size={20} accent={false} />
              <span>{t.address}<br />{t.hours}</span>
            </p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
