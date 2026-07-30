import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

import { getCategoryImages } from "@/lib/media"

export function AboutTeaser() {
  const images = getCategoryImages("nikah_walima")

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-script text-lg text-primary sm:text-xl">Who we are</p>
          <h2 className="mt-2 text-balance font-heading text-3xl font-medium text-foreground sm:text-4xl">
            Styling rooted in Panadura, built for every tradition
          </h2>
          <p className="mt-5 text-muted-foreground">
            Zahara Flora styles weddings, birthdays, and every special occasion in between —
            from an intimate home setup to a full hall or hotel decoration. We're known
            especially for our Nikah and Walima styling — modest, elegant work shaped around
            what those ceremonies mean — but that's one strength within a business that styles
            celebrations for every community and tradition. From Nikah and Walima celebrations
            to Poruwa ceremonies, birthdays, and every special occasion in between — Zahara
            Flora styles it all.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
          >
            More about our story
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {images.slice(0, 3).map((src, i) => (
            <div
              key={src}
              className={`overflow-hidden rounded-xl bg-muted ${i === 1 ? "mt-8" : ""}`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="aspect-[3/4] size-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
