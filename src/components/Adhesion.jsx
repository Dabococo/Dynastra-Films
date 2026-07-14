import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { adhesion } from '../data/content'

export default function Adhesion() {
  return (
    <section className="section section--inner adhesion-page">
      <div className="container">
        <Reveal>
          <span className="eyebrow-index">
            {adhesion.index} — {adhesion.eyebrow}
          </span>
          <h1 className="section-title">{adhesion.title}</h1>
          <p className="adhesion-intro">{adhesion.intro}</p>
        </Reveal>

        {adhesion.comingSoon && (
          <Reveal delay={0.1} className="adhesion-soon">
            <div className="adhesion-soon-badge">Bientôt disponible</div>
            <p>{adhesion.comingSoonText}</p>
          </Reveal>
        )}

        <Reveal delay={0.15} className="adhesion-features">
          <h2 className="adhesion-features-title">Ce qui vous attend</h2>
          <ul>
            {adhesion.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="adhesion-actions">
          <Link className="btn btn-primary" to="/contact">
            Nous contacter
          </Link>
          <Link className="btn btn-ghost" to="/equipe">
            Découvrir l'équipe
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
