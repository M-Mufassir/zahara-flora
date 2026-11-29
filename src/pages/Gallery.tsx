import { lazy, Suspense, useCallback, useMemo, useState } from "react"
import { Seo } from "@/components/shared/Seo"
import { useSearchParams } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { Box, LayoutGrid } from "lucide-react"
import { styleCategories } from "@/data/categories"
import { galleryEntries, galleryImages, type GalleryEntry } from "@/lib/gallery"
import type { StyleCategorySlug } from "@/lib/media"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { GalleryTile } from "@/components/gallery/GalleryTile"
import { Lightbox } from "@/components/gallery/Lightbox"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { cn } from "@/lib/utils"

const GalleryRing = lazy(() => import("@/components/three/GalleryRing"))

type View = "mosaic" | "ring"
type Kind = "all" | "photo" | "video"

const chip = (on: boolean) =>
  cn("min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-all active:scale-95", on ? "border-transparent bg-sage-800 text-white shadow-md" : "border-sage-200 bg-white text-sage-800 hover:border-blush-400")

// Ring uses a curated, evenly mixed set so the cylinder reads well.
const ringItems: GalleryEntry[] = galleryImages.filter((_, i) => i % 3 === 0).slice(0, 18)

export default function GalleryPage() {
  const [params, setParams] = useSearchParams()
  const category = (params.get("category") as StyleCategorySlug | null) ?? "all"
  const [kind, setKind] = useState<Kind>("all")
  const [view, setView] = useState<View>("mosaic")
  const [open, setOpen] = useState<number | null>(null)
  const [ringOpen, setRingOpen] = useState<number | null>(null)
  const close = useCallback(() => {
    setOpen(null)
    setRingOpen(null)
  }, [])

  const filtered = useMemo(
    () =>
      galleryEntries.filter((e) => {
        if (category !== "all" && e.category !== category) return false
        if (kind === "photo" && e.type !== "image") return false
        if (kind === "video" && e.type !== "video") return false
        return true
      }),
    [category, kind],
  )

  const setCategory = (c: string) => {
    const next = new URLSearchParams(params)
    if (c === "all") next.delete("category")
    else next.set("category", c)
    setParams(next, { replace: true })
  }

  return (
    <div className="mesh-bg pt-28 lg:pt-36">
      <Seo path="/gallery" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" eyebrow="Portfolio" title="A gallery in *full bloom*" description="Real photos and reels from real setups. Filter by style, or step into the 3D ring and spin through them." />

        <div className="mt-8 flex items-center justify-between gap-3">
          <div className="glass inline-flex rounded-full p-1">
            {([
              ["mosaic", "Mosaic", LayoutGrid],
              ["ring", "3D Ring", Box],
            ] as const).map(([v, label, Icon]) => (
              <button key={v} onClick={() => setView(v)} className={cn("relative flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold", view === v ? "text-white" : "text-sage-800")}>
                {view === v && <motion.span layoutId="view-pill" className="absolute inset-0 rounded-full bg-gradient-to-br from-blush-400 to-blush-600" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <Icon className="relative size-4" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
          {view === "mosaic" && <p className="hidden text-sm text-sage-800/60 sm:block">{filtered.length} items</p>}
        </div>

        {view === "mosaic" && (
          <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" data-lenis-prevent-wheel>
            <button className={chip(category === "all")} onClick={() => setCategory("all")}>All styles</button>
            {styleCategories.filter((c) => c.images.length > 0).map((c) => (
              <button key={c.slug} className={chip(category === c.slug)} onClick={() => setCategory(c.slug)}>
                {c.name.replace(" Styling", "").replace(" & Cultural", "")}
              </button>
            ))}
            <span className="mx-1 hidden w-px bg-sage-200 sm:block" />
            {(["all", "photo", "video"] as Kind[]).map((k) => (
              <button key={k} className={chip(kind === k)} onClick={() => setKind(k)}>
                {k === "all" ? "Photos + reels" : k === "photo" ? "Photos" : "Reels"}
              </button>
            ))}
          </div>
        )}
      </section>

      {view === "mosaic" ? (
        <section className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-8">
          <motion.div layout className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((it, i) => (
                <GalleryTile key={it.id} item={it} index={i} onOpen={() => setOpen(i)} />
              ))}
            </AnimatePresence>
          </motion.div>
          {filtered.length === 0 && <p className="py-20 text-center text-sage-800/60">Nothing here yet — try another filter.</p>}
        </section>
      ) : (
        <section className="relative mt-6 h-[68svh] min-h-[460px] w-full pb-4">
          <Suspense fallback={<div className="flex h-full items-center justify-center text-sage-700">Loading 3D gallery…</div>}>
            <GalleryRing items={ringItems} onPick={setRingOpen} />
          </Suspense>
          <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs font-semibold tracking-[0.2em] text-sage-700/70 uppercase">Drag to spin · Tap a photo to open</p>
        </section>
      )}

      <Lightbox items={view === "mosaic" ? filtered : ringItems} index={view === "mosaic" ? open : ringOpen} onClose={close} />
      <CtaBanner />
    </div>
  )
}
