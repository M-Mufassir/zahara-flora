// Eagerly glob every category-organized photo/video so data files don't need
// 40+ hand-written import statements. Adding a file to src/assets/images/<category>/
// or src/assets/videos/ makes it available automatically.

const imageModules = import.meta.glob("../assets/images/**/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>

const videoModules = import.meta.glob("../assets/videos/**/*.mp4", {
  eager: true,
  import: "default",
}) as Record<string, string>

function groupByCategory(modules: Record<string, string>) {
  const byCategory: Record<string, string[]> = {}
  for (const [path, url] of Object.entries(modules)) {
    const match = path.match(/\/([^/]+)\/[^/]+$/)
    if (!match) continue
    const category = match[1]
    ;(byCategory[category] ??= []).push(url)
  }
  for (const key of Object.keys(byCategory)) {
    byCategory[key].sort()
  }
  return byCategory
}

const imagesByCategory = groupByCategory(imageModules)

export type StyleCategorySlug =
  | "nikah_walima"
  | "traditional_sinhala"
  | "natural"
  | "modern"
  | "themed"
  | "luxury"

const slugToFolder: Record<StyleCategorySlug, string> = {
  nikah_walima: "nikah-walima",
  traditional_sinhala: "traditional-sinhala",
  natural: "natural-garden",
  modern: "modern",
  themed: "themed-fantasy",
  luxury: "luxury-royal",
}

/** Real photos for a styling category, in a stable order. Empty array means no supplied media yet. */
export function getCategoryImages(category: StyleCategorySlug): string[] {
  return imagesByCategory[slugToFolder[category]] ?? []
}

/** All photos across every category, flattened — for the general Gallery/Home teaser. */
export function getAllImages(): string[] {
  return Object.values(imagesByCategory).flat()
}

export function getVideos(): string[] {
  return Object.values(videoModules).sort()
}
