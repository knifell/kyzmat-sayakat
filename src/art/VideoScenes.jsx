import { C, useUid, sparkle, star8 } from './_shared.jsx'

// Обложки видео 9:16 (270×480) в стиле главной сцены: ночная зелень → тёплый рассвет, золотые линии, искры.
// Три разных сюжета: самолёт над облаками, Медина с зелёным куполом, группа у аэропорта (силуэты без лиц).

function Sky({ id, warm = '#F2CF96' }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.night} />
      <stop offset="0.38" stopColor={C.green} />
      <stop offset="0.62" stopColor="#4E8068" />
      <stop offset="0.8" stopColor="#C9B07E" />
      <stop offset="1" stopColor={warm} />
    </linearGradient>
  )
}

function Stars({ seed = 1, count = 18, maxY = 200 }) {
  const pts = []
  let a = seed * 9301
  for (let i = 0; i < count; i++) {
    a = (a * 9301 + 49297) % 233280
    const x = (a / 233280) * 270
    a = (a * 9301 + 49297) % 233280
    const y = Math.pow(a / 233280, 1.4) * maxY
    pts.push(<circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={i % 4 === 0 ? 1.4 : 0.9} opacity={0.45 + (i % 3) * 0.18} />)
  }
  return <g fill="#FFF6E0">{pts}</g>
}

// ——— 1. Самолёт над облаками ———
export function VideoPlane({ className, style }) {
  const u = useUid('vp')
  const cloud = (x, y, s, o) => (
    <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o}
      d="M0 30C0 18 12 10 24 14C28 2 46-2 56 8C64 0 82 2 86 16C98 14 108 22 106 32Z" />
  )
  return (
    <svg viewBox="0 0 270 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <Sky id={`${u}-sky`} />
        <radialGradient id={`${u}-sun`} cx="190" cy="330" r="220" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF0CC" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#F2C98C" stopOpacity="0.35" />
          <stop offset="1" stopColor="#F2C98C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}-cl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF7E6" />
          <stop offset="1" stopColor="#E9D3AA" />
        </linearGradient>
        <linearGradient id={`${u}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF7" />
          <stop offset="1" stopColor="#E7DCC6" />
        </linearGradient>
      </defs>
      <rect width="270" height="480" fill={`url(#${u}-sky)`} />
      <rect width="270" height="480" fill={`url(#${u}-sun)`} />
      <Stars seed={3} count={22} maxY={190} />
      <path d={sparkle(48, 70, 6)} fill={C.goldLight} />
      <path d={sparkle(222, 120, 5)} fill={C.goldLight} />

      {/* золотой след самолёта */}
      <path d="M-10 300C40 270 90 250 150 214" fill="none" stroke={C.goldLight} strokeWidth="2" strokeDasharray="0.1 9" strokeLinecap="round" opacity="0.9" />

      {/* самолёт сбоку, летит вправо-вверх */}
      <g transform="translate(176 196) rotate(-18)">
        <path d="M-58 2C-58-6-50-10-40-10H38C52-10 62-4 64 2C62 8 52 12 38 12H-40C-50 12-58 8-58 2Z" fill={`url(#${u}-body)`} stroke={C.gold} strokeWidth="1" />
        <path d="M-52-8L-62-34H-52L-34-10Z" fill={C.green} stroke={C.gold} strokeWidth="1" strokeLinejoin="round" />
        <path d="M-6 6L-30 36H-16L18 8Z" fill="#E7DCC6" stroke={C.gold} strokeWidth="1" strokeLinejoin="round" />
        <path d="M-40 -1H40" stroke={C.green} strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        <g fill={C.green} opacity="0.7">
          {[-30, -20, -10, 0, 10, 20, 30].map(x => <rect key={x} x={x} y="-6" width="5" height="3.6" rx="1.6" />)}
        </g>
        <path d="M52-6C58-5 62-2 63 1H54Z" fill={C.night} opacity="0.75" />
      </g>

      {/* облака слоями */}
      <g fill={`url(#${u}-cl)`}>
        {cloud(-30, 330, 1.3, 0.55)}
        {cloud(150, 318, 1.1, 0.5)}
        {cloud(40, 362, 1.6, 0.75)}
        {cloud(-40, 392, 1.8, 0.9)}
        {cloud(130, 380, 1.7, 0.92)}
      </g>
      <path d="M0 430C60 412 120 420 170 414C210 410 245 404 270 408V480H0Z" fill="#F6E6C6" />
      <path d="M0 430C60 412 120 420 170 414C210 410 245 404 270 408" fill="none" stroke={C.gold} strokeWidth="1.2" opacity="0.7" />
    </svg>
  )
}

// ——— 2. Медина: зелёный купол, минареты, зонтики во дворе ———
export function VideoMedina({ className, style }) {
  const u = useUid('vm')
  const minaret = (x, h) => (
    <g>
      <rect x={x - 5} y={300 - h} width="10" height={h} fill="#E9DFC9" />
      {[0.35, 0.62].map((k, i) => (
        <rect key={i} x={x - 8} y={300 - h * k - 3} width="16" height="4" rx="1" fill="#D8CBAE" />
      ))}
      <path d={`M${x - 6} ${300 - h}L${x} ${300 - h - 22}L${x + 6} ${300 - h}Z`} fill={C.green} />
      <path d={`M${x} ${300 - h - 22}V${300 - h - 30}`} stroke={C.gold} strokeWidth="1.2" />
      <circle cx={x} cy={300 - h - 32} r="1.8" fill={C.gold} />
    </g>
  )
  const umbrella = (x, y, w) => (
    <g>
      <path d={`M${x} ${y}V${y + 40}`} stroke="#CFC2A4" strokeWidth="2" />
      <path d={`M${x - w} ${y + 6}Q${x - w / 2} ${y - 10} ${x} ${y - 12}Q${x + w / 2} ${y - 10} ${x + w} ${y + 6}Q${x + w / 2} ${y} ${x} ${y + 2}Q${x - w / 2} ${y} ${x - w} ${y + 6}Z`} fill="#F7F1E3" stroke={C.gold} strokeWidth="0.8" />
    </g>
  )
  return (
    <svg viewBox="0 0 270 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <Sky id={`${u}-sky`} warm="#F3D7A6" />
        <radialGradient id={`${u}-glow`} cx="135" cy="250" r="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF1CF" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFF1CF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}-dome`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1E6B4F" />
          <stop offset="0.6" stopColor="#2F8A62" />
          <stop offset="1" stopColor="#5DAA80" />
        </linearGradient>
        <linearGradient id={`${u}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4ECDA" />
          <stop offset="1" stopColor="#DCCDAA" />
        </linearGradient>
      </defs>
      <rect width="270" height="480" fill={`url(#${u}-sky)`} />
      <rect width="270" height="480" fill={`url(#${u}-glow)`} />
      <Stars seed={7} count={16} maxY={150} />
      <path d={sparkle(214, 60, 6)} fill={C.goldLight} />
      <path d={sparkle(40, 120, 4.5)} fill={C.goldLight} />
      {/* тонкий полумесяц */}
      <path d="M70 70a16 16 0 1 0 14 24a12.5 12.5 0 1 1-14-24Z" fill={C.goldLight} opacity="0.95" />

      {minaret(30, 170)}
      {minaret(240, 170)}
      {minaret(78, 130)}
      {minaret(192, 130)}

      {/* стена с арками */}
      <rect x="20" y="276" width="230" height="70" fill={`url(#${u}-wall)`} />
      <path d="M20 276H250" stroke={C.gold} strokeWidth="1.2" />
      <g fill="#B8A57E" opacity="0.6">
        {[36, 62, 88, 162, 188, 214].map(x => <path key={x} d={`M${x} 336V302a9 9 0 0 1 18 0V336Z`} />)}
      </g>

      {/* барабан и зелёный купол */}
      <rect x="104" y="236" width="62" height="42" fill={`url(#${u}-wall)`} />
      <path d="M100 238H170" stroke={C.gold} strokeWidth="1.2" />
      <path d="M106 238C106 206 118 186 135 178C152 186 164 206 164 238Z" fill={`url(#${u}-dome)`} />
      <path d="M106 238C106 206 118 186 135 178C152 186 164 206 164 238" fill="none" stroke={C.goldLight} strokeWidth="1" opacity="0.8" />
      <path d="M135 178V160" stroke={C.gold} strokeWidth="1.6" />
      <path d="M135 146a7 7 0 1 0 5 11.5a5.6 5.6 0 1 1-5-11.5Z" fill={C.goldLight} />
      <g fill={C.gold} opacity="0.9">{[116, 128, 140, 152].map(x => <rect key={x} x={x} y="248" width="4" height="10" rx="2" />)}</g>

      {/* двор с зонтиками */}
      <path d="M0 346H270V480H0Z" fill="#EFE3C8" />
      <path d="M0 346H270" stroke={C.gold} strokeWidth="1" opacity="0.8" />
      {umbrella(40, 372, 30)}
      {umbrella(135, 362, 34)}
      {umbrella(230, 372, 30)}
      {umbrella(88, 408, 28)}
      {umbrella(184, 408, 28)}
      <polygon points={star8(135, 458, 9, 0.72, Math.PI / 8)} fill="none" stroke={C.gold} strokeWidth="1" opacity="0.8" />
    </svg>
  )
}

// ——— 3. Аэропорт Оша: группа с чемоданами (силуэты без лиц) ———
export function VideoAirport({ className, style }) {
  const u = useUid('va')
  // человек: x — центр, h — рост, scarf — платок (округлая голова-капюшон)
  const person = (x, h, fill, scarf) => {
    const top = 420 - h
    return (
      <g fill={fill}>
        {scarf
          ? <path d={`M${x - 9} ${top + 20}C${x - 10} ${top + 4} ${x + 10} ${top + 4} ${x + 9} ${top + 20}C${x + 12} ${top + 26} ${x - 12} ${top + 26} ${x - 9} ${top + 20}Z`} />
          : <circle cx={x} cy={top + 12} r="9" />}
        <path d={`M${x - 14} 420V${top + 44}C${x - 14} ${top + 30} ${x - 8} ${top + 25} ${x} ${top + 25}C${x + 8} ${top + 25} ${x + 14} ${top + 30} ${x + 14} ${top + 44}V420Z`} />
        {scarf && <path d={`M${x - 16} 420L${x - 13} ${top + 50}H${x + 13}L${x + 16} 420Z`} />}
      </g>
    )
  }
  const suitcase = (x, h, color) => (
    <g>
      <rect x={x} y={420 - h} width="20" height={h} rx="4" fill={color} />
      <path d={`M${x + 6} ${420 - h}V${420 - h - 12}H${x + 14}V${420 - h}`} fill="none" stroke={color} strokeWidth="2.4" />
      <path d={`M${x + 4} ${420 - h + 8}H${x + 16}`} stroke={C.gold} strokeWidth="1.2" opacity="0.8" />
      <circle cx={x + 4} cy="422" r="2" fill={C.ink} />
      <circle cx={x + 16} cy="422" r="2" fill={C.ink} />
    </g>
  )
  return (
    <svg viewBox="0 0 270 480" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <Sky id={`${u}-sky`} warm="#F0C98E" />
        <linearGradient id={`${u}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F6A57" />
          <stop offset="1" stopColor="#1C4D40" />
        </linearGradient>
        <linearGradient id={`${u}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9D9B6" />
          <stop offset="1" stopColor="#D8C49C" />
        </linearGradient>
      </defs>
      <rect width="270" height="480" fill={`url(#${u}-sky)`} />
      <Stars seed={11} count={14} maxY={120} />
      <path d={sparkle(230, 56, 5)} fill={C.goldLight} />

      {/* взлетающий самолёт вдали */}
      <path d="M40 160C90 140 150 118 214 84" fill="none" stroke={C.goldLight} strokeWidth="1.6" strokeDasharray="0.1 8" strokeLinecap="round" />
      <g transform="translate(222 80) rotate(-28)">
        <path d="M-18 0C-18-3-15-4-11-4H12C17-4 20-2 21 0C20 2 17 4 12 4H-11C-15 4-18 3-18 0Z" fill="#FFF8E8" />
        <path d="M-16-3L-20-12H-16L-10-4Z" fill="#FFF8E8" />
        <path d="M-2 2L-10 12H-5L6 3Z" fill="#F2E4C4" />
      </g>

      {/* здание терминала: стеклянный фасад с золотыми рамами */}
      <path d="M0 214L270 194V350H0Z" fill={`url(#${u}-glass)`} />
      <path d="M0 214L270 194" stroke={C.goldLight} strokeWidth="1.6" />
      <g stroke={C.gold} strokeWidth="1" opacity="0.55">
        {[30, 70, 110, 150, 190, 230].map(x => <path key={x} d={`M${x} ${212 - x * 0.074}V350`} />)}
        <path d="M0 280H270" />
      </g>
      <g fill="#F7DBA6" opacity="0.35">
        <rect x="74" y="226" width="34" height="50" />
        <rect x="154" y="220" width="34" height="56" />
      </g>
      {/* табло «Ош» над входом */}
      <rect x="92" y="290" width="86" height="24" rx="4" fill={C.night} stroke={C.gold} strokeWidth="1" />
      <g fill={C.goldLight}>{[102, 114, 126, 138, 150, 162].map(x => <rect key={x} x={x} y="298" width="8" height="8" rx="1.5" opacity="0.85" />)}</g>

      {/* пол */}
      <path d="M0 350H270V480H0Z" fill={`url(#${u}-floor)`} />
      <path d="M0 350H270" stroke={C.gold} strokeWidth="1.2" opacity="0.8" />
      <ellipse cx="135" cy="426" rx="120" ry="8" fill={C.green} opacity="0.12" />

      {/* группа */}
      {suitcase(22, 34, '#2C6350')}
      {person(62, 96, C.green, true)}
      {person(96, 104, C.night, false)}
      {suitcase(114, 40, C.gold)}
      {person(156, 92, '#1E5544', true)}
      {person(190, 108, C.night, false)}
      {suitcase(210, 30, '#2C6350')}
      {person(244, 84, C.green, false)}
    </svg>
  )
}

export const VIDEO_ART = { plane: VideoPlane, medina: VideoMedina, airport: VideoAirport }
