import { C, useUid, StepFrame, star8 } from './_shared.jsx'

// Шаг 2: документы — паспорт и фото 3×4
export default function StepDocs({ className, style }) {
  const u = useUid('sd')
  return (
    <svg viewBox="0 0 240 240" width="100%" className={className} style={style} aria-hidden="true" focusable="false">
      <StepFrame uid={u}>
        <defs>
          <linearGradient id={`${u}-pass`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#156050" />
            <stop offset="1" stopColor={C.green} />
          </linearGradient>
          <linearGradient id={`${u}-ph`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E8EEEA" />
            <stop offset="1" stopColor="#D6E2DB" />
          </linearGradient>
        </defs>
        {/* паспорт */}
        <g transform="rotate(-9 102 124)">
          <rect x="66" y="66" width="80" height="112" rx="8" fill={C.green} opacity="0.16" transform="translate(5 6)" />
          <rect x="66" y="66" width="80" height="112" rx="8" fill={`url(#${u}-pass)`} />
          <rect x="66" y="66" width="7" height="112" rx="3" fill={C.night} opacity="0.35" />
          <rect x="78" y="73" width="62" height="98" rx="4" fill="none" stroke={C.goldLight} strokeWidth="0.9" opacity="0.7" />
          <rect x="91" y="84" width="36" height="3" rx="1.5" fill={C.goldLight} />
          <circle cx="109" cy="117" r="15" fill="none" stroke={C.goldLight} strokeWidth="1.3" />
          <polygon points={star8(109, 117, 10.5, 0.74, Math.PI / 8)} fill={C.goldLight} />
          <circle cx="109" cy="117" r="3.2" fill={C.green} />
          <rect x="93" y="144" width="32" height="2.6" rx="1.3" fill={C.goldLight} opacity="0.9" />
          <rect x="98" y="150" width="22" height="2.2" rx="1.1" fill={C.goldLight} opacity="0.6" />
          <rect x="102" y="160" width="14" height="5" rx="1.2" fill="none" stroke={C.goldLight} strokeWidth="0.9" opacity="0.7" />
        </g>
        {/* фото 3×4 */}
        <g transform="rotate(8 154 132)">
          <rect x="128" y="96" width="54" height="72" rx="4" fill={C.green} opacity="0.14" transform="translate(4 5)" />
          <rect x="128" y="96" width="54" height="72" rx="4" fill={C.paper} stroke={C.sand} />
          <rect x="133" y="101" width="44" height="56" rx="2" fill={`url(#${u}-ph)`} />
          <circle cx="155" cy="122" r="9" fill={C.green} opacity="0.5" />
          <path d="M138 157c1.5-11 8.5-16 17-16s15.5 5 17 16Z" fill={C.green} opacity="0.5" />
          <rect x="141" y="160.5" width="28" height="2.4" rx="1.2" fill={C.ink} opacity="0.2" />
          {/* скрепка */}
          <path d="M162 108V89.5a4.5 4.5 0 0 1 9 0v20a7 7 0 0 1-14 0V93" fill="none" stroke={C.gold} strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <path d="M186 186l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2Z" fill={C.gold} />
      </StepFrame>
    </svg>
  )
}
