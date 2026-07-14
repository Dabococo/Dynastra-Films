import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import Clapperboard from '../three/Clapperboard'
import { shouldPlayIntro, markIntroDone } from '../lib/intro'

/**
 * Intro d'accueil : un clap de cinéma 3D surgit de loin, fonce vers nous
 * (zoom in), claque (flash) puis continue vers la caméra en s'estompant
 * pour laisser place au site. Joue une fois par session, passable au clic.
 */

function Scene({ onImpact, onExitStart }) {
  const group = useRef()
  const clap = useRef()
  const { viewport } = useThree()

  // Le clap tient dans le cadre quel que soit l'écran
  const fit = Math.min(1, viewport.width / 4.4)

  useLayoutEffect(() => {
    const g = group.current
    const stick = clap.current?.stick
    if (!g || !stick) return

    // État initial : loin en profondeur (petit), légèrement de biais, baguette ouverte
    g.position.set(0, -0.2, -4.2)
    g.rotation.set(0.06, 0.4, -0.06)
    stick.rotation.z = 0.52

    const tl = gsap.timeline()
    tl
      // 1) Le clap fonce vers nous en grossissant, et se redresse face caméra
      .to(g.position, { z: 1.3, y: -0.32, duration: 0.72, ease: 'power2.out', delay: 0.12 })
      .to(g.rotation, { x: 0.02, y: -0.04, z: 0.01, duration: 0.72, ease: 'power2.out' }, '<')
      // 2) Anticipation : la baguette s'ouvre un peu plus
      .to(stick.rotation, { z: 0.64, duration: 0.16, ease: 'power2.out' }, '-=0.12')
      // 3) CLAP ! Fermeture sèche, juste avant de disparaître
      .to(stick.rotation, { z: 0, duration: 0.09, ease: 'power4.in' })
      .add(() => onImpact())
      // Secousse d'impact (recul en profondeur + micro-rebond de la baguette)
      .to(g.position, { z: '-=0.3', duration: 0.05, ease: 'power2.out' })
      .to(g.rotation, { z: 0.03, duration: 0.05, ease: 'power2.out' }, '<')
      .to(stick.rotation, { z: 0.05, duration: 0.06, ease: 'power2.out' }, '<')
      .to(g.position, { z: '+=0.3', duration: 0.16, ease: 'power2.out' })
      .to(g.rotation, { z: 0, duration: 0.16, ease: 'power2.out' }, '<')
      .to(stick.rotation, { z: 0, duration: 0.1, ease: 'power2.in' }, '<')
      // 4) Disparition : il fonce vers la caméra et l'engloutit pendant le fondu
      .add(() => onExitStart(), '+=0.12')
      .to(g.position, { z: 6.1, duration: 0.5, ease: 'power2.in' }, '<')
      .to(g.rotation, { x: 0.12, duration: 0.5, ease: 'power2.in' }, '<')

    return () => tl.kill()
  }, [onImpact, onExitStart])

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={2.1} color="#fff2e4" />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#ffd9c2" />
      {/* Lueur rouge « sang » derrière le clap, signature du site */}
      <pointLight position={[0, -2.2, -3.5]} intensity={26} distance={14} color="#cf1f2a" />
      <group scale={fit}>
        <group ref={group}>
          <Clapperboard ref={clap} />
        </group>
      </group>
    </>
  )
}

export default function CinemaIntro() {
  const [active, setActive] = useState(() => shouldPlayIntro())
  const overlayRef = useRef(null)
  const flashRef = useRef(null)
  const finishing = useRef(false)

  // Verrouille le scroll tant que l'intro joue
  useEffect(() => {
    if (!active) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [active])

  const finish = useCallback((fast) => {
    if (finishing.current) return
    finishing.current = true
    markIntroDone()
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: fast ? 0.35 : 0.55,
      ease: 'power2.inOut',
      onComplete: () => setActive(false),
    })
  }, [])

  const handleImpact = useCallback(() => {
    // Flash lumineux du claquement
    if (flashRef.current) {
      gsap.fromTo(
        flashRef.current,
        { opacity: 0.9 },
        { opacity: 0, duration: 0.55, ease: 'power2.out' },
      )
    }
  }, [])

  const handleExitStart = useCallback(() => finish(false), [finish])
  const skip = useCallback(() => finish(true), [finish])

  useEffect(() => {
    if (!active) return
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, skip])

  if (!active) return null

  return (
    <div className="intro-clap" ref={overlayRef} onClick={skip} role="presentation">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.3, 6.4], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene onImpact={handleImpact} onExitStart={handleExitStart} />
      </Canvas>
      <div className="intro-flash" ref={flashRef} />
      <div className="grain" style={{ position: 'absolute', zIndex: 3 }} />
      <button type="button" className="intro-skip" onClick={skip}>
        Passer l'intro →
      </button>
    </div>
  )
}
