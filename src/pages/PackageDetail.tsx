import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowLeft, Check, MessageCircle } from "lucide-react"

import { getPackageById } from "@/data/packages"
import { getCategoryBySlug } from "@/data/categories"
import { buildWhatsAppLink, packageEnquiryMessage } from "@/lib/whatsapp"
import { CtaBanner } from "@/components/shared/CtaBanner"

export default function PackageDetailPage() {
  const { id } = useParams<{ id: string }>()
  const pkg = id ? getPackageById(id) : undefined

  if (!pkg) return <Navigate to="/packages" replace />

  const category = getCategoryBySlug(pkg.styleCategory)

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/packages"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to all packages
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {category && (
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
              {category.name}
            </span>
          )}
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-foreground">
            {pkg.occasion}
          </span>
        </div>

        <h1 className="mt-3 font-heading text-3xl text-foreground sm:text-4xl">{pkg.name}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{pkg.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <span className="font-heading text-2xl text-foreground">
            {pkg.priceFrom ? `From LKR ${pkg.priceFrom.toLocaleString()}` : "Price on enquiry"}
          </span>
          <a
            href={buildWhatsAppLink(packageEnquiryMessage(pkg.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-blush inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="size-4" />
            Enquire about this package
          </a>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        {pkg.gallery.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {pkg.gallery.map((item) => (
              <div key={item.src} className="overflow-hidden rounded-xl bg-muted">
                {item.type === "image" ? (
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    className="aspect-square size-full object-cover"
                  />
                ) : (
                  <video
                    src={item.src}
                    poster={item.poster}
                    muted
                    loop
                    playsInline
                    controls
                    className="aspect-square size-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex aspect-[16/6] items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 px-8 text-center text-sm text-muted-foreground">
            Photography for this package is coming soon.
          </div>
        )}
      </section>

      <section className="mx-auto mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl text-foreground">What's included</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {pkg.inclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-foreground/80">
              <Check className="mt-0.5 size-4 shrink-0 text-secondary" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  )
}
