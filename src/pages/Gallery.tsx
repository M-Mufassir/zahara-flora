import { useMemo, useState } from "react"
import { Play } from "lucide-react"

import { styleCategories } from "@/data/categories"
import { getVideos } from "@/lib/media"
import type { StyleCategorySlug } from "@/lib/media"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { ScrollRevealGrid } from "@/components/shared/ScrollRevealGrid"
import { LazyVideo } from "@/components/shared/LazyVideo"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type MediaKind = "all" | "photo" | "video"

interface GalleryEntry {
  type: "image" | "video"
  src: string
  category: StyleCategorySlug
  categoryName: string
}

function useGalleryEntries(): GalleryEntry[] {
  return useMemo(() => {
    const images: GalleryEntry[] = styleCategories.flatMap((cat) =>
      cat.images.map((src) => ({
        type: "image" as const,
        src,
        category: cat.slug,
        categoryName: cat.name,
      })),
    )
    const nikah = styleCategories.find((c) => c.slug === "nikah_walima")
    const videos: GalleryEntry[] = getVideos().map((src) => ({
      type: "video" as const,
      src,
      category: "nikah_walima" as StyleCategorySlug,
      categoryName: nikah?.name ?? "Wedding",
    }))
    return [...videos, ...images]
  }, [])
}

export default function GalleryPage() {
  const entries = useGalleryEntries()
  const [category, setCategory] = useState<StyleCategorySlug | "all">("all")
  const [kind, setKind] = useState<MediaKind>("all")
  const [lightbox, setLightbox] = useState<GalleryEntry | null>(null)

  const filtered = entries.filter((entry) => {
    if (category !== "all" && entry.category !== category) return false
    if (kind !== "all" && entry.type !== (kind === "photo" ? "image" : "video")) return false
    return true
  })

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Full gallery"
          description="Real photos and video from real setups, filterable by styling category."
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {(["all", "photo", "video"] as MediaKind[]).map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium capitalize transition-colors",
                kind === k
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground/70 hover:border-primary/50",
              )}
            >
              {k === "all" ? "All Media" : `${k}s`}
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
              disabled={cat.images.length === 0}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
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
            No media in this filter yet.
          </div>
        ) : (
          <ScrollRevealGrid
            key={`${category}-${kind}`}
            className="columns-2 gap-3 *:mb-3 sm:columns-3 lg:columns-4"
          >
            {filtered.map((entry, i) => (
              <button
                key={entry.src + i}
                onClick={() => setLightbox(entry)}
                className="group relative block w-full overflow-hidden rounded-xl bg-muted break-inside-avoid text-left"
              >
                {entry.type === "image" ? (
                  <img
                    src={entry.src}
                    alt=""
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="relative aspect-9/16">
                    <LazyVideo src={entry.src} className="size-full" />
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/25">
                      <Play className="size-8 text-white" fill="currentColor" />
                    </span>
                  </div>
                )}
              </button>
            ))}
          </ScrollRevealGrid>
        )}
      </section>

      <Dialog open={!!lightbox} onOpenChange={(open) => !open && setLightbox(null)}>
        <DialogContent className="max-w-3xl bg-transparent p-0 ring-0 sm:max-w-3xl">
          <DialogTitle className="sr-only">
            {lightbox?.categoryName ?? "Gallery preview"}
          </DialogTitle>
          {lightbox && (
            <div className="overflow-hidden rounded-xl bg-ink">
              {lightbox.type === "image" ? (
                <img src={lightbox.src} alt="" className="max-h-[80svh] w-full object-contain" />
              ) : (
                <video
                  src={lightbox.src}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="max-h-[80svh] w-full object-contain"
                />
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
