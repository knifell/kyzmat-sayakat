import './MenuButton.css'

// Кнопка «☰ Меню» / «✕ Жабуу» — значок из линий превращается в крестик
export default function MenuButton({ open, onClick, controls, t, inDialog = false, buttonRef }) {
  return (
    <button ref={buttonRef} type="button" className={`menu-btn${open ? ' is-open' : ''}`} onClick={onClick}
      aria-expanded={inDialog ? undefined : open} aria-controls={inDialog ? undefined : controls}
      aria-haspopup={inDialog ? undefined : 'dialog'}>
      <span className="menu-btn__icon" aria-hidden="true"><i /><i /><i /></span>
      <span className="menu-btn__label">{open ? t.menuClose : t.menu}</span>
    </button>
  )
}
