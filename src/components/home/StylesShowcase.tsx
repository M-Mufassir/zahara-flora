import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { styleCategories } from "@/data/categories"
import { SectionHeading } from "@/components/shared/SectionHeading"

const coverIndex: Record<string, number> = { nikah_walima: 10, traditional_sinhala: 0, natural: 0, modern: 0, luxury: 7 }

/** Expanding photo panels. Hover (desktop) or tap (touch) to open one. */
export function StylesShowcase() {
  const items = styleCategories.filter((c) => c.images.length > 0)
  const [active, setActive] = useState(0)

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-28">
      <SectionHeading eyebrow="Signature styles" title="Five ways to set the *scene*" description="Tap a style to open it — each one is a complete look, from stage to table." />
      <div className="mt-10 flex h-[86svh] max-h-[820px] min-h-[560px] flex-col gap-2.5 sm:mt-14 lg:h-[72svh] lg:flex-row lg:gap-3">
        {items.map((c, i) => {
          const on = active === i
          return (
            <motion.div
              key={c.slug}
              role="button"
              tabIndex={0}
              aria-expanded={on}
              onClick={() => setActive(i)}
              onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(i)}
              animate={{ flexGrow: on ? 6 : 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[3.75rem] min-w-0 basis-0 cursor-pointer overflow-hidden rounded-[26px] bg-sage-900 lg:min-w-[4.5rem] lg:rounded-[32px]"
            >
              <img src={c.images[coverIndex[c.slug] ?? 0]} alt={c.name} loading="lazy" decoding="async" className={`absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ${on ? "scale-100" : "scale-125"}`} />
              <div className={`absolute inset-0 transition-opacity duration-700 ${on ? "bg-gradient-to-t from-sage-950/90 via-sage-950/20 to-transparent" : "bg-sage-950/45"}`} />

              {/* collapsed label */}
              <div className={`absolute inset-0 flex items-center gap-3 px-5 transition-opacity duration-300 lg:flex-col lg:justify-end lg:px-0 lg:pb-7 ${on ? "pointer-events-none opacity-0" : "opacity-100"}`}>
                <span className="font-serif-i text-2xl text-blush-200">0{i + 1}</span>
                <span className="font-display text-lg font-semibold text-white lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-xl">{c.name.split(" ")[0]}{c.name.startsWith("Nikah") ? " & Walima" : ""}</span>
              </div>

              <AnimatePresence>
                {on && (
                  <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ delay: 0.25, duration: 0.55 }} className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
                    <p className="font-serif-i text-xl text-blush-200 sm:text-2xl">{c.eyebrow}</p>
                    <h3 className="mt-1 max-w-xl text-3xl text-white sm:text-5xl">{c.name.replace(" Styling", "")}</h3>
                    <p className="mt-3 line-clamp-2 max-w-xl text-sm text-white/75 sm:line-clamp-3 sm:text-base">{c.description}</p>
                    <Link to={`/gallery?category=${c.slug}`} onClick={(e) => e.stopPropagation()} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-sage-900 transition-colors hover:bg-blush-100">
                      See the photos <ArrowUpRight className="size-4" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
