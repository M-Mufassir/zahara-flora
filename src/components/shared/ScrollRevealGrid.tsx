import { useRef, type ReactNode } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * Staggered scroll-in reveal for card grids (Gallery, Packages). Pass a
 * changing `key` at the call site when the underlying items change (e.g. a
 * filter toggle) so the reveal re-runs cleanly on the new set.
 */
export function ScrollRevealGrid({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!containerRef.current) return
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const items = Array.from(containerRef.current.children)
      if (reduceMotion || items.length === 0) return

      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power2.out" },
          ),
      })
    },
    { scope: containerRef },
  )

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
