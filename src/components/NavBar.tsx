import { useState } from 'react'
import { Icon } from './Icon'
import { useActiveSection } from '../hooks/useActiveSection'
import { links } from '../content/links'

const appUrl = links.find((l) => l.id === 'app')!.url

export const navItems = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'demo', label: 'Demo' },
  { id: 'features', label: 'Features' },
  { id: 'download', label: 'Download' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'links', label: 'Links' },
] as const

export function NavBar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(navItems.map((n) => n.id))
  const items = navItems.map((n) => (
    <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : undefined}
       aria-current={active === n.id ? 'true' : undefined} onClick={() => setOpen(false)}>
      {n.label}
    </a>
  ))
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Nourish home">
          <img src="/favicon.svg" width="32" height="32" alt="" />
          Nourish
        </a>
        <nav className="nav-links" aria-label="Sections">{items}</nav>
        <div className="nav-actions">
          <a className="btn btn-tonal btn-sm" href={appUrl} target="_blank" rel="noopener noreferrer">Source</a>
          <a className="btn btn-filled btn-sm" href="#download">Try the app</a>
        </div>
        <button type="button" className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open} aria-controls="menu-panel" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'burger'} />
        </button>
      </div>
      <nav id="menu-panel" className={`menu-panel${open ? ' open' : ''}`} aria-label="Sections menu">{items}</nav>
    </header>
  )
}
