import { useEffect, useState } from 'react'

// Виден ли элемент (по селектору) хоть немного. initial — значение до первого замера.
export default function useInView(selector, { initial = false, rootMargin = '0px' } = {}) {
  const [inView, setInView] = useState(initial)
  useEffect(() => {
    const el = document.querySelector(selector)
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin, threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [selector, rootMargin])
  return inView
}
