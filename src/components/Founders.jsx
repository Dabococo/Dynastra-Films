import Reveal from './Reveal'
import { founders } from '../data/content'

export default function Founders() {
  return (
    <section className="section section--inner" id="fondateurs">
      <div className="container founders">
        <Reveal>
          <span className="eyebrow-index">
            {founders.index} — {founders.eyebrow}
          </span>
          <h2 className="section-title">{founders.title}</h2>
          <p className="founders-intro">{founders.intro}</p>
        </Reveal>

        <div className="founders-grid">
          {founders.people.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <article className="founder-card">
                <div className="founder-portrait">
                  <img src="/assets/emblem.png" alt="" aria-hidden="true" />
                </div>
                <h3 className="founder-name">{p.name}</h3>
                <div className="founder-role">{p.role}</div>
                <p className="founder-bio">{p.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
