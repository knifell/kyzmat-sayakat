import { useEffect, useRef, useState } from 'react'
import { PACKAGES, PHONE, PHONE_HREF } from '../../i18n.js'
import { fmtDate, fmtDateYear, fmtMonth, groupsOfPkg, findGroup, money, moneyPlain, nextMonths, waLink, prefersReducedMotion } from '../../lib/format.js'
import useMediaQuery, { DESKTOP } from '../../hooks/useMediaQuery.js'
import { useBooking, stepValid, effectivePkg } from './BookingContext.jsx'
import BoardingPass, { describeWhen } from './BoardingPass.jsx'
import StepProgress from './StepProgress.jsx'
import { RadioCard, ChipRadio, Stepper, TextField, FieldError } from './Fields.jsx'
import Button from '../Button.jsx'
import { Icon } from '../../art/index.js'
import './BookingWizard.css'

const OUT_MS = 170

export default function BookingWizard({ t, lang }) {
  const { state, update, reset, focusReq } = useBooking()
  const isDesktop = useMediaQuery(DESKTOP)
  const w = t.wizard
  const step = state.step

  const [errors, setErrors] = useState({})
  const [anim, setAnim] = useState(null) // { phase: 'out' | 'in', dir: -1 | 0 | 1 }
  const [sending, setSending] = useState(false)
  const [blocked, setBlocked] = useState(false)

  const rootRef = useRef(null)
  const headingRef = useRef(null)
  const firstInputRef = useRef(null)
  const nameRef = useRef(null)
  const stepTimer = useRef(null)
  const sendTimer = useRef(null)
  const focusAfter = useRef(false)

  useEffect(() => () => { clearTimeout(stepTimer.current); clearTimeout(sendTimer.current) }, [])

  const stopSending = () => { clearTimeout(sendTimer.current); setSending(false) }

  // Фокус на заголовок шага и видимость верха формы
  const focusHeading = () => {
    const h = headingRef.current
    const root = rootRef.current
    if (!h || !root) return
    const r = root.getBoundingClientRect()
    const headerH = document.querySelector('.site-header')?.offsetHeight || 60
    if (r.top < headerH || r.top > window.innerHeight * 0.5) {
      root.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    }
    h.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (focusAfter.current) {
      focusAfter.current = false
      focusHeading()
    }
  }, [step, state.sent]) // eslint-disable-line react-hooks/exhaustive-deps

  // Запрос снаружи (табло, пакет, меню, нижняя панель): прокрутить к #book и поставить фокус
  useEffect(() => {
    if (!focusReq) return
    clearTimeout(stepTimer.current)
    stopSending()
    setAnim(null)
    setErrors({})
    setBlocked(false)
    const id = requestAnimationFrame(() => {
      document.getElementById('book')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
      headingRef.current?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(id)
  }, [focusReq])

  const goTo = (n) => {
    if (n === step) return
    setErrors({})
    setBlocked(false)
    stopSending()
    clearTimeout(stepTimer.current)
    const apply = () => {
      focusAfter.current = true
      update(s => ({ step: n, reached: Math.max(s.reached, n) }))
    }
    if (prefersReducedMotion()) {
      apply()
      setAnim({ phase: 'in', dir: 0 })
      return
    }
    const dir = n >= step ? 1 : -1
    setAnim({ phase: 'out', dir })
    stepTimer.current = setTimeout(() => { apply(); setAnim({ phase: 'in', dir }) }, OUT_MS)
  }

  const next = () => {
    if (step === 0 && !stepValid(state, 0)) { setErrors({ pkg: true }); firstInputRef.current?.focus(); return }
    if (step === 1 && !stepValid(state, 1)) { setErrors({ when: true }); firstInputRef.current?.focus(); return }
    if (step === 2 && !stepValid(state, 2)) { setErrors({ name: true }); nameRef.current?.focus(); return }
    if (step < 3) goTo(step + 1)
  }
  const back = () => goTo(Math.max(0, step - 1))
  const onSubmit = e => { e.preventDefault(); next() }

  // шаг «пройден», только если он и все предыдущие заполнены
  const allValidBefore = i => { for (let j = 0; j < i; j++) if (!stepValid(state, j)) return false; return true }
  const isDone = i => i < 3 && (i < step || i < state.reached) && stepValid(state, i) && allValidBefore(i)
  const canGo = i => {
    if (i === step) return false
    if (i < step) return true
    return i <= state.reached && allValidBefore(i)
  }

  // ——— выбор значений ———
  const pickPkg = v => {
    setErrors(e => ({ ...e, pkg: false }))
    update(s => {
      let when = s.when
      if (when?.startsWith('g:') && v !== 'unsure') {
        const g = findGroup(when.slice(2))
        if (!g || g.pkg !== v) when = null
      }
      return { pkg: v, when }
    })
  }
  const pickWhen = v => { setErrors(e => ({ ...e, when: false })); update({ when: v }) }
  const setName = v => {
    update({ name: v })
    if (errors.name && v.trim().length >= 2) setErrors(e => ({ ...e, name: false }))
  }
  const blurName = e => {
    // если фокус уходит на кнопки «Артка/Улантуу» — не сдвигаем их ошибкой (проверка будет по нажатию)
    if (e.relatedTarget?.closest?.('.wiz__nav, .progress')) return
    const v = state.name.trim()
    if (v.length === 1 || (errors.name && v.length < 2)) setErrors(er => ({ ...er, name: true }))
  }

  // ——— отправка ———
  const buildMessage = () => {
    const pkg = effectivePkg(state)
    const wd = describeWhen(state.when, lang, t)
    const when = wd.group ? `${fmtDateYear(wd.group.date, lang)} (${t.days(wd.group.days)})` : wd.text
    return t.msg({
      name: state.name.trim(),
      pkg: pkg ? t.pkgName[pkg.id] : null,
      when,
      people: state.people,
      approx: pkg ? moneyPlain(pkg.price * state.people) : null,
    })
  }
  const send = () => {
    if (sending) return
    const win = window.open(waLink(buildMessage()), '_blank')
    if (!win) { setBlocked(true); return }
    try { win.opener = null } catch { /* ignore */ }
    setBlocked(false)
    setSending(true)
    clearTimeout(sendTimer.current)
    sendTimer.current = setTimeout(() => {
      setSending(false)
      update({ sent: true })
    }, 600)
  }
  const startOver = () => {
    focusAfter.current = true
    stopSending()
    reset()
    setErrors({})
    setBlocked(false)
  }

  const errId = k => `wiz-err-${k}`
  const navRow = (withBack = true) => (
    <div className={`wiz__nav${withBack ? '' : ' wiz__nav--single'}`}>
      {withBack && <Button variant="ghostDark" onClick={back}>{w.back}</Button>}
      <Button type="submit">{w.next}</Button>
    </div>
  )
  const editButton = (
    <button type="button" className="wiz__edit" onClick={() => goTo(0)} aria-label={w.editAria}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>
      {w.edit}
    </button>
  )

  // ——— шаги ———
  const renderStep = () => {
    if (step === 0) {
      return (
        <fieldset className="wiz__step" aria-describedby={errors.pkg ? errId('pkg') : undefined}>
          <legend><h3 ref={headingRef} tabIndex={-1} className="wiz__q">{w.q1}</h3></legend>
          {errors.pkg && <FieldError id={errId('pkg')}>{w.errPkg}</FieldError>}
          <div className="wiz__options">
            {PACKAGES.map((p, i) => (
              <RadioCard key={p.id} name="wiz-pkg" value={p.id} checked={state.pkg === p.id} onChange={pickPkg}
                inputRef={i === 0 ? firstInputRef : undefined} invalid={errors.pkg}
                title={t.pkgName[p.id]} meta={`${t.days(p.days)}, ${p.stars}★`} aside={money(p.price)} />
            ))}
            <RadioCard name="wiz-pkg" value="unsure" checked={state.pkg === 'unsure'} onChange={pickPkg}
              invalid={errors.pkg} title={w.unsurePkg} />
          </div>
          {navRow(false)}
        </fieldset>
      )
    }
    if (step === 1) {
      const pkg = state.pkg && state.pkg !== 'unsure' ? PACKAGES.find(p => p.id === state.pkg) : null
      const groups = groupsOfPkg(state.pkg)
      const months = nextMonths(6)
      const describedBy = errors.when ? errId('when') : undefined
      return (
        <fieldset className="wiz__step" aria-describedby={describedBy}>
          <legend><h3 ref={headingRef} tabIndex={-1} className="wiz__q">{w.q2}</h3></legend>
          {errors.when && <FieldError id={errId('when')}>{w.errDate}</FieldError>}
          {groups.length > 0 ? (
            <>
              <p className="wiz__sub">{pkg ? w.groupsOf(t.pkgName[pkg.id]) : w.groupsAll}</p>
              <div className="wiz__options">
                {groups.map((g, i) => {
                  const few = g.seats <= 5
                  return (
                    <RadioCard key={g.date} name="wiz-when" value={`g:${g.date}`} checked={state.when === `g:${g.date}`}
                      onChange={pickWhen} inputRef={i === 0 ? firstInputRef : undefined} invalid={errors.when}
                      title={fmtDate(g.date, lang)}
                      meta={pkg ? t.days(g.days) : `${t.pkgName[g.pkg]}, ${t.days(g.days)}`}
                      aside={<span className={few ? 'is-few' : undefined}>{t.seatsShort(g.seats)}</span>} />
                  )
                })}
              </div>
              <p className="wiz__sub">{w.orMonth}</p>
            </>
          ) : (
            <p className="wiz__sub">{pkg ? w.noGroups : w.monthsOnly}</p>
          )}
          <div className="chips">
            {months.map(m => (
              <ChipRadio key={m} name="wiz-when" value={`m:${m}`} checked={state.when === `m:${m}`} onChange={pickWhen}
                label={fmtMonth(m, lang, false)} sub={m.slice(0, 4)} ariaLabel={fmtMonth(m, lang)}
                invalid={errors.when} />
            ))}
          </div>
          <div className="wiz__options wiz__options--tail">
            <RadioCard name="wiz-when" value="unsure" checked={state.when === 'unsure'} onChange={pickWhen}
              invalid={errors.when} title={w.unsure} inputRef={groups.length ? undefined : firstInputRef} />
          </div>
          {navRow()}
        </fieldset>
      )
    }
    if (step === 2) {
      return (
        <fieldset className="wiz__step">
          <legend><h3 ref={headingRef} tabIndex={-1} className="wiz__q">{w.q3}</h3></legend>
          <TextField id="wiz-name" label={w.name} value={state.name} onChange={setName} onBlur={blurName}
            autoComplete="name" inputRef={nameRef} error={errors.name ? w.errName : null} />
          <Stepper id="wiz-people" value={state.people} onChange={v => update({ people: v })}
            label={w.people} fewerLabel={w.fewer} moreLabel={w.more} />
          {navRow()}
        </fieldset>
      )
    }
    // step 3 — итог
    return (
      <div className="wiz__step">
        <h3 ref={headingRef} tabIndex={-1} className="wiz__q">{w.q4}</h3>
        {!isDesktop && (
          <div className="wiz__review">
            <BoardingPass state={state} t={t} lang={lang} />
            {editButton}
          </div>
        )}
        {!state.sent && (
          <>
            <Button size="xl" full icon="whatsapp" loading={sending} onClick={send}>
              {sending ? w.sending : w.send}
            </Button>
            {blocked ? (
              <p className="field__error wiz__blocked" role="alert">
                <span className="field__error-icon" aria-hidden="true">!</span>
                <span>
                  {w.popupBlocked}{' '}
                  <a className="link" href={waLink(buildMessage())} target="_blank" rel="noopener"
                    onClick={() => { setBlocked(false); update({ sent: true }) }}>
                    {w.reopen}<span className="visually-hidden"> {t.newWindow}</span>
                  </a>{' '}
                  {w.orCall} <a className="link num" href={PHONE_HREF}>{PHONE}</a>
                </span>
              </p>
            ) : (
              <p className="wiz__hint">{w.sendHint}</p>
            )}
          </>
        )}
        {state.sent && (
          <div className="wiz__done">
            <p className="wiz__done-text">
              <Icon name="check" size={28} accent={false} />
              <span>{w.sent}</span>
            </p>
            <div className="wiz__done-actions">
              <a className="link" href={waLink(buildMessage())} target="_blank" rel="noopener">
                {w.reopen}<span className="visually-hidden"> {t.newWindow}</span>
              </a>
              <button type="button" className="link wiz__linkbtn" onClick={startOver}>{w.newBooking}</button>
            </div>
          </div>
        )}
        <div className="wiz__nav wiz__nav--back">
          <Button variant="ghostDark" onClick={back}>{w.back}</Button>
        </div>
      </div>
    )
  }

  return (
    <div ref={rootRef} className={`wiz${isDesktop ? ' wiz--desk' : ''}`}>
      {/* постоянный «живой» контейнер: экранный диктор прочитает сообщение об успехе */}
      <p className="visually-hidden" role="status" aria-live="polite">{state.sent && step === 3 ? w.sent : ''}</p>
      {isDesktop && (
        <div className="wiz__pass">
          <BoardingPass state={state} t={t} lang={lang} live={step < 3} />
          {step === 3 && editButton}
        </div>
      )}
      <div className="wiz__main">
        {!(isDesktop && step === 3) && (
          <StepProgress steps={w.steps} current={step} isDone={isDone} canGo={canGo} onGo={goTo} w={w} />
        )}
        <form className="wiz__stage" noValidate onSubmit={onSubmit} data-phase={anim?.phase} data-dir={anim?.dir}
          onAnimationEnd={e => { if (e.target === e.currentTarget && anim?.phase === 'in') setAnim(null) }}>
          {renderStep()}
        </form>
      </div>
    </div>
  )
}
