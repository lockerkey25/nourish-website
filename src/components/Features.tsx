import { Section } from './Section'
import { FeatureCard } from './FeatureCard'
import { features } from '../content/features'

export function Features() {
  return (
    <Section id="features" title="Features" lead="Everything a care team needs to watch nutrition across a shift and across a month.">
      <ul className="features-grid">
        {features.map((f) => <FeatureCard key={f.id} feature={f} />)}
      </ul>
    </Section>
  )
}
