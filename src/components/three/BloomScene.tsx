import { useMemo, useRef } from "react"
import * as THREE from "three"
import { useFrame, useThree } from "@react-three/fiber"
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei"

/* ---------- procedural geometry ---------- */

/** Cupped petal built from a subdivided plane so shading is smooth. Base at origin, tip along +Y. */
function makePetal({ width = 0.72, height = 1.3, cup = 0.7, curlTip = 0.5, pointy = 0.75 } = {}) {
  const g = new THREE.PlaneGeometry(1, 1, 10, 14)
  const pos = g.attributes.position as THREE.BufferAttribute
  const colors = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5 // 0..1 across
    const v = pos.getY(i) + 0.5 // 0..1 base→tip
    const w = width * Math.pow(Math.sin(Math.PI * Math.pow(v, pointy)), 0.8)
    const x = (u - 0.5) * 2 * w
    const y = v * height
    const z = -cup * x * x - curlTip * Math.pow(Math.max(0, v - 0.6), 2) * 2.2
    pos.setXYZ(i, x, y, z)
    const shade = 0.78 + 0.22 * v
    colors[i * 3] = shade
    colors[i * 3 + 1] = shade
    colors[i * 3 + 2] = shade
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

const PETAL_COLORS = ["#c2266b", "#d63c7c", "#e5568d", "#ee6f9e", "#f58db3", "#f9aac6"]

/* ---------- rose ---------- */

const PETALS = 46
const GOLDEN = 2.399963

function Rose({ intro }: { intro: React.RefObject<number> }) {
  const petalGeo = useMemo(() => makePetal(), [])
  const leafGeo = useMemo(() => makePetal({ width: 0.55, height: 1.5, cup: 0.25, curlTip: 0.15, pointy: 0.55 }), [])
  const mats = useMemo(
    () =>
      PETAL_COLORS.map(
        (c) =>
          new THREE.MeshPhysicalMaterial({
            color: c,
            roughness: 0.42,
            metalness: 0,
            sheen: 0.6,
            sheenRoughness: 0.35,
            sheenColor: new THREE.Color("#ff8fb8"),
            clearcoat: 0.25,
            clearcoatRoughness: 0.5,
            side: THREE.DoubleSide,
            vertexColors: true,
          }),
      ),
    [],
  )
  const leafMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#3f8460", roughness: 0.55, side: THREE.DoubleSide, vertexColors: true }),
    [],
  )
  const refs = useRef<(THREE.Group | null)[]>([])
  const leafRefs = useRef<(THREE.Group | null)[]>([])

  const petals = useMemo(
    () =>
      Array.from({ length: PETALS }, (_, i) => {
        const t = i / (PETALS - 1)
        return {
          angle: i * GOLDEN,
          t,
          scale: 0.3 + 0.95 * Math.pow(t, 0.78),
          tilt: 0.1 + 1.22 * Math.pow(t, 1.05),
          lift: 0.02 + (1 - t) * 0.08,
          radius: 0.03 + t * 0.3,
          mat: mats[Math.min(PETAL_COLORS.length - 1, Math.floor(t * PETAL_COLORS.length))],
        }
      }),
    [mats],
  )

  useFrame(() => {
    const k = THREE.MathUtils.smootherstep(intro.current ?? 1, 0, 1)
    petals.forEach((p, i) => {
      const g = refs.current[i]
      if (!g) return
      const delay = p.t * 0.45
      const local = THREE.MathUtils.clamp((k - delay) / (1 - delay * 0.9), 0, 1)
      g.rotation.x = 0.05 + (p.tilt - 0.05) * local
      g.scale.setScalar(p.scale * (0.2 + 0.8 * local))
    })
    leafRefs.current.forEach((g) => g && g.scale.setScalar(0.9 * k))
  })

  return (
    <group position={[0, -0.55, 0]}>
      {petals.map((p, i) => (
        <group key={i} rotation={[0, p.angle, 0]}>
          <group ref={(el) => void (refs.current[i] = el)} position={[0, p.lift, p.radius]}>
            <mesh geometry={petalGeo} material={p.mat} />
          </group>
        </group>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <group key={`l${i}`} rotation={[0, (i / 7) * Math.PI * 2 + 0.3, 0]}>
          <group ref={(el) => void (leafRefs.current[i] = el)} position={[0, -0.04, 0.35]} rotation={[1.95, 0, 0]}>
            <mesh geometry={leafGeo} material={leafMat} />
          </group>
        </group>
      ))}
    </group>
  )
}

/* ---------- drifting petals ---------- */

function DriftingPetals({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(() => makePetal({ width: 0.7, height: 1, cup: 0.9, curlTip: 0.3 }), [])
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({ roughness: 0.5, side: THREE.DoubleSide, vertexColors: true }),
    [],
  )
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 9,
        y: Math.random() * 8 - 4,
        z: (Math.random() - 0.5) * 5 - 0.5,
        s: 0.1 + Math.random() * 0.17,
        speed: 0.12 + Math.random() * 0.22,
        sway: 0.4 + Math.random() * 0.8,
        phase: Math.random() * 6.28,
        spin: new THREE.Vector3(Math.random() * 1.2, Math.random() * 1.2, Math.random() * 1.2),
        color: new THREE.Color(Math.random() < 0.72 ? PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)] : ["#66a47d", "#9cc8ab", "#c6e0ce"][Math.floor(Math.random() * 3)]),
      })),
    [count],
  )

  useFrame((state, dt) => {
    const m = mesh.current
    if (!m) return
    const t = state.clock.elapsedTime
    data.forEach((d, i) => {
      d.y -= d.speed * dt
      if (d.y < -4.2) d.y = 4.2
      dummy.position.set(d.x + Math.sin(t * 0.5 + d.phase) * d.sway, d.y, d.z)
      dummy.rotation.set(d.spin.x * t + d.phase, d.spin.y * t, d.spin.z * t)
      dummy.scale.setScalar(d.s)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
      m.setColorAt(i, d.color)
    })
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  })

  return <instancedMesh ref={mesh} args={[geo, mat, count]} frustumCulled={false} />
}

/* ---------- rig ---------- */

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const base = THREE.MathUtils.clamp(viewport.width / 4.6, 0.5, 1.1)

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    const tx = state.pointer.y * -0.35 + 0.55 + Math.sin(t * 0.6) * 0.04
    const ty = t * 0.18 + state.pointer.x * 0.55
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 3, dt)
    g.rotation.y = ty
    g.position.y = Math.sin(t * 0.9) * 0.07
  })

  return (
    <group scale={base}>
      <group ref={group}>{children}</group>
    </group>
  )
}

/* ---------- scene ---------- */

export default function BloomScene({ lite }: { lite?: boolean }) {
  const intro = useRef(0)
  useFrame((_, dt) => {
    intro.current = Math.min(1, intro.current + dt / 2.4)
  })

  return (
    <>
      <ambientLight intensity={0.3} color="#ffe3ee" />
      <directionalLight position={[3, 5, 4]} intensity={1.3} color="#fff4f8" />
      <pointLight position={[-4, 1, 3]} intensity={12} color="#ff9cc0" />
      <pointLight position={[3, -2, -2]} intensity={10} color="#9cc8ab" />

      <Environment resolution={128} frames={1} environmentIntensity={0.7}>
        <Lightformer form="rect" intensity={2.6} position={[0, 5, -4]} scale={[12, 5, 1]} color="#fff0f5" />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} scale={[5, 6, 1]} color="#ffc9dc" />
        <Lightformer form="ring" intensity={2.2} position={[5, 2, 3]} scale={4} color="#c6e0ce" />
        <Lightformer form="circle" intensity={1.4} position={[0, -4, 3]} scale={6} color="#ffe9f0" />
      </Environment>

      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
        <Rig>
          <Rose intro={intro} />
        </Rig>
      </Float>

      <DriftingPetals count={lite ? 26 : 56} />
      <Sparkles count={lite ? 18 : 40} scale={[8, 6, 4]} size={3.5} speed={0.35} opacity={0.8} color="#e8c887" />
    </>
  )
}
