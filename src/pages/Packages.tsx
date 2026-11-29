import { useMemo, useState } from "react"
import { Seo } from "@/components/shared/Seo"
import { useSearchParams } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { packages, type Occasion } from "@/data/packages"
import { styleCategories } from "@/data/categories"
import type { StyleCategorySlug } from "@/lib/media"
import { PackageCard } from "@/components/shared/PackageCard"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { cn } from "@/lib/utils"

const occasions: { label: string; value: Occasion | "all" }[] = [
  { label: "All occasions", value: "all" },
  { label: "Wedding", value: "wedding" },
  { label: "Birthday", value: "birthday" },
  { label: "Special", value: "special" },
]

const chip = (on: boolean) =>
  cn("min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-all active:scale-95", on ? "border-transparent bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-md" : "border-sage-200 bg-white text-sage-800 hover:border-blush-400")

export default function PackagesPage() {
  const [params] = useSearchParams()
  const [occasion, setOccasion] = useState<Occasion | "all">("all")
  const [category, setCategory] = useState<StyleCategorySlug | "all">((params.get("category") as StyleCategorySlug | null) ?? "all")
  const list = useMemo(() => packages.filter((p) => (occasion === "all" || p.occasion === occasion) && (category === "all" || p.styleCategory === category)), [occasion, category])

  return (
    <div className="mesh-bg pt-28 lg:pt-36">
      <Seo path="/packages" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" eyebrow="Packages" title="Find the *right* package" description="Filter by occasion and style — every package can still be tailored to your date and venue." />
        <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" data-lenis-prevent-wheel>
          {occasions.map((o) => (
            <button key={o.value} className={chip(occasion === o.value)} onClick={() => setOccasion(o.value)}>{o.label}</button>
          ))}
        </div>
        <div className="no-scrollbar -mx-5 mt-2 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" data-lenis-prevent-wheel>
          <button className={chip(category === "all")} onClick={() => setCategory("all")}>Every style</button>
          {styleCategories.map((c) => (
            <button key={c.slug} className={chip(category === c.slug)} onClick={() => setCategory(c.slug)}>{c.name.replace(" Styling", "").replace(" & Cultural", "")}</button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-8 pb-20 sm:px-8">
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.45 }}>
                <PackageCard pkg={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-20 text-center text-sage-800/60">No packages match those filters yet — message us and we'll style it for you.</p>}
      </section>
      <CtaBanner />
    </div>
  )
}
