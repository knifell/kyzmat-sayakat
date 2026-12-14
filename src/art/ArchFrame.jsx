import { C, archPath, star8 } from './_shared.jsx'

// Арка-рамка (силуэт михраба), viewBox 0 0 300 400.
// Кладите поверх/вокруг фото или блока (position:absolute; inset:0).
// Пропсы: color — цвет линии, fill — заливка внутри (по умолчанию нет),
// double — вторая тонкая линия внутри, ornament — звезда над вершиной,
// stretch — растянуть под любой блок (preserveAspectRatio="none", линия не утолщается).
export const ARCH_D = archPath(6, 22, 288, 372)
export const ARCH_INNER_D = archPath(18, 38, 264, 350)

export default function ArchFrame({ color = C.gold, fill = 'none', strokeWidth = 1.5, double = true, ornament = true, stretch = false, className, style }) {
  const vfx = stretch ? 'non-scaling-stroke' : undefined
  return (
    <svg viewBox="0 0 300 400" width="100%" height="100%" preserveAspectRatio={stretch ? 'none' : 'xMidYMid meet'}
      className={className} style={style} aria-hidden="true" focusable="false">
      <path d={ARCH_D} fill={fill} stroke={color} strokeWidth={strokeWidth} vectorEffect={vfx} strokeLinejoin="round" />
      {double && (
        <path d={ARCH_INNER_D} fill="none" stroke={color} strokeWidth={strokeWidth * 0.55} opacity="0.7" vectorEffect={vfx} strokeLinejoin="round" />
      )}
      {double && (
        <path d="M18 394h264" stroke={color} strokeWidth={strokeWidth * 0.55} opacity="0.7" vectorEffect={vfx} />
      )}
      {ornament && !stretch && (
        <g>
          <polygon points={star8(150, 10, 7.5, 0.72, Math.PI / 8)} fill={color} />
          <circle cx="150" cy="10" r="2.2" fill={fill === 'none' ? '#fff' : fill} opacity="0.9" />
        </g>
      )}
    </svg>
  )
}
