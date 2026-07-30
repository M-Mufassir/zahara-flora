import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

import type { Package } from "@/data/packages"
import { getCategoryBySlug } from "@/data/categories"

export function PackageCard({ pkg }: { pkg: Package }) {
  const category = getCategoryBySlug(pkg.styleCategory)
  const cover = pkg.gallery[0]?.src

  return (
    <Link
      to={`/packages/${pkg.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {cover ? (
          <img
            src={cover}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-center text-sm text-muted-foreground">
            Photography coming soon
          </div>
        )}
        {category && (
          <span className="absolute top-3 left-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
            {category.name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-heading text-lg text-foreground">{pkg.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{pkg.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-sm font-medium text-foreground">
            {pkg.priceFrom ? `From LKR ${pkg.priceFrom.toLocaleString()}` : "Price on enquiry"}
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-primary">
            View details
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
