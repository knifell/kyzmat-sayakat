import { C, useUid, star8, sparkle, archPath } from './_shared.jsx'

// Иллюстрация для раздела «Документы»: справка, паспорт, фото 3×4, скрепка. viewBox 0 0 400 300.
export default function DocsArt({ className, style }) {
  const u = useUid('da')
  return (
    <svg viewBox="0 0 400 300" width="100%" className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${u}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.stone} />
          <stop offset="1" stopColor={C.sand} />
        </linearGradient>
        <linearGradient id={`${u}-paper`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F5EEE0" />
        </linearGradient>
        <linearGradient id={`${u}-pass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#176452" />
          <stop offset="1" stopColor={C.green} />
        </linearGradient>
        <linearGradient id={`${u}-ph`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8EEEA" />
          <stop offset="1" stopColor="#D3E0D8" />
        </linearGradient>
      </defs>

      {/* подложка: широкая арка */}
      <ellipse cx="200" cy="282" rx="150" ry="10" fill={C.green} opacity="0.1" />
      <path d={archPath(70, 14, 260, 268, 0.42)} fill={`url(#${u}-bg)`} />
      <path d={archPath(82, 28, 236, 254, 0.42)} fill="none" stroke={C.gold} strokeWidth="1.1" opacity="0.7" />
      <path d={sparkle(352, 70, 9)} fill={C.gold} />
      <path d={sparkle(46, 120, 6)} fill={C.goldLight} />
      <path d={sparkle(362, 214, 5)} fill={C.goldLight} />
      <circle cx="40" cy="200" r="2.2" fill={C.gold} opacity="0.7" />
      <circle cx="330" cy="30" r="2" fill={C.gold} opacity="0.6" />

      {/* справка */}
      <g transform="rotate(5 228 148)">
        <rect x="170" y="52" width="122" height="168" rx="6" fill={C.green} opacity="0.12" transform="translate(6 7)" />
        <rect x="170" y="52" width="122" height="168" rx="6" fill={`url(#${u}-paper)`} stroke={C.sand} />
        <rect x="186" y="70" width="60" height="4" rx="2" fill={C.green} />
        <rect x="186" y="80" width="40" height="3" rx="1.5" fill={C.gold} />
        {[100, 109, 118, 127, 136, 145, 154].map((y, i) => (
          <rect key={y} x="186" y={y} width={[90, 82, 88, 70, 86, 64, 78][i]} height="3" rx="1.5" fill={C.ink} opacity="0.17" />
        ))}
        <rect x="186" y="176" width="34" height="3" rx="1.5" fill={C.ink} opacity="0.25" />
        <path d="M186 192c6-6 10 4 16-2s8 3 14-1" fill="none" stroke={C.green} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        {/* печать */}
        <g transform="translate(258 186)">
          <circle r="18" fill="none" stroke={C.gold} strokeWidth="1.8" />
          <circle r="13" fill="none" stroke={C.gold} strokeWidth="0.9" />
          <polygon points={star8(0, 0, 8.5, 0.72, Math.PI / 8)} fill={C.gold} opacity="0.9" />
        </g>
      </g>

      {/* фото 3×4 + скрепка */}
      <g transform="translate(-14 8) rotate(-7 300 96)">
        <rect x="272" y="56" width="56" height="74" rx="3.5" fill={C.green} opacity="0.12" transform="translate(4 5)" />
        <rect x="272" y="56" width="56" height="74" rx="3.5" fill={C.paper} stroke={C.sand} />
        <rect x="277" y="61" width="46" height="58" rx="2" fill={`url(#${u}-ph)`} />
        <circle cx="300" cy="83" r="9.5" fill={C.green} opacity="0.5" />
        <path d="M282 119c1.6-12 9-17 18-17s16.4 5 18 17Z" fill={C.green} opacity="0.5" />
        <rect x="286" y="122.5" width="28" height="2.4" rx="1.2" fill={C.ink} opacity="0.18" />
        <path d="M285 74V46a5.5 5.5 0 0 1 11 0v31a8.5 8.5 0 0 1-17 0V52" fill="none" stroke={C.gold} strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* паспорт */}
      <g transform="rotate(-8 150 170)">
        <rect x="96" y="100" width="104" height="142" rx="9" fill={C.green} opacity="0.16" transform="translate(7 8)" />
        <rect x="96" y="100" width="104" height="142" rx="9" fill={`url(#${u}-pass)`} />
        <rect x="96" y="100" width="9" height="142" rx="4" fill={C.night} opacity="0.35" />
        <rect x="111" y="109" width="81" height="124" rx="5" fill="none" stroke={C.goldLight} strokeWidth="1" opacity="0.7" />
        <rect x="129" y="124" width="46" height="3.5" rx="1.75" fill={C.goldLight} />
        <rect x="137" y="132" width="30" height="2.6" rx="1.3" fill={C.goldLight} opacity="0.6" />
        <circle cx="152" cy="168" r="19" fill="none" stroke={C.goldLight} strokeWidth="1.5" />
        <circle cx="152" cy="168" r="23.5" fill="none" stroke={C.goldLight} strokeWidth="0.8" strokeDasharray="0.1 4" strokeLinecap="round" />
        <polygon points={star8(152, 168, 13.5, 0.74, Math.PI / 8)} fill={C.goldLight} />
        <circle cx="152" cy="168" r="4" fill={C.green} />
        <rect x="131" y="204" width="42" height="3" rx="1.5" fill={C.goldLight} opacity="0.9" />
        <rect x="143" y="214" width="18" height="7" rx="1.6" fill="none" stroke={C.goldLight} strokeWidth="1" opacity="0.7" />
      </g>
    </svg>
  )
}
