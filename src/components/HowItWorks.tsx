import { Section } from './Section'
import { steps } from '../content/steps'

export function HowItWorks() {
  return (
    <Section id="how-it-works" title="How it works" alt lead="Four steps on a phone, at the table.">
      <ol className="steps">
        {steps.map((s) => (
          <li className="step" key={s.n}>
            <span className="step-n" aria-hidden="true">{s.n}</span>
            <h3><span className="sr-only">Step {s.n}: </span>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
