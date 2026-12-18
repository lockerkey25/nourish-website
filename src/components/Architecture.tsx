import { Section } from './Section'
import { ArchDiagram } from './ArchDiagram'
import { architecture } from '../content/architecture'

export function Architecture() {
  return (
    <Section id="architecture" title="Architecture" lead="A mobile app talks to a backend, and the backend talks to Gemini.">
      <div className="arch-wrap"><ArchDiagram /></div>
      <div className="arch-tech">
        {architecture.map((n) => (
          <div key={n.id}>
            <h3>{n.title}</h3>
            <ul aria-label={`${n.title} technologies`}>{n.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="arch-note">The backend is being ported from FastAPI to Spring Boot. Recorded responses from the Python version act as the acceptance tests for the rewrite.</p>
    </Section>
  )
}
