import { Section } from './Section'

export function Demo() {
  return (
    <Section id="demo" title="Watch the demo" alt lead="A two-minute walkthrough of logging a meal and reviewing intake.">
      <div className="video-wrap">
        <iframe
          src="https://www.youtube.com/embed/92PMXEmrjag"
          title="Nourish demo video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </Section>
  )
}
