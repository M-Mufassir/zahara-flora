import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

import { styleCategories } from "@/data/categories"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { CtaBanner } from "@/components/shared/CtaBanner"

export default function StylingServicesPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Styling & Services"
          title="Six ways we style your occasion"
          description="Nikah & Walima leads — our featured specialty — followed by every other tradition and style we work in."
        />
      </section>

      <div className="divide-y divide-border">
        {styleCategories.map((category, index) => (
          <section
            key={category.slug}
            id={category.slug}
            className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8"
          >
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className="font-script text-lg text-primary">{category.eyebrow}</p>
                <h2 className="mt-1 font-heading text-3xl text-foreground">{category.name}</h2>
                <p className="mt-4 text-muted-foreground">{category.description}</p>
                <ul className="mt-5 space-y-2">
                  {category.elements.map((el) => (
                    <li key={el} className="flex items-start gap-2 text-sm text-foreground/80">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {el}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/packages?category=${category.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  See {category.name} packages
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                {category.images.length > 0 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {category.images.slice(0, 6).map((src, i) => (
                      <div
                        key={src}
                        className={`overflow-hidden rounded-xl bg-muted ${
                          i === 0 ? "col-span-2 row-span-2" : ""
                        }`}
                      >
                        <img
                          src={src}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 px-8 text-center text-sm text-muted-foreground">
                    Photography for {category.name} is coming soon — we'll add real setups
                    here once they're shared with us.
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBanner />
    </div>
  )
}
