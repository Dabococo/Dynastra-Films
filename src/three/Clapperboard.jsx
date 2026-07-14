import { forwardRef, useEffect, useMemo, useRef, useImperativeHandle } from 'react'
import * as THREE from 'three'

/**
 * Clap de cinéma 3D entièrement procédural, calqué sur le vrai clap de
 * tournage Dynastra : planche acrylique blanche annotée au feutre rouge,
 * baguettes noires à chevrons colorés, charnière à gauche.
 * Les inscriptions sont dessinées sur un canvas 2D utilisé comme texture.
 */

// Dimensions (unités scène)
const BOARD_W = 3.2
const BOARD_H = 2.35
const BOARD_T = 0.08
const STICK_W = 3.3
const STICK_H = 0.32
const STICK_T = 0.12

// Chevrons des baguettes — palette du clap réel
const STRIPES = ['#6f675e', '#3f9b46', '#e4c33c', '#2ab5c9', '#c9242b', '#d9c9a8', '#8a8078', '#5d4a4e']

function makeBoardTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 752
  const ctx = canvas.getContext('2d')
  const W = canvas.width
  const H = canvas.height

  // Fond acrylique blanc cassé, léger vignettage
  ctx.fillStyle = '#f4f1ea'
  ctx.fillRect(0, 0, W, H)
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.75)
  vig.addColorStop(0, 'rgba(0,0,0,0)')
  vig.addColorStop(1, 'rgba(60,50,40,0.10)')
  ctx.fillStyle = vig
  ctx.fillRect(0, 0, W, H)

  const black = '#191512'
  const line = (x1, y1, x2, y2, w = 5) => {
    ctx.strokeStyle = black
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }
  const label = (text, x, y, size = 34) => {
    ctx.fillStyle = black
    ctx.font = `700 ${size}px Archivo, sans-serif`
    ctx.textBaseline = 'alphabetic'
    ctx.fillText(text, x, y)
  }
  // Écriture « feutre rouge » : légère rotation aléatoire par caractère
  const marker = (text, x, y, size = 58, angle = -0.02) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle)
    ctx.fillStyle = '#d32330'
    ctx.font = `${size}px 'Permanent Marker', 'Comic Sans MS', cursive`
    let cx = 0
    for (let i = 0; i < text.length; i++) {
      const ch = text[i]
      ctx.save()
      ctx.translate(cx, Math.sin(i * 1.7) * size * 0.03)
      ctx.rotate(((i % 3) - 1) * 0.03)
      ctx.fillText(ch, 0, 0)
      ctx.restore()
      cx += ctx.measureText(ch).width + size * 0.02
    }
    ctx.restore()
  }

  // --- Rangée 1 : PROD. ---------------------------------------------------
  line(40, 168, W - 40, 168)
  label('PROD.', 52, 152, 38)
  marker('DYNASTRA FILMS', 210, 140, 74, -0.015)

  // --- Rangée 2 : SCENE / TAKE -------------------------------------------
  line(40, 320, W - 40, 320)
  line(700, 168, 700, 320)
  label('SCENE', 330, 208, 30)
  label('TAKE', 790, 208, 30)
  marker('S16 / PLAN 4', 260, 300, 62, 0.01)
  marker('2', 830, 300, 78, 0.05)

  // --- Rangée 3 : ROLL ------------------------------------------------------
  line(40, 452, W - 40, 452)
  label('ROLL', 52, 360, 30)
  marker('LOUIS', 70, 438, 64, -0.02)

  // --- Rangée 4 : DIRECTOR --------------------------------------------------
  line(40, 570, W - 40, 570)
  label('DIRECTOR:', 52, 528, 34)
  marker('SEB et TIB', 240, 558, 54, 0.012)
  label('Day·Night', 620, 512, 30)
  label('Int·Ext', 830, 512, 30)
  // cercle rouge autour de « Int·Ext »
  ctx.strokeStyle = '#d32330'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.ellipse(878, 502, 82, 34, -0.04, 0, Math.PI * 2)
  ctx.stroke()

  // --- Rangée 5 : CAMERA ----------------------------------------------------
  line(40, 682, W - 40, 682)
  label('CAMERA:', 52, 640, 34)
  marker('ALEX', 230, 652, 58, -0.01)
  label('Mos', 900, 620, 28)
  label('Sync', 898, 660, 28)
  label('Filter', 620, 650, 28)

  // --- Rangée 6 : DATE --------------------------------------------------------
  label('DATE:', 52, H - 18, 34)
  marker('14/07', 190, H - 14, 56, 0.02)

  const tex = new THREE.CanvasTexture(canvas)
  tex.anisotropy = 8
  tex.colorSpace = THREE.SRGBColorSpace
  return { tex, canvas, redraw: null }
}

function makeStickTexture(mirrored) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 96
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#15120f'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const n = STRIPES.length
  const band = canvas.width / (n + 1)
  const slant = mirrored ? -46 : 46
  for (let i = 0; i < n; i++) {
    const x = 60 + i * band
    ctx.fillStyle = STRIPES[i]
    ctx.beginPath()
    ctx.moveTo(x, canvas.height)
    ctx.lineTo(x + slant, 0)
    ctx.lineTo(x + slant + band * 0.55, 0)
    ctx.lineTo(x + band * 0.55, canvas.height)
    ctx.closePath()
    ctx.fill()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.anisotropy = 8
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function Stick({ texture }) {
  const plastic = { metalness: 0.1, roughness: 0.45 }
  return (
    <mesh castShadow>
      <boxGeometry args={[STICK_W, STICK_H, STICK_T]} />
      {/* +x, -x, +y (dessus), -y, +z (face), -z (dos) */}
      <meshStandardMaterial attach="material-0" color="#15120f" {...plastic} />
      <meshStandardMaterial attach="material-1" color="#15120f" {...plastic} />
      <meshStandardMaterial attach="material-2" map={texture} {...plastic} />
      <meshStandardMaterial attach="material-3" color="#15120f" {...plastic} />
      <meshStandardMaterial attach="material-4" map={texture} {...plastic} />
      <meshStandardMaterial attach="material-5" map={texture} {...plastic} />
    </mesh>
  )
}

/**
 * ref expose { stick } : le groupe pivot de la baguette supérieure
 * (rotation.z = 0 fermé, ~0.5 ouvert), pour être piloté par GSAP.
 */
const Clapperboard = forwardRef(function Clapperboard(props, ref) {
  const stickPivot = useRef()
  useImperativeHandle(ref, () => ({ stick: stickPivot.current }), [])

  const board = useMemo(() => makeBoardTexture(), [])
  const stripesTop = useMemo(() => makeStickTexture(false), [])
  const stripesBottom = useMemo(() => makeStickTexture(true), [])

  // Redessine la planche quand la police « feutre » est prête
  useEffect(() => {
    let alive = true
    if (document.fonts?.load) {
      Promise.all([
        document.fonts.load("74px 'Permanent Marker'"),
        document.fonts.load('700 38px Archivo'),
      ])
        .then(() => {
          if (!alive) return
          const fresh = makeBoardTexture()
          board.tex.image = fresh.tex.image
          board.tex.needsUpdate = true
        })
        .catch(() => {})
    }
    return () => {
      alive = false
    }
  }, [board])

  const whiteBoard = {
    color: '#efece4',
    metalness: 0.05,
    roughness: 0.3,
    clearcoat: 0.6,
    clearcoatRoughness: 0.35,
  }

  const boardTopY = BOARD_H / 2
  const bottomStickY = boardTopY + STICK_H / 2
  const pivotY = boardTopY + STICK_H
  const pivotX = -BOARD_W / 2 - 0.05

  return (
    <group {...props}>
      {/* Planche blanche */}
      <mesh>
        <boxGeometry args={[BOARD_W, BOARD_H, BOARD_T]} />
        <meshPhysicalMaterial attach="material-0" {...whiteBoard} />
        <meshPhysicalMaterial attach="material-1" {...whiteBoard} />
        <meshPhysicalMaterial attach="material-2" {...whiteBoard} />
        <meshPhysicalMaterial attach="material-3" {...whiteBoard} />
        <meshPhysicalMaterial attach="material-4" {...whiteBoard} map={board.tex} />
        <meshPhysicalMaterial attach="material-5" {...whiteBoard} />
      </mesh>

      {/* Baguette inférieure, solidaire de la planche */}
      <group position={[0, bottomStickY, 0]}>
        <Stick texture={stripesBottom} />
      </group>

      {/* Baguette supérieure, articulée à gauche */}
      <group ref={stickPivot} position={[pivotX, pivotY, 0]}>
        <group position={[-pivotX, STICK_H / 2, 0]}>
          <Stick texture={stripesTop} />
        </group>
      </group>

      {/* Charnière : axe + deux boulons */}
      <group position={[pivotX, pivotY, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, STICK_T * 2.6, 24]} />
          <meshStandardMaterial color="#1a1613" metalness={0.7} roughness={0.35} />
        </mesh>
        {[1, -1].map((s) => (
          <mesh key={s} position={[0, 0, s * STICK_T * 1.35]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.04, 24]} />
            <meshStandardMaterial color="#26211c" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Boulons d'angle de la planche, comme sur le vrai clap */}
      {[
        [-BOARD_W / 2 + 0.16, BOARD_H / 2 - 0.16],
        [BOARD_W / 2 - 0.16, BOARD_H / 2 - 0.16],
        [-BOARD_W / 2 + 0.16, -BOARD_H / 2 + 0.16],
        [BOARD_W / 2 - 0.16, -BOARD_H / 2 + 0.16],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, BOARD_T / 2 + 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.03, 16]} />
          <meshStandardMaterial color="#8f8a83" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  )
})

export default Clapperboard
