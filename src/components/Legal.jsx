import Reveal from './Reveal'
import { legal } from '../data/content'

export default function Legal() {
  return (
    <section className="section section--inner legal-page">
      <div className="container">
        <Reveal>
          <h1 className="section-title">{legal.title}</h1>
        </Reveal>

        <div className="legal-sections">
          {legal.sections.map((section, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article className="legal-block">
                <h2 className="legal-heading">{section.heading}</h2>
                <dl className="legal-list">
                  {section.content.map((item, j) =>
                    item.label ? (
                      <div key={j} className="legal-row">
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    ) : (
                      <p key={j} className="legal-text">
                        {item.value}
                      </p>
                    ),
                  )}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
