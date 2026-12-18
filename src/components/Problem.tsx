import { Section } from './Section'

export function Problem() {
  return (
    <Section id="problem" title="Nutrition decline is noticed late"
      lead="Weight loss, falling intake, and missing nutrients build up over weeks. Across a busy shift change they are easy to miss, and by the time someone notices, a resident may already be unwell.">
      <p className="section-lead">Nourish flags early signs of these conditions so care teams can act sooner:</p>
      <ul className="pill-list" aria-label="Conditions flagged">
        <li className="pill">Malnutrition</li>
        <li className="pill">Sarcopenia</li>
        <li className="pill">Anemia</li>
      </ul>
    </Section>
  )
}
