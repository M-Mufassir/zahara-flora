import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Plus } from "lucide-react"
import { seoConfig, SITE_URL } from "@/lib/seo"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { cn } from "@/lib/utils"

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: seoConfig.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-28" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SectionHeading eyebrow="Good to know" title="Wedding & event decoration, *answered*" align="center" />
      <h2 id="faq-title" className="sr-only">Frequently asked questions about wedding and event decoration in Panadura</h2>
      <div className="mt-10 space-y-3">
        {seoConfig.faq.map((f, i) => {
          const on = open === i
          return (
            <div key={f.q} className={cn("overflow-hidden rounded-3xl border transition-colors", on ? "border-blush-300 bg-white shadow-[0_20px_50px_-30px_rgba(165,44,90,.5)]" : "border-blush-100 bg-white/70")}>
              <h3 className="text-base font-semibold tracking-normal">
                <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans sm:px-7 sm:text-lg">
                  {f.q}
                  <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full transition-all", on ? "rotate-45 bg-blush-500 text-white" : "bg-blush-100 text-blush-600")}>
                    <Plus className="size-5" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                    <p className="px-5 pb-6 text-sage-800/75 sm:px-7 sm:text-lg">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
