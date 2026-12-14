import { C, useUid, StepFrame, star8 } from './_shared.jsx'

// Шаг 3: виза одобрена — лист визы и круглый штамп с галочкой
export default function StepVisa({ className, style }) {
  const u = useUid('sv')
  // точки по кругу штампа
  const dots = Array.from({ length: 24 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 24
    return [Math.cos(a) * 25.5, Math.sin(a) * 25.5]
  })
  return (
    <svg viewBox="0 0 240 240" width="100%" className={className} style={style} aria-hidden="true" focusable="false">
      <StepFrame uid={u}>
        <defs>
          <linearGradient id={`${u}-paper`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#F6F0E3" />
          </linearGradient>
        </defs>
        {/* лист визы */}
        <g transform="rotate(-4 118 122)">
          <rect x="70" y="56" width="98" height="132" rx="7" fill={C.green} opacity="0.13" transform="translate(5 6)" />
          <rect x="70" y="56" width="98" height="132" rx="7" fill={`url(#${u}-paper)`} stroke={C.sand} />
          <rect x="70" y="56" width="98" height="24" rx="7" fill={C.green} />
          <rect x="70" y="72" width="98" height="8" fill={C.green} />
          <path d="M70 80h98" stroke={C.gold} strokeWidth="1.4" />
          <polygon points={star8(84, 68, 6.5, 0.74, Math.PI / 8)} fill={C.goldLight} />
          <rect x="96" y="64" width="40" height="3" rx="1.5" fill={C.stone} opacity="0.9" />
          <rect x="96" y="70" width="26" height="2.4" rx="1.2" fill={C.goldLight} opacity="0.8" />
          {/* фото-плашка и строки */}
          <rect x="79" y="90" width="24" height="30" rx="2.5" fill="#E3EBE6" />
          <circle cx="91" cy="101" r="5" fill={C.green} opacity="0.45" />
          <path d="M82 120c1-6 4.6-8.6 9-8.6s8 2.6 9 8.6Z" fill={C.green} opacity="0.45" />
          {[92, 99, 106, 113].map((y, i) => (
            <rect key={y} x="109" y={y} width={[48, 36, 44, 28][i]} height="2.6" rx="1.3" fill={C.ink} opacity={0.32 - i * 0.04} />
          ))}
          {[132, 139, 146].map((y, i) => (
            <rect key={y} x="79" y={y} width={[78, 64, 70][i]} height="2.6" rx="1.3" fill={C.ink} opacity="0.18" />
          ))}
          {/* машиночитаемая зона */}
          <path d="M79 168h80M79 175h80" stroke={C.ink} strokeWidth="2" strokeDasharray="3 2" opacity="0.16" />
        </g>
        {/* штамп */}
        <g transform="translate(154 150) rotate(-14)">
          <circle r="33" fill="#FFFFFF" opacity="0.55" />
          <circle r="33" fill={C.green} opacity="0.06" />
          <circle r="32" fill="none" stroke={C.green} strokeWidth="3" />
          <circle r="21" fill="none" stroke={C.green} strokeWidth="1.2" />
          {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.95" fill={C.green} />)}
          <circle r="16" fill={C.gold} />
          <path d="M-7.5 0.5l5 5 10-10.5" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </StepFrame>
    </svg>
  )
}
