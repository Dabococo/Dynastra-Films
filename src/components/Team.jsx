import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { founders, members } from '../data/content'

function PersonCard({ person, showBio = true }) {
  const portrait = person.portrait || '/assets/emblem.png'
  return (
    <article className="founder-card">
      <div className="founder-portrait">
        <img
          src={portrait}
          alt={person.portrait ? person.name : ''}
          aria-hidden={!person.portrait}
        />
      </div>
      <h3 className="founder-name">{person.name}</h3>
      <div className="founder-role">{person.role}</div>
      {showBio && person.bio && <p className="founder-bio">{person.bio}</p>}
    </article>
  )
}

export default function Team() {
  return (
    <>
      <section className="section section--inner" id="bureau">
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
                <PersonCard person={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark section--inner" id="adherents">
        <div className="container founders">
          <Reveal>
            <span className="eyebrow-index">
              {members.index} — {members.eyebrow}
            </span>
            <h2 className="section-title">{members.title}</h2>
            <p className="founders-intro">{members.intro}</p>
          </Reveal>

          <div className="founders-grid">
            {members.people.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <PersonCard person={p} showBio={false} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="team-adhesion-cta">
            <p>Envie de rejoindre l'association ?</p>
            <Link className="btn btn-primary" to="/adhesion">
              Demande d'adhésion
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
