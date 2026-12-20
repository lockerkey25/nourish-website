import { Section } from './Section'
import { FeatureCard } from './FeatureCard'
import { steps } from '../content/steps'
import { features } from '../content/features'

export function HowItWorksFeatures() {
  return (
    <Section id="how-it-works" title="How it works" lead="Four steps on a phone, at the table.">
      <ol className="steps">
        {steps.map((s) => (
          <li className="step" key={s.n}>
            <span className="step-n" aria-hidden="true">{s.n}</span>
            <h3><span className="sr-only">Step {s.n}: </span>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>

      <h3 className="subheading">Features</h3>
      <p className="section-lead">Everything a care team needs to watch nutrition across a shift and across a month.</p>
      <ul className="features-grid">
        {features.map((f) => <FeatureCard key={f.id} feature={f} />)}
      </ul>
    </Section>
  )
}
