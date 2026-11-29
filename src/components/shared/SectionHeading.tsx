import { SplitText } from "@/components/fx/SplitText"
import { Reveal } from "@/components/fx/Reveal"
import { cn } from "@/lib/utils"

interface Props {
  eyebrow: string
  title: string
  description?: string
  align?: "left" | "center"
  tone?: "light" | "dark"
  as?: "h1" | "h2"
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = "left", tone = "light", as: Tag = "h2", className }: Props) {
  const dark = tone === "dark"
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase",
            dark ? "bg-white/10 text-blush-200" : "bg-blush-100 text-blush-700",
          )}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {eyebrow}
        </span>
      </Reveal>
      <Tag className={cn("mt-5 text-[2.6rem] leading-[0.98] sm:text-6xl lg:text-7xl", dark ? "text-white" : "text-sage-950")}>
        <SplitText text={title} />
      </Tag>
      {description && (
        <Reveal delay={0.15}>
          <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-sage-800/75")}>{description}</p>
        </Reveal>
      )}
    </div>
  )
}
