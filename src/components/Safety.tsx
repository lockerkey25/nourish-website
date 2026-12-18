import { Section } from './Section'

export function Safety() {
  return (
    <Section id="safety" title="Rules decide. AI describes." alt>
      <div className="safety">
        <p className="section-lead">
          Rules decide what gets flagged. Gemini only describes what it sees in the photos and explains what the
          rules found. Staff confirm every AI estimate before it counts toward a resident’s record.
        </p>
        <ul className="safety-card">
          <li><strong>Rules</strong>Score intake, nutrient, and weight trends against baselines.</li>
          <li><strong>Gemini</strong>Estimates percent eaten and explains the flags in plain language.</li>
          <li><strong>Staff</strong>Review and confirm each estimate.</li>
        </ul>
      </div>
    </Section>
  )
}
