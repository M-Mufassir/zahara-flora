import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

import type { StyleCategory } from "@/data/categories"
import { cn } from "@/lib/utils"

export function CategoryCard({ category, featured = false }: { category: StyleCategory; featured?: boolean }) {
  const cover = category.images[0]

  return (
    <Link
      to={`/styling-services#${category.slug}`}
      className={cn(
        "group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-border bg-muted",
        featured && "sm:aspect-[16/10] sm:col-span-2",
      )}
    >
      {cover ? (
        <img
          src={cover}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted to-border text-center text-sm text-muted-foreground">
          Photography coming soon
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />

      {category.eyebrow === "Featured specialty" && (
        <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
          Featured specialty
        </span>
      )}

      <div className="relative z-10 flex items-end justify-between gap-3 p-5">
        <div>
          <h3 className="font-heading text-xl text-white">{category.name}</h3>
          {category.isPlaceholder && (
            <p className="mt-1 text-xs text-white/70">Photography coming soon</p>
          )}
        </div>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  )
}
