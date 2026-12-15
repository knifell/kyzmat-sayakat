import './PageNext.css'

// Кнопка «Дальше» внизу страницы: ведёт на следующий раздел по порядку
export default function PageNext({ label, title, href, onClick }) {
  return (
    <div className="container page-next">
      <a className="page-next__link" href={href} onClick={e => { e.preventDefault(); onClick() }}>
        <span className="page-next__label">{label}</span>
        <span className="page-next__title">{title}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5.5l6.5 6.5L9 18.5" /></svg>
      </a>
    </div>
  )
}
