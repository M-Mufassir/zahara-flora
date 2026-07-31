import { useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"

import { packages, type Occasion } from "@/data/packages"
import { styleCategories } from "@/data/categories"
import type { StyleCategorySlug } from "@/lib/media"
import { PackageCard } from "@/components/shared/PackageCard"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { ScrollRevealGrid } from "@/components/shared/ScrollRevealGrid"
import { cn } from "@/lib/utils"

const occasionFilters: { label: string; value: Occasion | "all" }[] = [
  { label: "All Occasions", value: "all" },
  { label: "Wedding", value: "wedding" },
  { label: "Birthday", value: "birthday" },
  { label: "Special", value: "special" },
]

export default function PackagesPage() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get("category") as StyleCategorySlug | null

  const [occasion, setOccasion] = useState<Occasion | "all">("all")
  const [category, setCategory] = useState<StyleCategorySlug | "all">(
    initialCategory ?? "all",
  )

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      if (occasion !== "all" && pkg.occasion !== occasion) return false
      if (category !== "all" && pkg.styleCategory !== category) return false
      return true
    })
  }, [occasion, category])

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Packages"
          title="Find the right package for your occasion"
          description="Filter by occasion and styling category — every package can still be tailored to your date and venue."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {occasionFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setOccasion(f.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                occasion === f.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground/70 hover:border-primary/50",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("all")}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              category === "all"
                ? "border-secondary bg-secondary text-secondary-foreground"
                : "border-border bg-background text-foreground/70 hover:border-secondary/50",
            )}
          >
            All Styles
          </button>
          {styleCategories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setCategory(cat.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                category === cat.slug
                  ? "border-secondary bg-secondary text-secondary-foreground"
                  : "border-border bg-background text-foreground/70 hover:border-secondary/50",
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-muted/40 px-8 py-16 text-center text-muted-foreground">
            No packages match that combination yet — enquire on WhatsApp and we'll build one
            for you.
          </div>
        ) : (
          <ScrollRevealGrid
            key={`${occasion}-${category}`}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </ScrollRevealGrid>
        )}
      </section>
    </div>
  )
}
