import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

interface SplitTextProps {
  /** Wrap words in *asterisks* for serif-italic gradient emphasis. */
  text: string
  className?: string
  delay?: number
  stagger?: number
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean
}

/** Word-by-word masked rise reveal. */
export function SplitText({ text, className, delay = 0, stagger = 0.06, immediate }: SplitTextProps) {
  const reduce = useReducedMotion()
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  let idx = 0

  return (
    <span className={cn("inline", className)} aria-label={text.replace(/\*/g, "")}>
      {parts.map((part, pi) => {
        const emphasised = part.startsWith("*")
        const words = (emphasised ? part.slice(1, -1) : part).split(" ").filter(Boolean)
        return words.map((word, wi) => {
          const i = idx++
          return (
            <motion.span
              key={`${pi}-${wi}`}
              aria-hidden
              className="inline-block overflow-hidden pb-[0.12em] align-bottom"
              style={{ marginRight: "0.26em" }}
              initial={reduce ? false : "hidden"}
              {...(immediate
                ? { animate: "show" }
                : { whileInView: "show", viewport: { once: true, margin: "0px 0px -8% 0px" } })}
            >
              <motion.span
                className={cn("inline-block", emphasised && "font-serif-i pr-[0.06em] text-gradient")}
                variants={{
                  hidden: { y: "115%", rotate: 4 },
                  show: { y: 0, rotate: 0, transition: { duration: 0.85, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                {word}
              </motion.span>
            </motion.span>
          )
        })
      })}
    </span>
  )
}
