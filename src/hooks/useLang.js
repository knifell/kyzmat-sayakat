import { useCallback, useEffect, useState } from 'react'

const KEY = 'ks-lang'
const valid = l => (l === 'ru' || l === 'ky' ? l : null)

function initialLang() {
  try {
    const fromUrl = valid(new URLSearchParams(location.search).get('lang'))
    if (fromUrl) return fromUrl
    return valid(localStorage.getItem(KEY)) || 'ky'
  } catch {
    return 'ky'
  }
}

// Язык сайта: ?lang= → localStorage → «ky». Обновляет <html lang>, адрес и хранилище.
export default function useLang() {
  const [lang, setLangState] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback(next => {
    if (!valid(next)) return
    setLangState(next)
    try {
      localStorage.setItem(KEY, next)
      const url = new URL(location.href)
      if (next === 'ky') url.searchParams.delete('lang')
      else url.searchParams.set('lang', next)
      history.replaceState(history.state, '', url)
    } catch { /* хранилище недоступно — не страшно */ }
  }, [])

  return [lang, setLang]
}
