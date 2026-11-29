import { useEffect } from "react"
import { motion, useMotionValue, useSpring } from "motion/react"
import { useFinePointer } from "@/lib/hooks"

/** Soft pink/green aura that trails the cursor (desktop only). */
export function CursorGlow() {
  const fine = useFinePointer()
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 90, damping: 18, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 90, damping: 18, mass: 0.6 })

  useEffect(() => {
    if (!fine) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 210)
      y.set(e.clientY - 210)
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [fine, x, y])

  if (!fine) return null
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[5] size-[420px] rounded-full opacity-60 mix-blend-multiply blur-3xl"
      style={{
        x: sx,
        y: sy,
        background: "radial-gradient(circle, rgba(245,131,171,.55), rgba(156,200,171,.35) 60%, transparent 72%)",
      }}
    />
  )
}
