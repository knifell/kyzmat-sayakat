import { C, useUid, useReducedMotion, sparkle } from './_shared.jsx'

// Главная сцена: рассвет, полумесяц, мечеть вдали, дюны, пальмы, траектория самолёта.
// Композиция держится в центре (x≈385…815), чтобы на телефоне при обрезке «slice» всё главное было видно.

// Детерминированный «случайный» генератор, чтобы звёзды не прыгали между рендерами
function rng(seed) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const R = rng(7)
const STARS = Array.from({ length: 70 }, () => {
  const x = R() * 1200
  const y = Math.pow(R(), 1.6) * 400 // гуще наверху
  return { x: +x.toFixed(1), y: +y.toFixed(1), r: +(0.6 + R() * 1.3).toFixed(2), o: +(0.35 + R() * 0.6).toFixed(2), d: +(R() * 6).toFixed(2) }
}).filter(s => Math.hypot(s.x - 742, s.y - 168) > 70)
const SPARKS = [
  [520, 120, 7], [880, 260, 6], [300, 200, 6], [640, 60, 5], [1060, 110, 8], [140, 90, 7], [450, 300, 4],
]

// Траектория самолёта (кубическая Безье)
const P = [[-30, 790], [180, 520], [420, 300], [1240, 210]]
const FLIGHT = `M${P[0]}C${P[1]} ${P[2]} ${P[3]}`
function bez(t) {
  const u = 1 - t
  const x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0]
  const y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]
  const dx = 3 * u * u * (P[1][0] - P[0][0]) + 6 * u * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0])
  const dy = 3 * u * u * (P[1][1] - P[0][1]) + 6 * u * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1])
  return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI }
}
const PLANE_AT = bez(0.71)

// Самолёт сверху, нос смотрит вправо (+x), центр в 0,0
const PLANE_D = 'M19 0C19-1.7 16.8-2.6 13.5-2.6H5L-3.5-15H-8L-3.2-2.6H-11.5L-15.5-8H-18.5L-16 0L-18.5 8H-15.5L-11.5 2.6H-3.2L-8 15H-3.5L5 2.6H13.5C16.8 2.6 19 1.7 19 0Z'

// Пальма: x,y — основание ствола, h — высота, lean — наклон верхушки, s — масштаб листьев
function Palm({ x, y, h, lean = 0, s = 1, fill, spine, nuts }) {
  const tx = x + lean, ty = y - h
  const w0 = 9 * s, w1 = 5 * s
  const trunk = `M${x - w0 / 2} ${y}Q${x + lean * 0.15 - w0 / 2} ${y - h * 0.55} ${tx - w1 / 2} ${ty}L${tx + w1 / 2} ${ty}Q${x + lean * 0.15 + w0 / 2} ${y - h * 0.55} ${x + w0 / 2} ${y}Z`
  const L = 70 * s
  const leaf = `M0 0Q${L * 0.5} ${-L * 0.24} ${L} ${L * 0.34}Q${L * 0.46} ${L * 0.06} 0 0Z`
  const vein = `M0 0Q${L * 0.5} ${-L * 0.1} ${L * 0.96} ${L * 0.3}`
  const fronds = [
    [-72, 0.78], [-38, 1], [-6, 0.98], [24, 0.82],
  ]
  // кольца ствола
  const rings = []
  for (let i = 1; i < 9; i++) {
    const t = i / 9
    const cx = x + (tx - x) * t * t * 0.6 + (tx - x) * t * 0.4
    const cy = y - h * t
    const ww = (w0 + (w1 - w0) * t) / 2
    rings.push(`M${(cx - ww).toFixed(1)} ${cy.toFixed(1)}q${ww.toFixed(1)} ${(2.4 * s).toFixed(1)} ${(ww * 2).toFixed(1)} 0`)
  }
  return (
    <g>
      <path d={trunk} fill={fill} />
      <path d={rings.join('')} fill="none" stroke={spine} strokeWidth={0.9 * s} opacity="0.55" />
      <g transform={`translate(${tx} ${ty})`}>
        {fronds.map(([a, k], i) => (
          <g key={'r' + i} transform={`rotate(${a}) scale(${k})`}>
            <path d={leaf} fill={fill} />
            <path d={vein} fill="none" stroke={spine} strokeWidth={0.9} opacity="0.6" />
          </g>
        ))}
        {fronds.map(([a, k], i) => (
          <g key={'l' + i} transform={`scale(-1 1) rotate(${a + 4}) scale(${k * 0.96})`}>
            <path d={leaf} fill={fill} />
            <path d={vein} fill="none" stroke={spine} strokeWidth={0.9} opacity="0.6" />
          </g>
        ))}
        <g transform={`rotate(-96) scale(${0.62})`}><path d={leaf} fill={fill} /></g>
        {nuts && <>
          <circle cx={-3 * s} cy={5 * s} r={3.2 * s} fill={nuts} />
          <circle cx={3.5 * s} cy={6 * s} r={3 * s} fill={nuts} />
          <circle cx={0} cy={9 * s} r={2.8 * s} fill={nuts} />
        </>}
      </g>
    </g>
  )
}

// Минарет в османском стиле: x — центр, base — низ, top — верх ствола
function Minaret({ x, base, top, w = 14, fill, gold }) {
  const bh = (base - top)
  const b1 = top + bh * 0.38, b2 = top + bh * 0.08
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={bh} fill={fill} />
      {[b1, b2].map((by, i) => (
        <g key={i}>
          <rect x={x - w / 2 - 4} y={by} width={w + 8} height={4} rx="1" fill={fill} />
          <path d={`M${x - w / 2} ${by + 4}L${x - w / 2 + 3} ${by + 9}H${x + w / 2 - 3}L${x + w / 2} ${by + 4}Z`} fill={fill} />
          <path d={`M${x - w / 2 - 4} ${by}H${x + w / 2 + 4}`} stroke={gold} strokeWidth="0.8" opacity="0.7" />
        </g>
      ))}
      <path d={`M${x - w / 2 - 1} ${top}L${x} ${top - w * 2.9}L${x + w / 2 + 1} ${top}Z`} fill={fill} />
      <path d={`M${x} ${top - w * 2.9}V${top - w * 2.9 - 9}`} stroke={gold} strokeWidth="1.2" />
      <circle cx={x} cy={top - w * 2.9 - 11} r="2" fill={gold} />
    </g>
  )
}

export default function HeroScene({ animate = true, className, style, preserveAspectRatio = 'xMidYMid slice' }) {
  const u = useUid('hero')
  const reduced = useReducedMotion()
  const motion = animate && !reduced
  const id = (n) => `${u}-${n}`
  const url = (n) => `url(#${u}-${n})`

  // Окна галереи мечети (тёплый свет изнутри)
  const windows = []
  for (let wx = 492; wx <= 700; wx += 26) {
    if (wx > 560 && wx < 640) continue
    windows.push(`M${wx} 592V578a5 5 0 0 1 10 0V592Z`)
  }

  return (
    <svg viewBox="0 0 1200 800" width="100%" height="100%" preserveAspectRatio={preserveAspectRatio}
      className={className} style={style} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.night} />
          <stop offset="0.26" stopColor={C.green} />
          <stop offset="0.48" stopColor="#3A7560" />
          <stop offset="0.61" stopColor="#B4AC80" />
          <stop offset="0.7" stopColor="#E8C08B" />
          <stop offset="0.78" stopColor="#F6DCA8" />
        </linearGradient>
        <radialGradient id={id('sun')} cx="600" cy="610" r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF1CF" stopOpacity="1" />
          <stop offset="0.25" stopColor="#F4CF92" stopOpacity="0.75" />
          <stop offset="0.6" stopColor="#E9B57E" stopOpacity="0.18" />
          <stop offset="1" stopColor="#E9B57E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('moonGlow')} cx="742" cy="168" r="140" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.goldLight} stopOpacity="0.35" />
          <stop offset="1" stopColor={C.goldLight} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('moon')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="1" stopColor={C.goldLight} />
        </linearGradient>
        <mask id={id('crescent')}>
          <circle cx="742" cy="168" r="40" fill="#fff" />
          <circle cx="760" cy="156" r="35" fill="#000" />
        </mask>
        <linearGradient id={id('mosque')} x1="0" y1="400" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2C6350" />
          <stop offset="1" stopColor="#5D8670" />
        </linearGradient>
        <linearGradient id={id('far')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9B88B" />
          <stop offset="1" stopColor="#C9A47A" />
        </linearGradient>
        <linearGradient id={id('mid')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3C7660" />
          <stop offset="1" stopColor="#1E5544" />
        </linearGradient>
        <linearGradient id={id('near')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.green} />
          <stop offset="1" stopColor={C.night} />
        </linearGradient>
        <linearGradient id={id('front')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.night} />
          <stop offset="1" stopColor={C.ink} />
        </linearGradient>
        <linearGradient id={id('trail')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.goldLight} stopOpacity="0" />
          <stop offset="0.25" stopColor={C.goldLight} stopOpacity="0.9" />
          <stop offset="0.85" stopColor={C.goldLight} stopOpacity="0.9" />
          <stop offset="1" stopColor={C.goldLight} stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={id('cloud')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFF3DA" stopOpacity="0" />
          <stop offset="0.3" stopColor="#FFF3DA" stopOpacity="0.6" />
          <stop offset="0.7" stopColor="#FFF3DA" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFF3DA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('domeLight')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFE7B8" stopOpacity="0" />
          <stop offset="0.55" stopColor="#FFE7B8" stopOpacity="0" />
          <stop offset="1" stopColor="#FFE7B8" stopOpacity="0.28" />
        </linearGradient>
        <path id={id('flight')} d={FLIGHT} />
      </defs>

      <style>{`
        .ks-tw{animation:ks-tw 4.8s ease-in-out infinite}
        .ks-spark{animation:ks-sp 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
        .ks-dash{animation:ks-dash 2.4s linear infinite}
        @keyframes ks-tw{0%,100%{opacity:1}50%{opacity:.25}}
        @keyframes ks-sp{0%,100%{opacity:.95;transform:scale(1)}50%{opacity:.45;transform:scale(.7)}}
        @keyframes ks-dash{to{stroke-dashoffset:-20}}
        @media (prefers-reduced-motion: reduce){.ks-tw,.ks-spark,.ks-dash{animation:none}}
      `}</style>

      {/* Небо и рассветное свечение */}
      <rect width="1200" height="800" fill={url('sky')} />
      <rect width="1200" height="800" fill={url('sun')} />

      {/* Звёзды */}
      <g fill="#FFF6E0">
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o * (1 - s.y / 520)}
            className={motion && i % 3 === 0 ? 'ks-tw' : undefined}
            style={motion && i % 3 === 0 ? { animationDelay: `${s.d}s` } : undefined} />
        ))}
      </g>
      <g fill={C.goldLight}>
        {SPARKS.map(([x, y, r], i) => (
          <path key={i} d={sparkle(x, y, r)} className={motion ? 'ks-spark' : undefined}
            style={motion ? { animationDelay: `${i * 0.9}s` } : undefined} />
        ))}
      </g>

      {/* Полумесяц */}
      <circle cx="742" cy="168" r="140" fill={url('moonGlow')} />
      <rect x="690" y="120" width="110" height="100" fill={url('moon')} mask={url('crescent')} />

      {/* Тонкое золотое кольцо-ореол за мечетью */}
      <circle cx="600" cy="520" r="232" fill="none" stroke={C.goldLight} strokeWidth="1" opacity="0.45" />
      <circle cx="600" cy="520" r="246" fill="none" stroke={C.goldLight} strokeWidth="0.8" strokeDasharray="1 7" strokeLinecap="round" opacity="0.55" />

      {/* Лёгкие облака у горизонта */}
      <g fill={url('cloud')}>
        <rect x="90" y="472" width="300" height="5" rx="2.5" />
        <rect x="170" y="485" width="200" height="3.5" rx="1.75" opacity="0.7" />
        <rect x="820" y="456" width="270" height="5" rx="2.5" />
        <rect x="870" y="469" width="170" height="3.5" rx="1.75" opacity="0.7" />
        <rect x="300" y="520" width="150" height="3" rx="1.5" opacity="0.6" />
        <rect x="760" y="512" width="140" height="3" rx="1.5" opacity="0.6" />
      </g>

      {/* Дальний гребень — тёплая дымка */}
      <path d="M0 606C170 578 330 592 470 590C620 588 760 580 900 586C1020 591 1110 582 1200 574V800H0Z" fill={url('far')} opacity="0.9" />

      {/* Мечеть вдали */}
      <g fill={url('mosque')}>
        <Minaret x={418} base={600} top={470} w={12} fill={url('mosque')} gold={C.goldLight} />
        <Minaret x={782} base={600} top={470} w={12} fill={url('mosque')} gold={C.goldLight} />
        <Minaret x={462} base={600} top={420} w={14} fill={url('mosque')} gold={C.goldLight} />
        <Minaret x={738} base={600} top={420} w={14} fill={url('mosque')} gold={C.goldLight} />
        {/* галерея */}
        <rect x="478" y="548" width="244" height="54" />
        <rect x="474" y="544" width="252" height="6" rx="1.5" />
        {/* малые купола */}
        <path d="M486 548C486 527 499 516 512 512C525 516 538 527 538 548Z" />
        <path d="M662 548C662 527 675 516 688 512C701 516 714 527 714 548Z" />
        <path d="M512 512V502M688 512V502" stroke={C.goldLight} strokeWidth="1" />
        {/* барабан и главный купол */}
        <rect x="546" y="510" width="108" height="36" />
        <rect x="540" y="506" width="120" height="6" rx="1.5" />
        <path d="M546 508C546 462 572 440 600 432C628 440 654 462 654 508Z" />
      </g>
      {/* свет рассвета на куполах (справа-снизу, со стороны солнца) */}
      <path d="M546 508C546 462 572 440 600 432C628 440 654 462 654 508Z" fill={url('domeLight')} />
      <path d="M486 548C486 527 499 516 512 512C525 516 538 527 538 548ZM662 548C662 527 675 516 688 512C701 516 714 527 714 548Z" fill={url('domeLight')} />
      {/* золотые линии и детали мечети */}
      <path d="M546 508C546 462 572 440 600 432C628 440 654 462 654 508" fill="none" stroke={C.goldLight} strokeWidth="1.1" opacity="0.8" />
      <path d="M600 432V412" stroke={C.goldLight} strokeWidth="1.4" />
      <path d="M600 394a8 8 0 1 0 6 13a6.4 6.4 0 1 1-6-13Z" fill={C.goldLight} />
      <path d="M474 544H726" stroke={C.goldLight} strokeWidth="0.9" opacity="0.7" />
      <g fill="#F7DBA6" opacity="0.85">
        {windows.map((d, i) => <path key={i} d={d} />)}
        <path d="M586 600V566a14 14 0 0 1 28 0V600Z" />
        {[556, 574, 626, 644].map(x => <path key={x} d={`M${x - 3} 528v-6a3 3 0 0 1 6 0v6z`} />)}
      </g>
      <path d="M586 600V566a14 14 0 0 1 28 0V600" fill="none" stroke={C.gold} strokeWidth="1" />

      {/* Средний план: дюны и пальмы */}
      <Palm x={352} y={640} h={120} lean={-14} s={0.8} fill="#2A6652" spine="#5E9580" />
      <Palm x={318} y={648} h={88} lean={10} s={0.66} fill="#2A6652" spine="#5E9580" />
      <Palm x={850} y={636} h={128} lean={16} s={0.82} fill="#2A6652" spine="#5E9580" />
      <Palm x={892} y={646} h={84} lean={-6} s={0.62} fill="#2A6652" spine="#5E9580" />
      <path d="M0 640C140 612 280 618 400 628C520 638 560 612 680 610C800 608 930 640 1060 626C1120 620 1170 612 1200 606V800H0Z" fill={url('mid')} />
      <path d="M0 640C140 612 280 618 400 628C520 638 560 612 680 610C800 608 930 640 1060 626C1120 620 1170 612 1200 606" fill="none" stroke={C.goldLight} strokeWidth="1.2" opacity="0.55" />

      {/* Ближний план */}
      <path d="M0 704C160 664 330 676 470 694C600 711 700 690 820 676C960 660 1080 672 1200 690V800H0Z" fill={url('near')} />
      <path d="M0 704C160 664 330 676 470 694C600 711 700 690 820 676C960 660 1080 672 1200 690" fill="none" stroke={C.gold} strokeWidth="1.4" opacity="0.7" />
      <Palm x={400} y={712} h={112} lean={-10} s={0.78} fill="#0D3A2F" spine="#2A6A57" />
      <Palm x={436} y={716} h={74} lean={8} s={0.6} fill="#0D3A2F" spine="#2A6A57" />
      <Palm x={806} y={704} h={122} lean={12} s={0.82} fill="#0D3A2F" spine="#2A6A57" />
      <Palm x={120} y={760} h={250} lean={34} s={1.35} fill={C.night} spine="#1F5A49" nuts="#08221C" />
      <Palm x={46} y={770} h={170} lean={-18} s={1.05} fill={C.night} spine="#1F5A49" />
      <Palm x={1096} y={756} h={236} lean={-30} s={1.3} fill={C.night} spine="#1F5A49" nuts="#08221C" />
      <path d="M0 772C260 738 520 762 760 770C940 776 1080 752 1200 742V800H0Z" fill={url('front')} />
      <path d="M0 772C260 738 520 762 760 770C940 776 1080 752 1200 742" fill="none" stroke={C.gold} strokeWidth="1" opacity="0.5" />

      {/* Траектория и самолёт */}
      <use href={`#${id('flight')}`} fill="none" stroke={url('trail')} strokeWidth="2.2" strokeLinecap="round"
        strokeDasharray="0.1 10" className={motion ? 'ks-dash' : undefined} />
      {motion ? (
        <g>
          <g opacity="0">
            <circle r="22" fill={C.goldLight} opacity="0.25" />
            <path d={PLANE_D} fill="#FFF8E8" stroke={C.gold} strokeWidth="1.1" strokeLinejoin="round" />
            <animateMotion dur="16s" repeatCount="indefinite" rotate="auto" keyPoints="0.18;0.96" keyTimes="0;1" calcMode="linear">
              <mpath href={`#${id('flight')}`} />
            </animateMotion>
            <animate attributeName="opacity" dur="16s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;0.08;0.88;1" />
          </g>
        </g>
      ) : (
        <g transform={`translate(${PLANE_AT.x.toFixed(1)} ${PLANE_AT.y.toFixed(1)}) rotate(${PLANE_AT.a.toFixed(1)})`}>
          <circle r="22" fill={C.goldLight} opacity="0.25" />
          <path d={PLANE_D} fill="#FFF8E8" stroke={C.gold} strokeWidth="1.1" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}
