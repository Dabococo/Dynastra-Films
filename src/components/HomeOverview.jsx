import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { association, services } from '../data/content'

export default function HomeOverview() {
  return (
    <>
      <section className="section section--dark home-intro" id="association">
        <div className="container association">
          <div className="association-grid">
            <Reveal>
              <span className="eyebrow-index">
                {association.index} — {association.eyebrow}
              </span>
              <h2 className="section-title">{association.title}</h2>
            </Reveal>

            <Reveal delay={0.1} className="association-body">
              {association.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="stats">
                {association.stats.map((s) => (
                  <div key={s.label}>
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container services">
          <Reveal className="services-head">
            <span className="eyebrow-index">02 — Nos services</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Ce que propose l’association
            </h2>
          </Reveal>

          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1}>
                <article className="service-card">
                  <div className="service-visual">
                    {s.image ? (
                      <img className="service-photo" src={s.image} alt={s.title} />
                    ) : (
                      <img
                        className="watermark"
                        src="/assets/emblem.png"
                        alt=""
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="service-number">{s.number}</span>
                  <div className="service-body">
                    <span className="service-kicker">{s.index}</span>
                    <h3 className="service-title">{s.title}</h3>
                    <div className="service-sub">{s.subtitle}</div>
                    <p className="service-desc">{s.description}</p>
                    <Link className="link-underline" to={s.href || `/${s.id}`}>
                      {s.cta} →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
