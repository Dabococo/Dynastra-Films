import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { gallery } from '../data/content'

export default function Gallery() {
  return (
    <section className="section section--dark section--inner" id="galerie">
      <div className="container gallery">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow-index">
              {gallery.index} — {gallery.eyebrow}
            </span>
            <h2 className="section-title">{gallery.title}</h2>
          </div>
          <Link className="section-link" to="/contact">
            Nous contacter →
          </Link>
        </Reveal>

        <div className="gallery-grid">
          {gallery.items.map((item, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <figure className="gallery-tile">
                <span className="corner c-tl" />
                <span className="corner c-br" />
                {item.src ? (
                  <img src={item.src} alt={item.caption} />
                ) : (
                  <figcaption className="placeholder">
                    <img className="mark" src="/assets/emblem.png" alt="" aria-hidden="true" />
                    <div className="cap">{item.caption}</div>
                    <div className="todo">Photo à intégrer</div>
                  </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
