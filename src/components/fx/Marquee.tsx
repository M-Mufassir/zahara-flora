import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface MarqueeProps {
  children: ReactNode
  reverse?: boolean
  /** Seconds for one full loop. */
  duration?: number
  className?: string
  pauseOnHover?: boolean
}

/** Seamless infinite marquee — children are rendered twice. */
export function Marquee({ children, reverse, duration = 40, className, pauseOnHover = true }: MarqueeProps) {
  return (
    <div className={cn("group flex overflow-hidden", className)} aria-hidden>
      <div
        className={cn(
          "flex min-w-max shrink-0 animate-marquee items-center",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        style={{
          ["--marquee-duration" as string]: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  )
}
