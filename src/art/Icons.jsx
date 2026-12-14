import { C } from './_shared.jsx'

// Единый набор иконок 24×24: линия 1.75px (currentColor) + один золотой акцент-заливка.
// a — золотой акцент (рисуется под линией), s — линии.
const I = {
  visa: {
    a: <circle cx="12" cy="10" r="3.4" />,
    s: <><rect x="4.75" y="3" width="14.5" height="18" rx="2.2" /><circle cx="12" cy="10" r="3.4" /><path d="M9 16.5h6" /></>,
  },
  plane: {
    a: <path transform="rotate(45 12 12)" d="M12 2.4c-.9 0-1.4.9-1.4 1.9v5.3L3.2 13.9v1.9l7.4-2.2v4.3l-2 1.5v1.4L12 20l3.4.8v-1.4l-2-1.5v-4.3l7.4 2.2v-1.9l-7.4-4.3V4.3c0-1-.5-1.9-1.4-1.9z" />,
    s: <path transform="rotate(45 12 12)" d="M12 2.4c-.9 0-1.4.9-1.4 1.9v5.3L3.2 13.9v1.9l7.4-2.2v4.3l-2 1.5v1.4L12 20l3.4.8v-1.4l-2-1.5v-4.3l7.4 2.2v-1.9l-7.4-4.3V4.3c0-1-.5-1.9-1.4-1.9z" />,
  },
  hotel: {
    a: <path d="M8.5 21v-3a1.5 1.5 0 0 1 3 0v3z" />,
    s: <><path d="M4.5 21V5.5A1.5 1.5 0 0 1 6 4h8a1.5 1.5 0 0 1 1.5 1.5V21M15.5 10H19a.5.5 0 0 1 .5.5V21M2.5 21h19M8 8h.01M12 8h.01M8 12h.01M12 12h.01M18 13.5v.01M18 17v.01" /><path d="M8.5 21v-3a1.5 1.5 0 0 1 3 0v3" /></>,
  },
  food: {
    a: <path d="M4.5 16.5a7.5 7.5 0 0 1 15 0z" />,
    s: <><path d="M4.5 16.5a7.5 7.5 0 0 1 15 0zM2.5 19.5h19M12 9V7.5" /><circle cx="12" cy="6" r="1.4" /></>,
  },
  bus: {
    a: <rect x="6.5" y="6.5" width="11" height="4.5" rx="1" />,
    s: <><rect x="4.5" y="3.5" width="15" height="14" rx="2.6" /><path d="M4.5 12.5h15M8 17.5V20M16 17.5V20M8 15h.01M16 15h.01M2.5 8v2.5M21.5 8v2.5" /><rect x="6.5" y="6.5" width="11" height="4.5" rx="1" /></>,
  },
  guide: {
    a: <path d="M16.5 4h4.2l-1.3 2.2 1.3 2.3h-4.2z" />,
    s: <><circle cx="9" cy="7" r="2.8" /><path d="M3.5 20.5v-2.6a4.4 4.4 0 0 1 4.4-4.4h2.2a4.4 4.4 0 0 1 4.4 4.4v2.6M16.5 21V4h4.2l-1.3 2.2 1.3 2.3h-4.2" /></>,
  },
  ziyarat: {
    a: <path d="M5 13c0-3.2 2.6-4.6 5-6.8 2.4 2.2 5 3.6 5 6.8z" />,
    s: <><path d="M5 13c0-3.2 2.6-4.6 5-6.8 2.4 2.2 5 3.6 5 6.8zM10 6.2V4M5 13v8M15 13v8M2.5 21h19M8.5 21v-2.6a1.5 1.5 0 0 1 3 0V21M17.5 21V10.5h3V21M17.5 10.5 19 6.5l1.5 4M19 6.5V5" /></>,
  },
  chat: {
    a: <><circle cx="8.2" cy="10.6" r="1.25" /><circle cx="12" cy="10.6" r="1.25" /><circle cx="15.8" cy="10.6" r="1.25" /></>,
    s: <path d="M5.6 4h12.8A2.6 2.6 0 0 1 21 6.6v8a2.6 2.6 0 0 1-2.6 2.6H10.5L6 20.6v-3.4h-.4A2.6 2.6 0 0 1 3 14.6v-8A2.6 2.6 0 0 1 5.6 4z" />,
  },
  check: {
    a: <circle cx="12" cy="12" r="8.75" opacity="0.32" />,
    s: <><circle cx="12" cy="12" r="8.75" /><path d="M8 12.4l2.8 2.8L16.2 9.6" /></>,
  },
  arrow: {
    s: <path d="M4 12h15.5M13.5 6l6 6-6 6" />,
  },
  whatsapp: {
    a: <path d="M9.3 7.9c.3-.3.8-.2 1 .2l.8 1.7c.1.3.1.6-.1.8l-.6.7c.6 1.3 1.7 2.4 3 3l.7-.6c.2-.2.5-.2.8-.1l1.7.8c.4.2.5.7.2 1l-.7.7c-.6.6-1.4.8-2.2.5-2.5-1-4.5-3-5.5-5.5-.3-.8-.1-1.6.5-2.2z" />,
    s: <><path d="M12 3.4a8.6 8.6 0 0 0-7.5 12.8L3.3 20.7l4.6-1.2A8.6 8.6 0 1 0 12 3.4z" /><path strokeWidth="1.2" d="M9.3 7.9c.3-.3.8-.2 1 .2l.8 1.7c.1.3.1.6-.1.8l-.6.7c.6 1.3 1.7 2.4 3 3l.7-.6c.2-.2.5-.2.8-.1l1.7.8c.4.2.5.7.2 1l-.7.7c-.6.6-1.4.8-2.2.5-2.5-1-4.5-3-5.5-5.5-.3-.8-.1-1.6.5-2.2z" /></>,
  },
  menu: {
    a: <circle cx="19.2" cy="17" r="1.6" />,
    s: <path d="M4 7h16M4 12h16M4 17h11" />,
  },
  close: {
    s: <path d="M6 6l12 12M18 6 6 18" />,
  },
  'chevron-down': {
    s: <path d="M6 9.5l6 6 6-6" />,
  },
  calendar: {
    a: <rect x="7" y="13" width="4.5" height="4" rx="0.9" />,
    s: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.6" /><path d="M3.5 10h17M8 3v4M16 3v4M15 15h.01" /><rect x="7" y="13" width="4.5" height="4" rx="0.9" /></>,
  },
  users: {
    a: <circle cx="9" cy="8" r="3.2" />,
    s: <><circle cx="9" cy="8" r="3.2" /><path d="M2.8 20v-1.2a4.8 4.8 0 0 1 4.8-4.8h2.8a4.8 4.8 0 0 1 4.8 4.8V20M15.6 4.9a3.2 3.2 0 0 1 0 6.2M18 14.2a4.8 4.8 0 0 1 3.2 4.5V20" /></>,
  },
  phone: {
    a: <path d="M6.6 3.5h2.2c.5 0 .9.3 1 .8l.8 3.4c.1.4-.1.9-.4 1.1L8.5 10c1.2 2.5 3 4.3 5.5 5.5l1.2-1.7c.2-.3.7-.5 1.1-.4l3.4.8c.5.1.8.5.8 1v2.2c0 1.1-.9 2-2 2C10.8 19.4 4.6 13.2 4.6 5.5c0-1.1.9-2 2-2z" opacity="0.55" />,
    s: <path d="M6.6 3.5h2.2c.5 0 .9.3 1 .8l.8 3.4c.1.4-.1.9-.4 1.1L8.5 10c1.2 2.5 3 4.3 5.5 5.5l1.2-1.7c.2-.3.7-.5 1.1-.4l3.4.8c.5.1.8.5.8 1v2.2c0 1.1-.9 2-2 2C10.8 19.4 4.6 13.2 4.6 5.5c0-1.1.9-2 2-2z" />,
  },
  pin: {
    a: <circle cx="12" cy="10" r="2.6" />,
    s: <><path d="M12 21.2s-6.6-5.7-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.5-6.6 11.2-6.6 11.2z" /><circle cx="12" cy="10" r="2.6" /></>,
  },
  clock: {
    a: <path d="M12 12V3.25a8.75 8.75 0 0 1 7.6 4.4z" opacity="0.6" />,
    s: <><circle cx="12" cy="12" r="8.75" /><path d="M12 7.2V12l3.2 2.1" /></>,
  },
  star: {
    a: <path d="M12 3.4l2.6 5.3 5.8.85-4.2 4.1 1 5.8L12 16.7l-5.2 2.75 1-5.8-4.2-4.1 5.8-.85z" />,
    s: <path d="M12 3.4l2.6 5.3 5.8.85-4.2 4.1 1 5.8L12 16.7l-5.2 2.75 1-5.8-4.2-4.1 5.8-.85z" />,
  },
  tiktok: {
    a: <circle cx="10" cy="15.4" r="3.6" />,
    s: <><circle cx="10" cy="15.4" r="3.6" /><path d="M13.6 15.4V3.5c.4 2.6 2.4 4.6 5.4 4.8" /></>,
  },
  instagram: {
    a: <circle cx="17.1" cy="6.9" r="1.3" />,
    s: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /></>,
  },
  facebook: {
    a: <circle cx="12" cy="12" r="8.75" opacity="0.32" />,
    s: <><circle cx="12" cy="12" r="8.75" /><path d="M15.4 7.6h-1.5c-1.2 0-2 .9-2 2.1v11.1M9.4 12.8h5.2" /></>,
  },
  plus: {
    s: <path d="M12 5v14M5 12h14" />,
  },
  minus: {
    s: <path d="M5 12h14" />,
  },
}

export const ICON_NAMES = Object.keys(I)

// <Icon name="visa" size={24} /> — цвет линий = currentColor; accent — цвет золотой заливки (false — без неё)
export function Icon({ name, size = 24, accent = C.gold, strokeWidth = 1.75, className, style, title }) {
  const icon = I[name]
  if (!icon) return null
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style}
      aria-hidden={title ? undefined : 'true'} role={title ? 'img' : undefined} focusable="false">
      {title && <title>{title}</title>}
      {accent && icon.a && <g fill={accent} stroke="none">{icon.a}</g>}
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">{icon.s}</g>
    </svg>
  )
}

export const Icons = I
export default Icon
