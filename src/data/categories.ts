import { getCategoryImages, type StyleCategorySlug } from "@/lib/media"

export interface StyleCategory {
  slug: StyleCategorySlug
  name: string
  eyebrow: string
  description: string
  elements: string[]
  images: string[]
  /** True when we have no supplied photography for this category yet. */
  isPlaceholder: boolean
}

export const styleCategories: StyleCategory[] = [
  {
    slug: "nikah_walima",
    name: "Nikah & Walima Styling",
    eyebrow: "Featured specialty",
    description:
      "The moment you say 'qabul' deserves a setting as considered as the vows themselves. We style Nikah stages and Walima receptions with soft lantern light, candlelight that carries into every photograph, and floral work kept modest and elegant rather than overdone — with subtle geometric and arabesque accents used tastefully as dividers or backdrop texture.",
    elements: [
      "Nikah stage & backdrop styling",
      "Walima reception decor",
      "Soft lantern & candlelight lighting",
      "Modest, elegant floral work",
      "Islamic geometric / arabesque accents (used as dividers or texture)",
    ],
    images: getCategoryImages("nikah_walima"),
    isPlaceholder: false,
  },
  {
    slug: "traditional_sinhala",
    name: "Traditional Sinhala & Cultural Styling",
    eyebrow: "Rooted in ritual",
    description:
      "For a Poruwa ceremony or a homecoming, the details carry meaning — the pahana lit before the ceremony begins, araliya and coconut leaves lining the path the couple walks. We style the Poruwa, the settee back, the head table, and the entrance and pathway with that same care, down to the car that carries them home.",
    elements: [
      "Poruwa decoration",
      "Homecoming (Ghara Gaman) setup",
      "Oil lamp (pahana) styling",
      "Settee back & head table",
      "Araliya & coconut-leaf entrance/pathway decor",
      "Car decoration",
    ],
    images: getCategoryImages("traditional_sinhala"),
    isPlaceholder: getCategoryImages("traditional_sinhala").length === 0,
  },
  {
    slug: "natural",
    name: "Natural / Garden Styling",
    eyebrow: "Foliage-forward",
    description:
      "For couples who'd rather the greenery do the talking — organic, foliage-forward arches and backdrops built with a light touch, letting fresh texture and natural shape lead instead of dense floral volume.",
    elements: [
      "Foliage-forward arches & backdrops",
      "Organic, minimal-intervention styling",
      "Fresh floral accents over dense arrangement",
    ],
    images: getCategoryImages("natural"),
    isPlaceholder: getCategoryImages("natural").length === 0,
  },
  {
    slug: "modern",
    name: "Modern / Contemporary Styling",
    eyebrow: "Clean & considered",
    description:
      "Clean-lined backdrops, geometric stage structures, and fairy-light drape work for couples who want their styling to feel current — precise rather than ornate, with every line intentional.",
    elements: [
      "Clean-lined backdrops",
      "Geometric stage structures",
      "Fairy-light drape work",
    ],
    images: getCategoryImages("modern"),
    isPlaceholder: getCategoryImages("modern").length === 0,
  },
  {
    slug: "themed",
    name: "Themed / Fantasy Styling",
    eyebrow: "For the birthday crowd",
    description:
      "Balloon arches and columns, favourite characters brought to life on a backdrop wall, and a cake table styled to match — birthday styling built around whatever your child is obsessed with this year.",
    elements: [
      "Balloon arches & columns",
      "Character & cartoon themes",
      "Backdrop walls",
      "Cake table styling",
    ],
    images: getCategoryImages("themed"),
    isPlaceholder: true,
  },
  {
    slug: "luxury",
    name: "Luxury / Royal Styling",
    eyebrow: "Grand & gold-accented",
    description:
      "Gold-accented stage decor built for a grand hall, chandelier floral installations, and premium draping for occasions that call for scale — every detail sized to fill the room.",
    elements: [
      "Gold-accented grand stage decor",
      "Chandelier floral installations",
      "Premium draping",
    ],
    images: getCategoryImages("luxury"),
    isPlaceholder: getCategoryImages("luxury").length === 0,
  },
]

export function getCategoryBySlug(slug: string) {
  return styleCategories.find((c) => c.slug === slug)
}
