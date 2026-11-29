import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import BloomScene from "./BloomScene"

interface Props {
  active: boolean
  small: boolean
}

export default function HeroCanvas({ active, small }: Props) {
  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      dpr={[1, small ? 1.5 : 1.8]}
      camera={{ position: [0, 0.3, 5.4], fov: 34 }}
      gl={{ alpha: true, antialias: !small, powerPreference: "high-performance" }}
      eventSource={document.body}
      eventPrefix="client"
      style={{ pointerEvents: "none" }}
    >
      <Suspense fallback={null}>
        <BloomScene lite={small} />
      </Suspense>
    </Canvas>
  )
}
