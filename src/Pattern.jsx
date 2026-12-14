import { useId } from 'react'

// Тонкий восточный узор из восьмиконечных звёзд (рисуется кодом, без картинок)
export default function Pattern({ className = '' }) {
  const id = 'girih' + useId().replace(/:/g, '')
  const s = 120
  const star = (cx, cy, r) => {
    const pts = []
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI / 8) * i - Math.PI / 2
      const rr = i % 2 === 0 ? r : r * 0.62
      pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`)
    }
    return pts.join(' ')
  }
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <polygon points={star(s / 2, s / 2, 34)} fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x={s / 2 - 17} y={s / 2 - 17} width="34" height="34" fill="none" stroke="currentColor" strokeWidth="0.8" transform={`rotate(45 ${s / 2} ${s / 2})`} />
          <circle cx={s / 2} cy={s / 2} r="6" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <path d={`M0 ${s / 2} H${s / 2 - 34} M${s / 2 + 34} ${s / 2} H${s} M${s / 2} 0 V${s / 2 - 34} M${s / 2} ${s / 2 + 34} V${s}`} stroke="currentColor" strokeWidth="0.6" />
          <polygon points={star(0, 0, 18)} fill="none" stroke="currentColor" strokeWidth="0.7" />
          <polygon points={star(s, 0, 18)} fill="none" stroke="currentColor" strokeWidth="0.7" />
          <polygon points={star(0, s, 18)} fill="none" stroke="currentColor" strokeWidth="0.7" />
          <polygon points={star(s, s, 18)} fill="none" stroke="currentColor" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
