import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { hero } from '../data/content'
import { waitForIntro } from '../lib/intro'

export default function Hero() {
  const root = useRef(null)
  const embersRef = useRef(null)

  // Vidéo de braises en surimpression (mode « screen » : seules les étincelles ressortent)
  useEffect(() => {
    const v = embersRef.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.playbackRate = 0.4
    const play = () => {
      v.playbackRate = 0.4
      v.play().catch(() => {})
    }
    play()
    v.addEventListener('loadeddata', play)
    v.addEventListener('canplay', play)
    return () => {
      v.removeEventListener('loadeddata', play)
      v.removeEventListener('canplay', play)
    }
  }, [])

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelWait = null
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set('.cine-stage', { opacity: 1 })
        gsap.set('.stage-dark', { '--reveal': 1 })
        gsap.set('.hero-embers', { opacity: 1 })
        gsap.set(
          ['.hero-kicker', '.hero-title .line', '.hero-tagline', '.hero-actions .btn', '.hero-meta', '.scroll-cue'],
          { opacity: 1, clearProps: 'transform' },
        )
        return
      }

      // État initial : plan dans le noir, braises éteintes
      gsap.set('.cine-stage', { opacity: 0 })
      gsap.set('.stage-dark', { '--reveal': 0 })
      gsap.set('.hero-embers', { opacity: 0 })

      // Timeline en attente : elle démarre quand l'intro clap est terminée
      // (immédiatement si l'intro ne joue pas)
      const tl = gsap.timeline({ paused: true })

      // 1) Le plan de fond apparaît, encore plongé dans le noir
      tl.to('.cine-stage', { opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.2 })
        // 2) Le voile d'obscurité se retire progressivement, la scène s'éclaire
        .to('.stage-dark', { '--reveal': 1, duration: 2.4, ease: 'power2.inOut' }, '-=0.4')
        // 3) Les braises s'installent dans l'air
        .to('.hero-embers', { opacity: 1, duration: 1.6, ease: 'power1.out' }, '-=2.2')
        // 4) Le texte apparaît
        .from('.hero-kicker', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' }, '-=1.9')
        .from('.hero-title .line', { opacity: 0, y: 40, duration: 0.8, ease: 'power2.out', stagger: 0.12 }, '-=0.5')
        .from('.hero-tagline', { opacity: 0, y: 24, duration: 0.8, ease: 'power2.out' }, '-=0.45')
        .from('.hero-actions .btn', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out', stagger: 0.1 }, '-=0.45')
        .from('.hero-meta', { opacity: 0, x: 20, duration: 0.8, ease: 'power2.out' }, '-=0.6')
        .from('.scroll-cue', { opacity: 0, duration: 0.6 }, '-=0.3')

      cancelWait = waitForIntro(() => tl.play())
    }, root)
    return () => {
      cancelWait?.()
      ctx.revert()
    }
  }, [])

  return (
    <header className="hero" id="hero" ref={root}>
      {/* Plan de fond : silhouettes historiques à contre-jour */}
      <div className="cine-stage">
        <div className="stage-glow" />
        {hero.backdrop && (
          <div
            className="stage-figures"
            style={{ backgroundImage: `url(${hero.backdrop})` }}
          />
        )}
        {/* Voile d'obscurité qui se retire pour révéler la scène */}
        <div className="stage-dark" />
        {/* Halo de lumière chaude d'accent */}
        <div className="stage-spot" />
      </div>

      {/* Braises : vidéo réelle en surimpression (mélange « screen ») */}
      <video
        ref={embersRef}
        className="hero-embers"
        src="/assets/braises.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="hero-inner">
        <span className="hero-kicker kicker">{hero.kicker}</span>
        <h1 className="hero-title">
          <span className="line">{hero.title}</span>
          <br />
          <span className="line accent">{hero.titleAccent}</span>
        </h1>
        <p className="hero-tagline">{hero.tagline}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to={hero.ctaPrimary.href}>
            {hero.ctaPrimary.label}
          </Link>
          <Link className="btn btn-ghost" to={hero.ctaSecondary.href}>
            {hero.ctaSecondary.label}
          </Link>
        </div>
      </div>

      <div className="hero-meta">
        <div className="tag">// disponibilités</div>
        {hero.locations.map((loc) => (
          <div key={loc}>{loc}</div>
        ))}
      </div>

      <div className="scroll-cue">
        <span>Défiler</span>
        <span className="line" />
      </div>
    </header>
  )
}
