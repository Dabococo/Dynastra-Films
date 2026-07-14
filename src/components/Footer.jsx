import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { footer } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer section--inner" id="contact">
      <div className="container footer-cta">
        <Reveal>
          <h2>
            Un projet, un tournage,
            <br />
            un costume à trouver ?
          </h2>
          <p>Écrivez à l’association — {footer.email}</p>
          <Link className="btn btn-primary" to={footer.cta.href}>
            {footer.cta.label}
          </Link>
        </Reveal>
      </div>

      <div className="container">
        <div className="footer-bar">
          <div className="footer-brand">
            <img className="emblem-badge" src="/assets/emblem.png" alt="Emblème Dynastra Films" />
            <div>
              <div className="footer-name">{footer.name}</div>
              <div className="footer-legal">{footer.legal}</div>
            </div>
          </div>
          <div className="footer-note">
            © {new Date().getFullYear()} Dynastra Films
            <br />
            <Link to="/mentions-legales">Mentions légales</Link>
            <br />
            Tous droits réservés
          </div>
        </div>
      </div>
    </footer>
  )
}
