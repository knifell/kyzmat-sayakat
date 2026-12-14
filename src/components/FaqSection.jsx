import { useEffect, useState } from 'react'
import Disclosure from './Disclosure.jsx'
import Button from './Button.jsx'
import { PHONE_HREF } from '../i18n.js'
import { waLink } from '../lib/format.js'
import './Faq.css'

export default function FaqSection({ t }) {
  // ссылка вида #faq-payment открывает нужный ответ
  const readHash = () => (location.hash.startsWith('#faq-') ? decodeURIComponent(location.hash.slice(5)) : null)
  const [initialHash] = useState(readHash)
  const [req, setReq] = useState({ id: initialHash, n: initialHash ? 1 : 0 })

  useEffect(() => {
    const reveal = id => {
      const el = id && document.getElementById(`faq-${id}`)
      if (!el) return
      // после раскрытия — прокрутить к вопросу и поставить фокус на его кнопку
      setTimeout(() => {
        el.scrollIntoView({ block: 'start' })
        el.querySelector('.disc__btn')?.focus({ preventScroll: true })
      }, 60)
    }
    if (initialHash) reveal(initialHash)
    const onHash = () => {
      const id = readHash()
      if (!id) return
      setReq(r => ({ id, n: r.n + 1 }))
      reveal(id)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section id="faq" className="section section--stone" aria-labelledby="faq-h">
      <div className="container faq-layout">
        <div className="faq-main">
          <div className="section-head">
            <h2 id="faq-h" tabIndex={-1}>{t.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {t.faq.map(([id, q, a], i) => (
              <Disclosure key={id} id={`faq-${id}`} title={q} defaultOpen={initialHash ? initialHash === id : i === 0}
                openRequest={req.id === id ? req.n : 0}>
                <p>{a}</p>
              </Disclosure>
            ))}
          </div>
        </div>
        <aside className="faq-help" aria-labelledby="faq-help-h">
          <h3 id="faq-help-h" className="faq-help__title">{t.faqHelpTitle}</h3>
          <p className="faq-help__text">{t.faqHelpText}</p>
          <div className="faq-help__actions">
            <Button variant="gold" icon="whatsapp" href={waLink(t.waHello)} external newWindowText={t.newWindow}>WhatsApp</Button>
            <Button variant="outline" icon="phone" href={PHONE_HREF}>{t.call}</Button>
          </div>
        </aside>
      </div>
    </section>
  )
}
