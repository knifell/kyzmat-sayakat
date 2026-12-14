import { C, useUid, star8, sparkle } from './_shared.jsx'

// 'dark' / 'onDark' — для тёмного фона, 'light' / 'onLight' — для светлого (синонимы из дизайн-спецификации)
const isDark = v => v === 'dark' || v === 'onDark'

// Знак: восьмиконечная звезда (рубь-эль-хизб) с полумесяцем внутри. Центр 32,32, размер 64.
function Mark({ variant, uid }) {
  const dark = isDark(variant)
  const line = dark ? C.goldLight : C.gold
  const moon = C.goldLight
  return (
    <g>
      <mask id={`${uid}-cr`}>
        <rect width="64" height="64" fill="#fff" />
        <circle cx="35.6" cy="29.4" r="9.6" fill="#000" />
      </mask>
      <polygon points={star8(32, 32, 30, 0.83, Math.PI / 8)} fill={dark ? 'rgba(226,194,119,0.08)' : C.green} stroke={line} strokeWidth="1.4" strokeLinejoin="round" />
      <polygon points={star8(32, 32, 25.5, 0.83, Math.PI / 8)} fill="none" stroke={line} strokeWidth="0.8" strokeLinejoin="round" opacity="0.8" />
      <circle cx="32" cy="32" r="17" fill="none" stroke={line} strokeWidth="0.8" opacity="0.6" />
      <circle cx="31" cy="33" r="11.2" fill={moon} mask={`url(#${uid}-cr)`} />
      <path d={sparkle(38.6, 35.4, 3.6)} fill={moon} />
    </g>
  )
}

// <Logo variant="light|dark" mark={false} tagline="Умра сапарлары" decorative />
// mark — только знак без текста. decorative — скрыть от экранного диктора (если имя уже есть у ссылки).
export default function Logo({ variant = 'light', mark = false, tagline, title = 'Кызмат Саякат', className, style, height, decorative = false }) {
  const uid = useUid('logo')
  const dark = isDark(variant)
  const text = dark ? C.stone : C.green
  const sub = dark ? C.goldLight : C.gold
  const a11y = decorative ? { 'aria-hidden': 'true', focusable: 'false' } : { role: 'img', 'aria-label': title }
  if (mark) {
    return (
      <svg viewBox="0 0 64 64" width={height || '100%'} height={height} className={className} style={style} {...a11y}>
        {!decorative && <title>{title}</title>}
        <Mark variant={variant} uid={uid} />
      </svg>
    )
  }
  const w = 292
  return (
    <svg viewBox={`0 0 ${w} 64`} width={height ? (height * w) / 64 : '100%'} height={height} className={className} style={style} {...a11y}>
      {!decorative && <title>{title}</title>}
      <Mark variant={variant} uid={uid} />
      <text x="78" y={tagline ? 33 : 42} fill={text}
        style={{ fontFamily: "Alegreya, 'Iowan Old Style', Georgia, serif", fontWeight: 700, fontSize: tagline ? 28 : 30, letterSpacing: '0.1px' }}>
        Кызмат Саякат
      </text>
      {tagline && (
        <>
          <path d="M79 43.5h14" stroke={sub} strokeWidth="1" />
          <text x="99" y="47.5" fill={sub}
            style={{ fontFamily: "Manrope, 'Segoe UI', system-ui, sans-serif", fontWeight: 600, fontSize: 10.5, letterSpacing: '0.6px' }}>
            {tagline}
          </text>
        </>
      )}
    </svg>
  )
}
