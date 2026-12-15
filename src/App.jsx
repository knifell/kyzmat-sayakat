import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { T } from './i18n.js'
import useLang from './hooks/useLang.js'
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
import PageNext from './components/PageNext.jsx'

const NAV_IDS = ['top', 'packages', 'steps', 'docs', 'faq']
const PAGE_ORDER = ['top', 'packages', 'steps', 'docs', 'faq', 'book']

// Какая страница открыта: берём из адреса (#packages, #faq-payment, #book…)
function pageFromHash() {
  const h = decodeURIComponent(location.hash.slice(1))
  if (h.startsWith('faq')) return 'faq'
  if (h === 'included') return 'packages'
  if (h === 'videos') return 'steps'
  if (h === '' || h === 'dates') return 'top'
  if (PAGE_ORDER.includes(h)) return h
  return null // чужая ссылка (#main и т.п.) — страницу не меняем
}

// Переход на страницу: новая запись в истории, «Назад» на телефоне возвращает обратно
function navigateTo(id) {
  if (id === 'dates') id = 'top'
  if (location.hash.slice(1) === id) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    return
  }
  // pushState не прыгает к элементу с таким id, как это делает location.hash
  history.pushState(null, '', `#${id}`)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

function Page({ t, lang, setLang }) {
  const { open } = useBooking()
  const items = useMemo(() => NAV_IDS.map(id => ({ id, label: t.nav[id] })), [t])
  const [page, setPage] = useState(() => pageFromHash() ?? 'top')
  const activeId = page
  const next = PAGE_ORDER[PAGE_ORDER.indexOf(page) + 1]
  useEffect(() => {
    const onHash = () => setPage(p => pageFromHash() ?? p)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  // новая страница открывается сверху, фокус на её заголовок
  useLayoutEffect(() => {
    if (location.hash.startsWith('#faq-')) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById(page === 'top' ? 'hero-h' : `${page}-h`)?.focus({ preventScroll: true })
  }, [page])
  // «Записаться» из любого места ведёт на страницу записи
  const { focusReq } = useBooking()
  useEffect(() => { if (focusReq) navigateTo('book') }, [focusReq])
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
  const heroVisible = useInView('.hero-actions', { initial: true, key: page })
  const bookVisible = page === 'book'
  const footerVisible = useInView('.footer', { key: page })
  const keyboardOpen = useKeyboardOpen()
  const barHidden = heroVisible || bookVisible || footerVisible || menuOpen || keyboardOpen

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <div className="demo-banner" role="note">{t.demo}</div>
      <SiteHeader t={t} lang={lang} onLang={setLang} items={items} activeId={activeId}
        menuOpen={menuOpen} onOpenMenu={openMenu} onCloseMenu={closeMenu} onNavigate={navigateTo} />
      <main id="main" tabIndex={-1}>
        {page === 'top' && <Hero t={t} lang={lang} groups={groups} onNavigate={navigateTo}
          onPickGroup={g => open({ pkg: g.pkg, group: g.date })} />}
        {page === 'packages' && <><PackagesSection t={t} lang={lang} /><IncludedSection t={t} /></>}
        {page === 'steps' && <><StepsSection t={t} /><VideosSection t={t} /></>}
        {page === 'docs' && <DocsSection t={t} />}
        {page === 'faq' && <FaqSection t={t} />}
        {page === 'book' && <BookingSection t={t} lang={lang} />}
        {next && <PageNext label={t.nextLabel} title={next === 'book' ? t.cta : t.nav[next]}
          onClick={() => navigateTo(next)} href={`#${next}`} />}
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
