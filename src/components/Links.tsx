import { Section } from './Section'
import { links } from '../content/links'

export function Links() {
  return (
    <Section id="links" title="Source code" alt lead="Three repositories on GitHub.">
      <ul className="links-grid">
        {links.map((l) => (
          <li key={l.id}>
            <a className="link-card" href={l.url} target="_blank" rel="noopener noreferrer">
              <strong>{l.label}</strong>
              <span>{l.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
