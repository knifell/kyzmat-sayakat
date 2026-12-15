import { useCallback, useEffect, useMemo, useState } from 'react'
import { T } from './i18n.js'
import useLang from './hooks/useLang.js'
import useActiveSection from './hooks/useActiveSection.js'
import useInView from './hooks/useInView.js'
import useKeyboardOpen from './hooks/useKeyboardOpen.js'
import { upcomingGroups, prefersReducedMotion } from './lib/format.js'
import { BookingProvider, useBooking } from './components/booking/BookingContext.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import Hero from './components/Hero.jsx'
import PackagesSection from './components/PackagesSection.jsx'
import IncludedSection from './components/IncludedSection.jsx'
import StepsSection from './components/StepsSection.jsx'
import DocsSection from './components/DocsSection.jsx'
import VideosSection from './components/VideosSection.jsx'
import FaqSection from './components/FaqSection.jsx'
import BookingSection from './components/booking/BookingSection.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import MobileActionBar from './components/MobileActionBar.jsx'

const NAV_IDS = ['packages', 'dates', 'steps', 'docs', 'faq']

// Прокрутить к разделу и перевести фокус на его заголовок
function navigateTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  document.getElementById(`${id}-h`)?.focus({ preventScroll: true })
}

function Page({ t, lang, setLang }) {
  const { open } = useBooking()
  const items = useMemo(() => NAV_IDS.map(id => ({ id, label: t.nav[id] })), [t])
  const activeId = useActiveSection(NAV_IDS)
  const groups = useMemo(() => upcomingGroups(4), [])

  // Меню на телефоне: «Назад» на Android закрывает меню (через историю)
  const [menuOpen, setMenuOpen] = useState(false)
  const openMenu = useCallback(() => {
    // пока меню открыто, браузер не должен «восстанавливать» прокрутку при шаге назад
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    history.pushState({ ...(history.state || {}), ksMenu: 1 }, '')
    setMenuOpen(true)
  }, [])
  const closeMenu = useCallback(() => {
    if (history.state?.ksMenu) history.back()
    else {
      setMenuOpen(false)
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto'
    }
  }, [])
  useEffect(() => {
    const onPop = () => {
      setMenuOpen(false)
      // язык могли сменить в открытом меню: «Назад» вернул старый адрес — восстанавливаем ?lang
      try {
        const cur = document.documentElement.lang
        const url = new URL(location.href)
        if (cur === 'ru') url.searchParams.set('lang', 'ru')
        else url.searchParams.delete('lang')
        if (url.href !== location.href) history.replaceState(history.state, '', url)
      } catch { /* ignore */ }
      setTimeout(() => { if ('scrollRestoration' in history) history.scrollRestoration = 'auto' }, 500)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // Нижняя панель
  const heroVisible = useInView('.hero-actions', { initial: true })
  const bookVisible = useInView('#book')
  const footerVisible = useInView('.footer')
  const keyboardOpen = useKeyboardOpen()
  const barHidden = heroVisible || bookVisible || footerVisible || menuOpen || keyboardOpen

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <div className="demo-banner" role="note">{t.demo}</div>
      <SiteHeader t={t} lang={lang} onLang={setLang} items={items} activeId={activeId}
        menuOpen={menuOpen} onOpenMenu={openMenu} onCloseMenu={closeMenu} onNavigate={navigateTo} />
      <main id="main" tabIndex={-1}>
        <Hero t={t} lang={lang} groups={groups} onNavigate={navigateTo}
          onPickGroup={g => open({ pkg: g.pkg, group: g.date })} />
        <PackagesSection t={t} lang={lang} />
        <IncludedSection t={t} />
        <StepsSection t={t} />
        <DocsSection t={t} />
        <VideosSection t={t} />
        <FaqSection t={t} />
        <BookingSection t={t} lang={lang} />
      </main>
      <SiteFooter t={t} lang={lang} onLang={setLang} />
      <MobileActionBar t={t} hidden={barHidden} />
    </>
  )
}

export default function App() {
  const [lang, setLang] = useLang()
  return (
    <BookingProvider>
      <Page t={T[lang]} lang={lang} setLang={setLang} />
    </BookingProvider>
  )
}
