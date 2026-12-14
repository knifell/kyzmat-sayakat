import { useEffect, useState } from 'react'

const isField = el => el && (el.tagName === 'INPUT' && !['radio', 'checkbox', 'button', 'submit'].includes(el.type) || el.tagName === 'TEXTAREA' || el.isContentEditable)

// true, когда открыта экранная клавиатура (или фокус в текстовом поле на телефоне)
export default function useKeyboardOpen() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const vv = window.visualViewport
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const check = () => {
      const small = vv ? vv.height < window.innerHeight * 0.75 : false
      setOpen(small || (coarse && isField(document.activeElement)))
    }
    let timer
    const later = () => { clearTimeout(timer); timer = setTimeout(check, 50) }
    vv?.addEventListener('resize', check)
    document.addEventListener('focusin', check)
    document.addEventListener('focusout', later)
    return () => {
      clearTimeout(timer)
      vv?.removeEventListener('resize', check)
      document.removeEventListener('focusin', check)
      document.removeEventListener('focusout', later)
    }
  }, [])
  return open
}
