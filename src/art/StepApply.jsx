import { C, useUid, StepFrame } from './_shared.jsx'

// Шаг 1: заявка — телефон с перепиской в мессенджере
export default function StepApply({ className, style }) {
  const u = useUid('sa')
  return (
    <svg viewBox="0 0 240 240" width="100%" className={className} style={style} aria-hidden="true" focusable="false">
      <StepFrame uid={u}>
        <defs>
          <linearGradient id={`${u}-scr`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFDF8" />
            <stop offset="1" stopColor="#F3ECDD" />
          </linearGradient>
        </defs>
        <g transform="rotate(-7 120 124)">
          {/* тень */}
          <rect x="88" y="54" width="76" height="144" rx="15" fill={C.green} opacity="0.14" transform="translate(5 6)" />
          {/* корпус */}
          <rect x="82" y="50" width="76" height="144" rx="15" fill={C.ink} />
          <rect x="82" y="50" width="76" height="144" rx="15" fill="none" stroke={C.gold} strokeWidth="1" opacity="0.6" />
          {/* экран */}
          <rect x="87" y="56" width="66" height="132" rx="10.5" fill={`url(#${u}-scr)`} />
          <path d="M87 77V66.5A10.5 10.5 0 0 1 97.5 56h45A10.5 10.5 0 0 1 153 66.5V77Z" fill={C.green} />
          <rect x="111" y="59.5" width="18" height="3.5" rx="1.75" fill={C.ink} />
          <circle cx="97" cy="69.5" r="4.5" fill={C.goldLight} />
          <rect x="105" y="66.5" width="26" height="3" rx="1.5" fill="#F2F4F1" opacity="0.9" />
          <rect x="105" y="71.5" width="16" height="2.4" rx="1.2" fill={C.goldLight} opacity="0.8" />
          {/* входящее */}
          <path d="M92 86h36a4.5 4.5 0 0 1 4.5 4.5v8a4.5 4.5 0 0 1-4.5 4.5H96.5L92 107Z" fill={C.sand} />
          <rect x="97" y="90.5" width="28" height="2.6" rx="1.3" fill={C.ink} opacity="0.45" />
          <rect x="97" y="95.8" width="18" height="2.6" rx="1.3" fill={C.ink} opacity="0.3" />
          {/* исходящее */}
          <path d="M148 112h-38a4.5 4.5 0 0 0-4.5 4.5v13a4.5 4.5 0 0 0 4.5 4.5h33.5l4.5 4Z" fill="#D5E6DA" />
          <rect x="110" y="117" width="31" height="2.6" rx="1.3" fill={C.green} opacity="0.65" />
          <rect x="110" y="122.3" width="24" height="2.6" rx="1.3" fill={C.green} opacity="0.45" />
          <path d="M130 129.6l1.6 1.6 3-3.2M134 129.6l1.6 1.6 3-3.2" fill="none" stroke={C.gold} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          {/* печатает… */}
          <path d="M92 144h22a4.5 4.5 0 0 1 4.5 4.5v4a4.5 4.5 0 0 1-4.5 4.5H96.5L92 161Z" fill={C.sand} />
          <circle cx="99.5" cy="150.5" r="1.7" fill={C.green} opacity="0.7" />
          <circle cx="105" cy="150.5" r="1.7" fill={C.green} opacity="0.5" />
          <circle cx="110.5" cy="150.5" r="1.7" fill={C.green} opacity="0.3" />
          {/* поле ввода */}
          <rect x="91" y="172" width="46" height="10" rx="5" fill="#FFFFFF" stroke={C.sand} />
          <circle cx="144" cy="177" r="5.5" fill={C.green} />
          <path d="M141.8 177h4.4M144.4 175l1.8 2-1.8 2" fill="none" stroke={C.goldLight} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {/* значок мессенджера */}
        <g transform="translate(168 70)">
          <circle r="20" fill={C.green} />
          <circle r="20" fill="none" stroke={C.goldLight} strokeWidth="1" opacity="0.8" />
          <path d="M0-10.5A10.5 10.5 0 0 0-9.1 5.2L-10.6 10.6-5 9.1A10.5 10.5 0 1 0 0-10.5Z" fill="none" stroke={C.goldLight} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M-3.4-5.2c.4-.4 1-.3 1.2.2l1 2c.1.4.1.7-.1 1l-.7.8c.7 1.6 2 2.9 3.6 3.6l.8-.7c.3-.2.6-.2 1-.1l2 1c.5.2.6.8.2 1.2l-.8.8c-.7.7-1.7 1-2.6.6-3-1.2-5.4-3.6-6.6-6.6-.4-.9-.1-1.9.6-2.6z" fill={C.goldLight} />
        </g>
      </StepFrame>
    </svg>
  )
}
