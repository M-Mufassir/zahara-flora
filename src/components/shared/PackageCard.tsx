import { Link } from "react-router-dom"
import { ArrowUpRight, Flower2 } from "lucide-react"
import type { Package } from "@/data/packages"
import { getCategoryBySlug } from "@/data/categories"
import { TiltCard } from "@/components/fx/TiltCard"

const occasionLabel = { wedding: "Wedding", birthday: "Birthday", special: "Special occasion" } as const

export function PackageCard({ pkg }: { pkg: Package }) {
  const cat = getCategoryBySlug(pkg.styleCategory)
  const imgs = pkg.gallery.filter((g) => g.type === "image")
  return (
    <TiltCard className="h-full rounded-[28px]">
      <Link
        to={`/packages/${pkg.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-blush-100 bg-white shadow-[0_20px_50px_-30px_rgba(165,44,90,.45)] transition-shadow duration-500 hover:shadow-[0_30px_70px_-28px_rgba(165,44,90,.55)]"
      >
        <div className="relative aspect-[4/3.2] overflow-hidden bg-gradient-to-br from-blush-100 to-sage-100">
          {imgs[0] ? (
            <>
              <img src={imgs[0].src} alt={`${pkg.name} — decoration package by Zahara Flora`} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-all duration-700 group-hover:scale-110" />
              {imgs[1] && (
                <img src={imgs[1].src} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover opacity-0 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100" />
              )}
            </>
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 text-sage-600/70">
              <Flower2 className="size-10" />
              <span className="text-xs font-medium">Photos coming soon</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-sage-950/40 via-transparent to-transparent" />
          <span className="glass absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide text-sage-900">
            {occasionLabel[pkg.occasion]}
          </span>
          <span className="absolute right-3.5 bottom-3.5 flex size-11 items-center justify-center rounded-full bg-white text-blush-600 shadow-lg transition-all duration-500 group-hover:rotate-45 group-hover:bg-blush-500 group-hover:text-white">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-serif-i text-lg text-blush-600">{cat?.eyebrow}</p>
          <h3 className="mt-1 text-2xl leading-tight text-sage-950">{pkg.name}</h3>
          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-sage-800/70">{pkg.description}</p>
          <p className="mt-auto pt-5 text-sm font-semibold text-sage-700">
            {pkg.priceFrom ? `From LKR ${pkg.priceFrom.toLocaleString()}` : "Price on enquiry"}
          </p>
        </div>
      </Link>
    </TiltCard>
  )
}
