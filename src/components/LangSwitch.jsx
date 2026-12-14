import './LangSwitch.css'

const LANGS = [
  { id: 'ky', short: 'KG', label: 'Кыргызча' },
  { id: 'ru', short: 'RU', label: 'Русский' },
]

// size: sm — компактная пилюля KG|RU; lg — большие кнопки «Кыргызча / Русский» (меню)
export default function LangSwitch({ lang, onChange, size = 'sm', light = false }) {
  return (
    <div className={`lang lang--${size}${light ? ' lang--light' : ''}`} role="group" aria-label="Тил / Язык">
      {LANGS.map(l => (
        <button key={l.id} type="button" className="lang__btn" lang={l.id} aria-pressed={lang === l.id}
          aria-label={size === 'sm' ? l.label : undefined} onClick={() => onChange(l.id)}>
          {size === 'sm' ? l.short : l.label}
        </button>
      ))}
    </div>
  )
}
