import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { cn } from "@/lib/utils"

/** Image that drifts inside its rounded frame as the page scrolls. */
export function ParallaxImage({ src, alt = "", className, amount = 12 }: { src: string; alt?: string; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.img src={src} alt={alt} loading="lazy" decoding="async" style={{ y, scale: 1 + amount / 50 }} className="absolute inset-0 size-full object-cover" />
    </div>
  )
}
