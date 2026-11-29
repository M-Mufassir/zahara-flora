import { useEffect, useState } from "react"
import { useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

interface TypewriterProps {
  words: string[]
  className?: string
  typeMs?: number
  deleteMs?: number
  holdMs?: number
}

/** Types a word, holds, deletes, moves to the next. Respects reduced motion. */
export function Typewriter({ words, className, typeMs = 85, deleteMs = 45, holdMs = 1700 }: TypewriterProps) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = words[index % words.length]
    let t: ReturnType<typeof setTimeout>
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), holdMs)
    } else if (deleting && text === "") {
      t = setTimeout(() => {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      }, 250)
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? deleteMs : typeMs,
      )
    }
    return () => clearTimeout(t)
  }, [text, deleting, index, words, reduce, typeMs, deleteMs, holdMs])

  return (
    <span className={cn("inline-block", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {reduce ? words[0] : text}
        <span className="ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] rounded-full bg-current animate-caret" />
      </span>
    </span>
  )
}
