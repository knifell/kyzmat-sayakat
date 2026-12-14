import { T, WA, GROUPS, PACKAGES } from '../i18n.js'

const NNBSP = ' ' // узкий неразрывный пробел — разделитель тысяч
const NBSP = ' '

// 1550 → «1 550 $» (для экрана)
export function money(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP) + NBSP + '$'
}
// для текста сообщения WhatsApp — обычные пробелы
export function moneyPlain(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' $'
}

const parse = iso => {
  const [y, m, d] = iso.split('-').map(Number)
  return { y, m: m - 1, d: d || 1 }
}

// «14-январь» / «14 января»
export function fmtDate(iso, lang) {
  const { m, d } = parse(iso)
  if (lang === 'ru') return `${d} ${T.ru.monthsGen[m]}`
  return `${d}-${T.ky.months[m].toLowerCase()}`
}
// «2027-жылдын 14-январы» / «14 января 2027»
export function fmtDateYear(iso, lang) {
  const { y, m, d } = parse(iso)
  if (lang === 'ky') return `${y}-жылдын ${d}-${T.ky.monthsPoss[m]}`
  return `${fmtDate(iso, lang)} ${y}`
}
// «2027-02» → «2027-жыл, февраль» / «Февраль 2027»
export function fmtMonth(ym, lang, withYear = true) {
  const { y, m } = parse(ym)
  const name = T[lang].months[m]
  if (!withYear) return name
  return lang === 'ky' ? `${y}-жыл, ${name.toLowerCase()}` : `${name} ${y}`
}
export const currentMonthKey = () => todayISO().slice(0, 7)

export function todayISO() {
  const d = new Date()
  const p = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

// Только будущие группы, по возрастанию даты
export function upcomingGroups(limit = Infinity) {
  const today = todayISO()
  return GROUPS.filter(g => g.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit)
}
export const groupsOfPkg = pkgId => upcomingGroups().filter(g => !pkgId || pkgId === 'unsure' || g.pkg === pkgId)
export const nextGroupOf = pkgId => upcomingGroups().find(g => g.pkg === pkgId) || null
export const findGroup = date => upcomingGroups().find(g => g.date === date) || null
export const findPkg = id => PACKAGES.find(p => p.id === id) || null

// 6 месяцев вперёд, начиная с текущего: ['2026-12', '2027-01', ...] — два ровных ряда по 3
export function nextMonths(count = 6) {
  const now = new Date()
  const out = []
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
    out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }
  return out
}

export function waLink(text) {
  return `https://wa.me/${WA}` + (text ? `?text=${encodeURIComponent(text)}` : '')
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// Плавно (если можно) прокрутить к элементу и поставить фокус без второго прыжка
export function scrollToEl(el, { focus } = {}) {
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  if (focus) focus.focus({ preventScroll: true })
}
