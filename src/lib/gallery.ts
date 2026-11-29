import { styleCategories } from "@/data/categories"
import { getVideos } from "@/lib/media"
import type { StyleCategorySlug } from "@/lib/media"

export interface GalleryEntry {
  id: string
  type: "image" | "video"
  src: string
  category: StyleCategorySlug
  categoryName: string
}

const nikah = styleCategories.find((c) => c.slug === "nikah_walima")!

export const galleryImages: GalleryEntry[] = styleCategories.flatMap((cat) =>
  cat.images.map((src, i) => ({
    id: `${cat.slug}-${i}`,
    type: "image" as const,
    src,
    category: cat.slug,
    categoryName: cat.name,
  })),
)

export const galleryVideos: GalleryEntry[] = getVideos().map((src, i) => ({
  id: `video-${i}`,
  type: "video" as const,
  src,
  category: "nikah_walima" as StyleCategorySlug,
  categoryName: nikah.name,
}))

export const galleryEntries: GalleryEntry[] = [...galleryImages, ...galleryVideos]

/** Hand-picked best shots (by manual review of the photos) used for hero art & showcases. */
export function pick(category: StyleCategorySlug, indices: number[]) {
  const list = styleCategories.find((c) => c.slug === category)?.images ?? []
  return indices.map((i) => list[i]).filter(Boolean)
}
