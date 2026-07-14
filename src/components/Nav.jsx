import { NavLink, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { nav } from '../data/content'

function navClass({ isActive }) {
  return isActive ? 'is-active' : undefined
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [...nav, { label: 'Contact', href: '/contact' }]

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <Link className="nav-brand" to="/" aria-label="Dynastra Films — accueil">
          <img className="emblem-badge" src="/assets/emblem.png" alt="Emblème Dynastra Films" />
          <span className="nav-wordmark">DYNASTRA FILMS</span>
        </Link>

        <div className="nav-links">
          {nav.map((item) => (
            <NavLink key={item.href} to={item.href} className={navClass} end={item.href === '/'}>
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className={({ isActive }) => `nav-contact${isActive ? ' is-active' : ''}`}
          >
            Contact
          </NavLink>
        </div>

        <button
          className="nav-burger"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '≡'}
        </button>
      </nav>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <ul>
          {links.map((item, i) => (
            <li key={item.href} style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
              <NavLink to={item.href} end={item.href === '/'} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
