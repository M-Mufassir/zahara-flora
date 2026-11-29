import { Suspense, useEffect, useMemo, useRef } from "react"
import * as THREE from "three"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Image } from "@react-three/drei"
import type { GalleryEntry } from "@/lib/gallery"

interface RingProps {
  items: GalleryEntry[]
  onPick: (index: number) => void
}

const CARD_W = 1.5
const CARD_H = 2.05

function Ring({ items, onPick, state }: RingProps & { state: React.RefObject<{ vel: number; drag: boolean; moved: number }> }) {
  const group = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const n = items.length
  const radius = Math.max(3.2, (n * (CARD_W + 0.28)) / (Math.PI * 2))
  const scale = THREE.MathUtils.clamp(viewport.width / 7.2, 0.55, 1.15)

  useFrame((s, dt) => {
    const g = group.current
    if (!g) return
    const st = state.current!
    if (!st.drag) {
      st.vel = THREE.MathUtils.damp(st.vel, 0.18, 1.6, dt) // ease back to idle spin
    }
    g.rotation.y += st.vel * dt
    g.rotation.z = Math.sin(s.clock.elapsedTime * 0.4) * 0.015
  })

  return (
    <group position={[0, -0.1, -(radius + 5.2) * scale]} scale={scale}>
      <group ref={group} rotation={[0.04, 0, 0]}>
        {items.map((it, i) => {
          const a = (i / n) * Math.PI * 2
          return (
            <Image
              key={it.id}
              url={it.src}
              scale={[CARD_W, CARD_H]}
              position={[Math.sin(a) * radius, 0, Math.cos(a) * radius]}
              rotation={[0, a, 0]}
              radius={0.06}
              toneMapped={false}
              transparent
              onClick={(e) => {
                e.stopPropagation()
                if (state.current!.moved < 6) onPick(i)
              }}
              onPointerOver={() => (document.body.style.cursor = "pointer")}
              onPointerOut={() => (document.body.style.cursor = "")}
            />
          )
        })}
      </group>
    </group>
  )
}

/** Draggable 3D cylinder of photos. Drag/swipe to spin, tap a photo to open it. */
export default function GalleryRing({ items, onPick }: RingProps) {
  const wrapper = useRef<HTMLDivElement>(null)
  const state = useRef({ vel: 0.18, drag: false, moved: 0 })
  const last = useRef(0)
  const picks = useMemo(() => items, [items])

  useEffect(() => {
    const el = wrapper.current
    if (!el) return
    const down = (e: PointerEvent) => {
      state.current.drag = true
      state.current.moved = 0
      last.current = e.clientX
      el.setPointerCapture?.(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!state.current.drag) return
      const dx = e.clientX - last.current
      last.current = e.clientX
      state.current.moved += Math.abs(dx)
      state.current.vel = THREE.MathUtils.clamp(dx * 0.06, -5, 5)
    }
    const up = () => {
      state.current.drag = false
    }
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
    el.addEventListener("pointercancel", up)
    return () => {
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("pointercancel", up)
    }
  }, [])

  return (
    <div ref={wrapper} className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing">
      <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 0], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <Suspense fallback={null}>
          <Ring items={picks} onPick={onPick} state={state} />
        </Suspense>
      </Canvas>
    </div>
  )
}
