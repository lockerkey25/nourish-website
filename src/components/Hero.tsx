import { BlobBackground } from './BlobBackground'
import { PhoneMock } from './PhoneMock'
import { links } from '../content/links'

const appUrl = links.find((l) => l.id === 'app')!.url

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <BlobBackground />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">For elderly care teams</span>
          <h1 id="hero-title">Nourish</h1>
          <p className="tagline">Nutrition decline early-warning for elderly care teams</p>
          <p className="hero-desc">
            Care staff photograph a resident’s meal tray before and after a meal. Nourish estimates what was
            eaten and tracks trends over time, so early signs of malnutrition are caught while there is still
            time to act.
          </p>
          <div className="cta-row">
            <a className="btn btn-filled" href="#download">Get the app</a>
            <a className="btn btn-tonal" href={appUrl} target="_blank" rel="noopener noreferrer">View the app on GitHub</a>
          </div>
        </div>
        <div className="phone-wrap"><PhoneMock /></div>
      </div>
    </section>
  )
}
