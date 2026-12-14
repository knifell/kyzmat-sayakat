import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import useStoredState from '../../hooks/useStoredState.js'
import { findGroup, findPkg, groupsOfPkg, currentMonthKey } from '../../lib/format.js'

const KEY = 'ks-booking-v1'
export const EMPTY = { step: 0, reached: 0, pkg: null, when: null, name: '', people: 1, sent: false }

const Ctx = createContext(null)

// Проверки шагов (0 — пакет, 1 — дата, 2 — о вас)
export function stepValid(s, i) {
  if (i === 0) return !!s.pkg
  if (i === 1) {
    if (!s.when) return false
    if (s.when === 'unsure' || s.when.startsWith('m:')) return true
    const g = findGroup(s.when.slice(2))
    return !!g && groupsOfPkg(s.pkg).some(x => x.date === g.date)
  }
  if (i === 2) return typeof s.name === 'string' && s.name.trim().length >= 2
  return true
}

// Пакет «по факту»: если выбрано «не знаю», но выбрана группа — берём пакет группы
export function effectivePkg(s) {
  if (s.pkg && s.pkg !== 'unsure') return findPkg(s.pkg)
  if (s.when?.startsWith('g:')) {
    const g = findGroup(s.when.slice(2))
    return g ? findPkg(g.pkg) : null
  }
  return null
}

// Строгая проверка того, что лежит в sessionStorage (битые данные не должны ронять страницу)
function sanitize(raw) {
  const s = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  const int = (v, min, max, def) => (Number.isInteger(v) ? Math.min(max, Math.max(min, v)) : def)
  const next = { ...EMPTY }
  if (s.pkg === 'unsure' || (typeof s.pkg === 'string' && findPkg(s.pkg))) next.pkg = s.pkg
  if (typeof s.when === 'string') {
    if (s.when === 'unsure') next.when = 'unsure'
    else if (/^g:\d{4}-\d{2}-\d{2}$/.test(s.when) && findGroup(s.when.slice(2))) next.when = s.when
    // прошедшие месяцы сбрасываем
    else if (/^m:\d{4}-\d{2}$/.test(s.when) && s.when.slice(2) >= currentMonthKey()) next.when = s.when
  }
  next.name = typeof s.name === 'string' ? s.name.slice(0, 80) : ''
  next.people = int(s.people, 1, 20, 1)
  next.step = int(s.step, 0, 3, 0)
  next.reached = Math.max(next.step, int(s.reached, 0, 3, 0))
  next.sent = s.sent === true
  // нельзя стоять на шаге, если предыдущие шаги не заполнены
  for (let i = 0; i < next.step; i++) {
    if (!stepValid(next, i)) { next.step = i; break }
  }
  return next
}

export function BookingProvider({ children }) {
  const [raw, setState] = useStoredState(KEY, EMPTY, 'session')
  const state = useMemo(() => sanitize(raw), [raw])
  const [focusReq, setFocusReq] = useState(0)

  // Открыть форму: из табло (pkg+group → шаг 3), из пакета (pkg → шаг 2) или просто перейти к форме
  const open = useCallback(({ pkg, group } = {}) => {
    setState(prev => {
      const s = sanitize(prev)
      const next = { ...s, sent: false }
      if (pkg && findPkg(pkg)) {
        if (pkg !== s.pkg && s.when?.startsWith('g:')) {
          const g = findGroup(s.when.slice(2))
          if (!g || g.pkg !== pkg) next.when = null
        }
        next.pkg = pkg
      }
      const g = group && findGroup(group)
      if (g) {
        // группа другого пакета (например, ?pkg=vip&group=2027-01-14) — берём пакет группы
        next.pkg = g.pkg
        next.when = 'g:' + g.date
        next.step = 2
        next.reached = Math.max(s.reached, 2)
      } else if (pkg) {
        next.step = 1
        next.reached = Math.max(s.reached, 1)
      }
      return next
    })
    setFocusReq(n => n + 1)
  }, [setState])

  const goToForm = useCallback(() => setFocusReq(n => n + 1), [])
  const update = useCallback(patch => setState(prev => ({ ...sanitize(prev), ...(typeof patch === 'function' ? patch(sanitize(prev)) : patch) })), [setState])
  const reset = useCallback(() => setState({ ...EMPTY }), [setState])

  // Ссылка для менеджера: ?pkg=standard&group=2027-01-14#book
  useEffect(() => {
    const url = new URL(location.href)
    const pkg = url.searchParams.get('pkg')
    const group = url.searchParams.get('group')
    if (pkg || group) {
      open({ pkg: pkg || undefined, group: group || undefined })
      url.searchParams.delete('pkg')
      url.searchParams.delete('group')
      history.replaceState(history.state, '', url)
    } else if (url.hash === '#book') {
      setFocusReq(n => n + 1)
    }
  }, [open])

  const value = useMemo(() => ({ state, open, goToForm, update, reset, focusReq }), [state, open, goToForm, update, reset, focusReq])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useBooking() {
  return useContext(Ctx)
}
