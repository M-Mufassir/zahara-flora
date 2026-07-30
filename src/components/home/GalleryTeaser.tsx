import { Link } from "react-router-dom"
import { ArrowUpRight, Play } from "lucide-react"

import { getAllImages, getVideos } from "@/lib/media"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function GalleryTeaser() {
  const images = getAllImages()
  const videos = getVideos()

  const items = [
    ...images.slice(0, 7).map((src) => ({ type: "image" as const, src })),
    ...videos.slice(1, 3).map((src) => ({ type: "video" as const, src })),
  ]

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Portfolio"
          title="A look at recent styling"
          description="Real setups from real celebrations — browse the full portfolio for more."
        />
        <Link
          to="/gallery"
          className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          View full gallery
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <div className="mt-10 columns-2 gap-3 sm:columns-3 lg:columns-4 [&>*]:mb-3">
        {items.map((item, i) => (
          <div
            key={item.src + i}
            className="group relative overflow-hidden rounded-xl bg-muted break-inside-avoid"
          >
            {item.type === "image" ? (
              <img
                src={item.src}
                alt=""
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="relative">
                <video
                  src={item.src}
                  muted
                  loop
                  playsInline
                  className="w-full object-cover"
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/20 opacity-0 transition-opacity group-hover:opacity-100">
                  <Play className="size-8 text-white" fill="currentColor" />
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
