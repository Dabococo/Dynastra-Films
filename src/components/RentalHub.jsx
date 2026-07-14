import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { rental, rentalCategories } from '../data/content'

export default function RentalHub() {
  return (
    <section className="section section--inner" id="location">
      <div className="container rental-hub">
        <Reveal>
          <span className="eyebrow-index">
            {rental.index} — {rental.eyebrow}
          </span>
          <h2 className="section-title">{rental.title}</h2>
          <p className="rental-intro">{rental.intro}</p>
        </Reveal>

        <div className="rental-grid">
          {rentalCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.1}>
              <article className="service-card">
                <div className="service-visual">
                  {cat.image ? (
                    <img className="service-photo" src={cat.image} alt={cat.title} />
                  ) : (
                    <img
                      className="watermark"
                      src="/assets/emblem.png"
                      alt=""
                      aria-hidden="true"
                    />
                  )}
                </div>
                <span className="service-number">{cat.number}</span>
                <div className="service-body">
                  <span className="service-kicker">{cat.index}</span>
                  <h3 className="service-title">{cat.title}</h3>
                  <div className="service-sub">{cat.subtitle}</div>
                  <p className="service-desc">{cat.description}</p>
                  <Link className="link-underline" to={`/location/${cat.id}`}>
                    {cat.cta} →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
