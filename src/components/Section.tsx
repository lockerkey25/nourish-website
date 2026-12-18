import type { ReactNode } from 'react'

interface Props { id: string; title: string; lead?: ReactNode; alt?: boolean; children?: ReactNode }

export function Section({ id, title, lead, alt, children }: Props) {
  return (
    <section id={id} className={`section${alt ? ' alt' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <h2 id={`${id}-title`}>{title}</h2>
        {lead && <p className="section-lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
