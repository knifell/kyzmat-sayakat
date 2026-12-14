import { useEffect, useState } from 'react'

const EXTRA = ['top', 'included', 'videos', 'book']

// Текущий раздел — ОДИН: тот, у которого больше всего видно на экране (под шапкой).
// #dates (табло) лежит внутри hero, поэтому в первом экране активны «Даталар».
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join(',')

  useEffect(() => {
    const list = key.split(',')
    let raf = 0
    const measure = () => {
      raf = 0
      const top = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0
      const bottom = window.innerHeight
      let best = null
      let bestPx = 0
      // меряем и разделы вне меню («Что входит», видео, запись): если на экране в основном они — ничего не подсвечиваем
      for (const id of [...list, ...EXTRA]) {
        const el = id === 'top' ? document.querySelector('.hero__copy') : document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        const px = Math.min(r.bottom, bottom) - Math.max(r.top, top)
        if (px > bestPx) { bestPx = px; best = id }
      }
      // совсем маленький краешек раздела не считаем
      const mapped = best === 'top' ? 'dates' : best
      setActive(bestPx > 80 && list.includes(mapped) ? mapped : null)
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [key])

  return active
}
