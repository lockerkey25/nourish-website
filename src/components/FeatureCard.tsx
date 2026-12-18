import { Icon } from './Icon'
import type { Feature } from '../content/features'

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <li className="feature-card">
      <div className="feature-icon"><Icon name={feature.icon} /></div>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
    </li>
  )
}
