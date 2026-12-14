import { Logo } from '../art/index.js'
import './BrandLogo.css'

// Знак художника + слово «Кызмат Саякат» живым текстом (Alegreya).
// size: header | footer | pass
export default function BrandLogo({ size = 'header', dark = true, href, onClick }) {
  const inner = (
    <>
      <Logo mark variant={dark ? 'onDark' : 'onLight'} decorative className="brand__mark" />
      <span className="brand__word">Кызмат Саякат</span>
    </>
  )
  const cls = `brand brand--${size} ${dark ? 'brand--dark' : 'brand--light'}`
  if (href) return <a className={cls} href={href} onClick={onClick} aria-label="Кызмат Саякат">{inner}</a>
  return <span className={cls}>{inner}</span>
}
