import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

/**
 * Pièce 3D centrale du hero : une bobine de film de cinéma (vintage),
 * métal sombre + liseré rouge, en rotation lente sur son propre axe.
 * Entièrement procédurale — évoque directement la production audiovisuelle.
 */
const RIM_R = 2.0 // rayon extérieur (centre du tube)
const HUB_RING_R = 0.52 // petit anneau central
const SPOKES = 6
const FLANGE_Z = 0.34 // demi-écart entre les deux joues

function Flange({ z, metal, accent }) {
  const midR = (RIM_R + HUB_RING_R) / 2
  const spokeLen = RIM_R - HUB_RING_R
  return (
    <group position={[0, 0, z]}>
      {/* Jante extérieure */}
      <mesh>
        <torusGeometry args={[RIM_R, 0.07, 24, 96]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      {/* Anneau central */}
      <mesh>
        <torusGeometry args={[HUB_RING_R, 0.05, 20, 64]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      {/* Rayons */}
      {Array.from({ length: SPOKES }).map((_, i) => (
        <group key={i} rotation={[0, 0, (i / SPOKES) * Math.PI * 2]}>
          <mesh position={[midR, 0, 0]}>
            <boxGeometry args={[spokeLen, 0.12, 0.05]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          {/* petit trou de manipulation près du moyeu */}
          <mesh position={[HUB_RING_R + 0.34, 0, 0]}>
            <torusGeometry args={[0.1, 0.028, 12, 24]} />
            <meshStandardMaterial {...accent} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function Centerpiece() {
  const spin = useRef()

  const metal = useMemo(
    () => ({ color: '#17110f', metalness: 0.92, roughness: 0.34, emissive: '#3a0a0c', emissiveIntensity: 0.25 }),
    [],
  )
  const accent = useMemo(
    () => ({ color: '#cf1f2a', metalness: 0.6, roughness: 0.3, emissive: '#cf1f2a', emissiveIntensity: 1.4, toneMapped: false }),
    [],
  )
  const film = useMemo(
    () => ({ color: '#0b0908', metalness: 0.2, roughness: 0.7, emissive: '#180605', emissiveIntensity: 0.3 }),
    [],
  )

  useFrame((state, delta) => {
    if (spin.current) {
      // Rotation lente et régulière sur l'axe de la bobine
      spin.current.rotation.z += delta * 0.32
    }
  })

  return (
    <Float speed={0.9} rotationIntensity={0.12} floatIntensity={0.5}>
      {/* Inclinaison fixe pour une vue 3/4 */}
      <group rotation={[-0.42, 0.34, 0.12]}>
        <group ref={spin}>
          {/* Pellicule enroulée entre les joues */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.5, 1.5, FLANGE_Z * 2 - 0.04, 64, 1, true]} />
            <meshStandardMaterial {...film} side={2} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.95, 0.95, FLANGE_Z * 2 - 0.02, 64, 1, true]} />
            <meshStandardMaterial {...film} side={2} />
          </mesh>

          {/* Moyeu central */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.34, FLANGE_Z * 2 + 0.06, 32]} />
            <meshStandardMaterial {...metal} />
          </mesh>
          {/* Axe rouge lumineux traversant le moyeu */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, FLANGE_Z * 2 + 0.4, 24]} />
            <meshStandardMaterial {...accent} />
          </mesh>

          {/* Les deux joues de la bobine */}
          <Flange z={FLANGE_Z} metal={metal} accent={accent} />
          <Flange z={-FLANGE_Z} metal={metal} accent={accent} />
        </group>
      </group>
    </Float>
  )
}
