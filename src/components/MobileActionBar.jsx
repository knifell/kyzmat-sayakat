import Button from './Button.jsx'
import { waLink } from '../lib/format.js'
import { useBooking } from './booking/BookingContext.jsx'
import './MobileActionBar.css'

// Нижняя панель (только < 1024 px). Прячется, пока видны кнопки hero, форма, подвал, меню или клавиатура.
export default function MobileActionBar({ t, hidden }) {
  const { goToForm } = useBooking()
  return (
    <nav className={`action-bar on-dark${hidden ? '' : ' is-shown'}`} aria-label={t.quickBar} inert={hidden}>
      <Button className="action-bar__book" href="#book" onClick={e => { e.preventDefault(); goToForm() }}>{t.cta}</Button>
      <Button variant="green" className="action-bar__wa" icon="whatsapp" href={waLink(t.waHello)} external newWindowText={t.newWindow}>WhatsApp</Button>
    </nav>
  )
}
