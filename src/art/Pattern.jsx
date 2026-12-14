import { C, useUid, star8 } from './_shared.jsx'

// Бесшовный узор «звезда и крест» (хатам) — классическая исламская геометрия.
// <Pattern color="#C9A04A" opacity={0.18} size={96} strokeWidth={1} />
// Заполняет родителя (width/height 100%). Ставьте в абсолютный слой под контентом.
export default function Pattern({ color = C.gold, opacity = 0.18, size = 96, strokeWidth = 1, className, style }) {
  const uid = useUid('girih')
  const s = size
  const h = s / 2
  const R = h // звёзды касаются друг друга лучами, между ними сами собой получаются кресты
  const Q = 0.7654 // две наложенные квадрата (рубь-эль-хизб)
  const corners = [[0, 0], [s, 0], [0, s], [s, s]]
  return (
    <svg className={className} style={style} width="100%" height="100%" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={uid} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round">
            {corners.map(([x, y], i) => (
              <g key={i}>
                <polygon points={star8(x, y, R, Q, 0)} />
                <polygon points={star8(x, y, R * 0.56, Q, Math.PI / 8)} />
                <circle cx={x} cy={y} r={R * 0.16} />
              </g>
            ))}
            <path d={`M${h} ${h - s * 0.09}L${h + s * 0.09} ${h}L${h} ${h + s * 0.09}L${h - s * 0.09} ${h}Z`} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${uid})`} opacity={opacity} />
    </svg>
  )
}
