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
          <h1 id="hero-title">Nourish</h1>
          <p className="tagline">Nutrition decline early-warning for elderly care teams</p>
          <div className="cta-row">
            <a className="btn btn-filled" href="#download">Try the app</a>
            <a className="btn btn-tonal" href={appUrl} target="_blank" rel="noopener noreferrer">View source on GitHub</a>
          </div>
          <div className="hero-video">
            <span className="hero-video-label">Demo</span>
            <div className="video-wrap">
              <iframe
                src="https://www.youtube.com/embed/92PMXEmrjag"
                title="Nourish demo video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
        <div className="phone-wrap"><PhoneMock /></div>
      </div>
    </section>
  )
}
