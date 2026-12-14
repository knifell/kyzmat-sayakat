import { StepApply, StepDocs, StepVisa, StepFlight, Icon } from '../art/index.js'
import './Steps.css'

const ART = [StepApply, StepDocs, StepVisa, StepFlight]

export default function StepsSection({ t }) {
  return (
    <section id="steps" className="section section--stone" aria-labelledby="steps-h">
      <div className="container">
        <div className="section-head">
          <h2 id="steps-h" tabIndex={-1}>{t.stepsTitle}</h2>
        </div>
        <ol className="steps">
          {t.steps.map(([title, text], i) => {
            const Art = ART[i]
            const last = i === t.steps.length - 1
            return (
              <li key={i} className={`step${last ? ' step--last' : ''}`}>
                <div className="step__art" role="img" aria-label={t.stepsArt[i]}>
                  <Art />
                </div>
                <div className="step__rail" aria-hidden="true">
                  <span className="step__stop" />
                  {last && <Icon name="plane" size={20} accent={false} className="step__plane" />}
                </div>
                <div className="step__body">
                  <h3 className="step__title">
                    <span className="step__num num" aria-hidden="true">{i + 1}</span>
                    <span>{title}</span>
                  </h3>
                  <p className="step__text">{text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
