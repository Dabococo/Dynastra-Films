import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { services } from '../data/content'

export default function ServiceDetail({ serviceId }) {
  const service = services.find((s) => s.id === serviceId)
  if (!service) return null

  return (
    <section className="section section--inner service-page">
      <div className="container">
        <Reveal className="service-page-head">
          <span className="eyebrow-index">{service.index}</span>
          <h1 className="section-title">{service.title}</h1>
          <div className="service-sub">{service.subtitle}</div>
        </Reveal>

        <Reveal delay={0.1} className="service-page-visual">
          {service.image ? (
            <img className="service-page-photo" src={service.image} alt={service.title} />
          ) : (
            <img
              className="watermark"
              src="/assets/emblem.png"
              alt=""
              aria-hidden="true"
            />
          )}
        </Reveal>

        <Reveal delay={0.15} className="service-page-body">
          <p className="service-desc">{service.description}</p>
          <div className="service-page-actions">
            <Link className="btn btn-primary" to="/contact">
              Nous contacter
            </Link>
            <Link className="btn btn-ghost" to="/">
              Retour à l’accueil
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
