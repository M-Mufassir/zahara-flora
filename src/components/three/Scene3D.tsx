import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { hasWebGL, useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks"
import { cn } from "@/lib/utils"

// three.js + react-three-fiber live in their own lazy chunk, so first paint stays light.
const HeroCanvas = lazy(() => import("./HeroCanvas"))

/**
 * The 3D hero bloom. Lazy-loaded, paused when off-screen, capped DPR, and
 * quietly absent (the CSS glow remains) when WebGL is unavailable.
 */
export function HeroBloom({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [supported, setSupported] = useState(false)
  const small = useMediaQuery("(max-width: 767px)")
  const reduce = usePrefersReducedMotion()

  useEffect(() => setSupported(hasWebGL()), [])
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={cn("pointer-events-none absolute", className)} aria-hidden>
      {supported && (
        <Suspense fallback={null}>
          <HeroCanvas active={visible && !reduce} small={small} />
        </Suspense>
      )}
    </div>
  )
}
