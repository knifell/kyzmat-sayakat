import { Icon } from '../../art/index.js'
import './Fields.css'

// Радио-карточка (нативный input, весь ряд — label)
export function RadioCard({ name, value, checked, onChange, title, meta, aside, invalid, describedBy, inputRef }) {
  return (
    <label className={`rcard${checked ? ' is-checked' : ''}${invalid ? ' is-invalid' : ''}`}>
      <input ref={inputRef} type="radio" className="rcard__input" name={name} value={value} checked={checked}
        onChange={() => onChange(value)} aria-invalid={invalid || undefined} aria-describedby={describedBy} />
      <span className="rcard__dot" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <span className="rcard__text">
        <span className="rcard__title">{title}</span>
        {meta && <span className="rcard__meta">{meta}</span>}
      </span>
      {aside && <span className="rcard__aside num">{aside}</span>}

    </label>
  )
}

// Чип-радио (месяцы)
export function ChipRadio({ name, value, checked, onChange, label, sub, ariaLabel, invalid, describedBy }) {
  return (
    <label className={`chip${checked ? ' is-checked' : ''}`}>
      <input type="radio" className="chip__input" name={name} value={value} checked={checked}
        onChange={() => onChange(value)} aria-label={ariaLabel} aria-invalid={invalid || undefined} aria-describedby={describedBy} />
      <span className="chip__label" aria-hidden={ariaLabel ? 'true' : undefined}>{label}</span>
      {sub && <span className="chip__sub num" aria-hidden="true">{sub}</span>}
    </label>
  )
}

// Степпер «− 2 +»
export function Stepper({ id, value, min = 1, max = 20, onChange, label, fewerLabel, moreLabel }) {
  return (
    <div className="stepper" role="group" aria-labelledby={`${id}-label`}>
      <span id={`${id}-label`} className="field__label">{label}</span>
      <div className="stepper__row">
        <button type="button" className="stepper__btn" aria-label={fewerLabel} onClick={() => onChange(Math.max(min, value - 1))}
          aria-disabled={value <= min || undefined}>
          <Icon name="minus" size={24} strokeWidth={2.2} />
        </button>
        <output className="stepper__value num" aria-live="polite">{value}</output>
        <button type="button" className="stepper__btn" aria-label={moreLabel} onClick={() => onChange(Math.min(max, value + 1))}
          aria-disabled={value >= max || undefined}>
          <Icon name="plus" size={24} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  )
}

// Текстовое поле с видимой подписью и ошибкой под полем
export function TextField({ id, label, value, onChange, onBlur, error, autoComplete, inputRef, dark = true }) {
  const errId = `${id}-err`
  return (
    <div className={`field${dark ? ' field--dark' : ''}${error ? ' is-invalid' : ''}`}>
      <label className="field__label" htmlFor={id}>{label}</label>
      <input ref={inputRef} id={id} className="field__input" type="text" value={value} autoComplete={autoComplete}
        onChange={e => onChange(e.target.value)} onBlur={onBlur} enterKeyHint="next" spellCheck="false"
        aria-invalid={error ? 'true' : undefined} aria-describedby={error ? errId : undefined} />
      {error && <FieldError id={errId}>{error}</FieldError>}
    </div>
  )
}

export function FieldError({ id, children }) {
  return (
    <p id={id} className="field__error">
      <span className="field__error-icon" aria-hidden="true">!</span>
      <span>{children}</span>
    </p>
  )
}
