import { useId, useEffect, useState } from 'react'

// Общая палитра (совпадает с дизайнером)
export const C = {
  green: '#0F4A3C',
  night: '#0B2E26',
  gold: '#C9A04A',
  goldLight: '#E2C277',
  stone: '#F2F4F1',
  sand: '#EADFC8',
  ink: '#14211D',
  paper: '#FBF8F1',
}

// Уникальный и безопасный префикс для id (useId может содержать «:» или ««»»)
export function useUid(prefix = 'ks') {
  return prefix + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}

// true, если пользователь просит меньше анимации
export function useReducedMotion() {
  const [reduced, setReduced] = useState(true) // до монтирования — без движения
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) { setReduced(false); return }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])
  return reduced
}

// Четырёхлучевая искра (path), центр cx,cy, радиус r
export function sparkle(cx, cy, r) {
  const k = r * 0.22
  return `M${cx} ${cy - r}Q${cx + k} ${cy - k} ${cx + r} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + r}Q${cx - k} ${cy + k} ${cx - r} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - r}Z`
}

// Точки восьмиконечной звезды (две наложенные квадрата), как одна ломаная
export function star8(cx, cy, r, inner = 0.76, rot = 0) {
  const pts = []
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2 + rot
    const rr = i % 2 === 0 ? r : r * inner
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(2)},${(cy + Math.sin(a) * rr).toFixed(2)}`)
  }
  return pts.join(' ')
}

// Стрельчатая арка (михраб): ширина w, высота h, левый верх x,y; spring — где начинается свод (доля высоты)
export function archPath(x, y, w, h, spring = 0.38) {
  const sy = y + h * spring
  const cx = x + w / 2
  return `M${x} ${y + h}V${sy}C${x} ${sy - h * 0.2} ${cx - w * 0.2} ${y + h * 0.06} ${cx} ${y}C${cx + w * 0.2} ${y + h * 0.06} ${x + w} ${sy - h * 0.2} ${x + w} ${sy}V${y + h}Z`
}

// Общая подложка для иллюстраций шагов (240×240): каменная арка + золотая линия + искры
export function StepFrame({ uid, children }) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.stone} />
          <stop offset="1" stopColor={C.sand} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.42" r="0.55">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="214" rx="84" ry="8" fill={C.green} opacity="0.10" />
      <path d={archPath(36, 18, 168, 196)} fill={`url(#${uid}-bg)`} />
      <path d={archPath(36, 18, 168, 196)} fill={`url(#${uid}-glow)`} />
      <path d={archPath(45, 29, 150, 185)} fill="none" stroke={C.gold} strokeWidth="1.1" opacity="0.75" />
      <path d={sparkle(208, 52, 7)} fill={C.gold} />
      <path d={sparkle(28, 92, 5)} fill={C.goldLight} />
      <circle cx="214" cy="150" r="2" fill={C.gold} opacity="0.7" />
      <circle cx="24" cy="170" r="1.6" fill={C.gold} opacity="0.6" />
      {children}
    </>
  )
}
