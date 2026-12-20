import { links } from '../content/links'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>Nourish · nourishhealth.duckdns.org</p>
        <p>
          {links.map((l, i) => (
            <span key={l.id}>
              {i > 0 && ' · '}
              <a href={l.url} target="_blank" rel="noopener noreferrer">{l.label.split('/')[1]}</a>
            </span>
          ))}
        </p>
      </div>
    </footer>
  )
}
