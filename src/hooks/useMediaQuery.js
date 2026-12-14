import { useSyncExternalStore } from 'react'

// true, пока выполняется медиа-запрос, например useMediaQuery('(min-width: 1024px)')
export default function useMediaQuery(query) {
  return useSyncExternalStore(
    cb => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const DESKTOP = '(min-width: 1024px)'
export const REDUCED = '(prefers-reduced-motion: reduce)'
