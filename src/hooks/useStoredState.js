import { useEffect, useState } from 'react'

// useState, который сохраняется в localStorage / sessionStorage (JSON).
export default function useStoredState(key, initial, storage = 'local') {
  const store = () => (storage === 'session' ? window.sessionStorage : window.localStorage)
  const [value, setValue] = useState(() => {
    try {
      const raw = store().getItem(key)
      return raw == null ? (typeof initial === 'function' ? initial() : initial) : JSON.parse(raw)
    } catch {
      return typeof initial === 'function' ? initial() : initial
    }
  })
  useEffect(() => {
    try { store().setItem(key, JSON.stringify(value)) } catch { /* приватный режим и т. п. */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, value])
  return [value, setValue]
}
