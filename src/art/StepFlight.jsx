import { C, useUid, StepFrame, archPath } from './_shared.jsx'

// Шаг 4: перелёт — самолёт над облаками, впереди минареты
const PLANE_D = 'M19 0C19-1.7 16.8-2.6 13.5-2.6H5L-3.5-15H-8L-3.2-2.6H-11.5L-15.5-8H-18.5L-16 0L-18.5 8H-15.5L-11.5 2.6H-3.2L-8 15H-3.5L5 2.6H13.5C16.8 2.6 19 1.7 19 0Z'

function Cloud({ x, y, s = 1, fill, shade }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 8a10 10 0 0 1 8-12 13 13 0 0 1 24-6 11 11 0 0 1 19 4 9 9 0 0 1 15 6 8 8 0 0 1 2 8Z" fill={fill} />
      <path d="M-34 8h68" stroke={shade} strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

export default function StepFlight({ className, style }) {
  const u = useUid('sf')
  return (
    <svg viewBox="0 0 240 240" width="100%" className={className} style={style} aria-hidden="true" focusable="false">
      <StepFrame uid={u}>
        <defs>
          <clipPath id={`${u}-clip`}><path d={archPath(36, 18, 168, 196)} /></clipPath>
          <radialGradient id={`${u}-sun`} cx="120" cy="168" r="70" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F7D9A0" stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#EFC889" stopOpacity="0.45" />
            <stop offset="1" stopColor="#EFC889" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g clipPath={`url(#${u}-clip)`}>
          <rect x="30" y="90" width="180" height="130" fill={`url(#${u}-sun)`} />
          <circle cx="120" cy="170" r="22" fill="#F6D48F" opacity="0.9" />
          {/* силуэт мечети */}
          <g fill={C.green}>
            <rect x="62" y="150" width="8" height="64" />
            <path d="M60.5 150 66 128l5.5 22Z" />
            <rect x="59" y="164" width="14" height="3" rx="1" />
            <rect x="170" y="150" width="8" height="64" />
            <path d="M168.5 150 174 128l5.5 22Z" />
            <rect x="167" y="164" width="14" height="3" rx="1" />
            <rect x="86" y="186" width="68" height="28" />
            <path d="M96 188c0-16 12-24 24-28 12 4 24 12 24 28Z" />
            <path d="M80 214v-18c0-6 4-10 8-11 4 1 8 5 8 11v18Z" />
            <path d="M144 214v-18c0-6 4-10 8-11 4 1 8 5 8 11v18Z" />
            <rect x="36" y="206" width="168" height="10" />
          </g>
          <path d="M120 160v-8" stroke={C.gold} strokeWidth="1.4" />
          <circle cx="120" cy="150" r="2" fill={C.gold} />
          <path d="M66 128v-6M174 128v-6" stroke={C.gold} strokeWidth="1.2" />
          <path d="M115 214v-9a5 5 0 0 1 10 0v9Z" fill="#F6D48F" />
          <Cloud x={70} y={190} s={0.9} fill="#FFFFFF" shade={C.sand} />
          <Cloud x={176} y={196} s={0.8} fill="#FFFFFF" shade={C.sand} />
        </g>
        {/* траектория */}
        <path d="M30 150C62 108 104 84 160 74" fill="none" stroke={C.gold} strokeWidth="2" strokeDasharray="0.1 7" strokeLinecap="round" />
        <Cloud x={92} y={118} s={1.05} fill="#FFFFFF" shade={C.sand} />
        {/* самолёт */}
        <g transform="translate(168 72) rotate(-14) scale(1.5)">
          <path d={PLANE_D} fill={C.green} opacity="0.16" transform="translate(2 4)" />
          <path d={PLANE_D} fill={C.green} stroke={C.night} strokeWidth="0.6" strokeLinejoin="round" />
          <path d="M5-2.6L-3.5-15H-8L-3.2-2.6Z" fill="#1A6B57" />
          <path d="M13.5-2.6H-10" stroke={C.goldLight} strokeWidth="0.9" opacity="0.9" />
          <circle cx="14.5" cy="0" r="1.1" fill={C.goldLight} />
        </g>
      </StepFrame>
    </svg>
  )
}
