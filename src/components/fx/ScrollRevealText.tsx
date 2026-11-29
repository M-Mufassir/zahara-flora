import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [6, 0])
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  )
}

/** Words light up one by one as the paragraph scrolls through the viewport. */
export function ScrollRevealText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
  const words = text.split(" ")
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length
        return <Word key={i} word={w} range={[start, start + 1 / words.length]} progress={scrollYProgress} />
      })}
    </p>
  )
}
