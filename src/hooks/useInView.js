import { useEffect, useState } from 'react'

// Виден ли элемент (по селектору) хоть немного. initial — значение до первого замера.
export default function useInView(selector, { initial = false, rootMargin = '0px', key } = {}) {
  const [inView, setInView] = useState(initial)
  useEffect(() => {
    const el = document.querySelector(selector)
    if (!el) { setInView(false); return }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin, threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [selector, rootMargin, key])
  return inView
}
