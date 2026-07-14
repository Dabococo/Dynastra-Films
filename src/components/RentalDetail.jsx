import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { rentalCategories } from '../data/content'

export default function RentalDetail({ categoryId }) {
  const category = rentalCategories.find((c) => c.id === categoryId)
  if (!category) return null

  return (
    <section className="section section--inner service-page">
      <div className="container">
        <Reveal className="service-page-head">
          <span className="eyebrow-index">{category.index}</span>
          <h1 className="section-title">{category.title}</h1>
          <div className="service-sub">{category.subtitle}</div>
        </Reveal>

        <Reveal delay={0.1} className="service-page-visual">
          {category.image ? (
            <img className="service-page-photo" src={category.image} alt={category.title} />
          ) : (
            <img className="watermark" src="/assets/emblem.png" alt="" aria-hidden="true" />
          )}
        </Reveal>

        <Reveal delay={0.15} className="service-page-body">
          <p className="service-desc">{category.description}</p>
          <p className="service-note">
            Catalogue détaillé en cours de constitution. Contactez-nous pour connaître les
            pièces disponibles.
          </p>
          <div className="service-page-actions">
            <Link className="btn btn-primary" to="/contact">
              Demander un devis
            </Link>
            <Link className="btn btn-ghost" to="/location">
              Toutes les catégories
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
