// Простые линейные иконки (24×24), цвет — currentColor
const P = {
  visa: 'M4 4h12l4 4v12H4z M16 4v4h4 M8 12h8 M8 16h5',
  plane: 'M2 15l8-3V5a2 2 0 0 1 4 0v7l8 3v2l-8-2v4l3 2v1l-5-1-5 1v-1l3-2v-4l-8 2z',
  hotel: 'M3 21V5h12v16 M15 9h6v12 M7 9h2 M11 9h0 M7 13h2 M11 13h0 M7 17h2 M2 21h20',
  food: 'M6 3v8a2 2 0 0 0 2 2v8 M10 3v8 M4 3v8 M16 21V3c3 2 4 5 4 9h-4',
  bus: 'M4 17V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11z M4 11h16 M7 20v-3 M17 20v-3 M7 14h1 M16 14h1',
  guide: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1-4 4-6 8-6s7 2 8 6',
  ziyarat: 'M12 2l2.5 5 5.5.8-4 3.9.9 5.5L12 14.6 7.1 17.2l.9-5.5-4-3.9 5.5-.8z M5 22h14',
  sim: 'M4 5h16v11H9l-5 4z M8 10h8',
  wa: 'M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z M8.5 8.5c.3 2.6 2.4 5.2 5.5 6.5l1.5-1.5 2 1-.5 1.8c-4 .5-9-4-9.3-8.3L9.5 7l1 2z',
  check: 'M4 12l5 5L20 6',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
}

export default function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name]} />
    </svg>
  )
}
