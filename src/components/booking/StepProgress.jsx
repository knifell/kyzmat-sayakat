// Прогресс над шагами: «2-кадам, 4 кадамдан» + 4 сегмента. Пройденные — кнопки.
export default function StepProgress({ steps, current, isDone, canGo, onGo, w }) {
  return (
    <div className="progress">
      <p className="progress__count" aria-live="polite">{w.stepOf(current + 1, steps.length)}</p>
      <ol className="progress__list" aria-label={w.stepsAria}>
        {steps.map((name, i) => {
          const done = isDone(i)
          const state = i === current ? 'current' : done ? 'done' : i < current ? 'done' : 'future'
          const inner = (
            <>
              <span className="progress__bar" aria-hidden="true" />
              <span className="progress__name">
                {name}
                {done && i !== current && (
                  <svg className="progress__tick" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                )}
                {done && i !== current && <span className="visually-hidden"> {w.doneMark}</span>}
              </span>
            </>
          )
          return (
            <li key={name} className={`progress__item is-${state}`} aria-current={i === current ? 'step' : undefined}>
              {canGo(i)
                ? <button type="button" className="progress__seg" onClick={() => onGo(i)}>{inner}</button>
                : <span className="progress__seg">{inner}</span>}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
