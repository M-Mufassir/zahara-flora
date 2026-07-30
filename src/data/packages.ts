import { getCategoryImages, type StyleCategorySlug } from "@/lib/media"

export type Occasion = "wedding" | "birthday" | "special"

export interface GalleryItem {
  type: "image" | "video"
  src: string
  poster?: string
}

export interface Package {
  id: string
  name: string
  occasion: Occasion
  styleCategory: StyleCategorySlug
  description: string
  inclusions: string[]
  /** LKR, "starting from" — omitted until real pricing is confirmed. */
  priceFrom?: number
  gallery: GalleryItem[]
}

function galleryFrom(category: StyleCategorySlug, count = 3): GalleryItem[] {
  return getCategoryImages(category)
    .slice(0, count)
    .map((src) => ({ type: "image" as const, src }))
}

/**
 * PLACEHOLDER PACKAGES — names, inclusions and pricing here are illustrative
 * only, written to demonstrate the filtering/detail UI. Replace with real
 * package names, inclusions and pricing before launch.
 */
export const packages: Package[] = [
  {
    id: "nikah-stage-essential",
    name: "Nikah Stage — Essential",
    occasion: "wedding",
    styleCategory: "nikah_walima",
    description:
      "A modest, elegant Nikah stage for the ceremony itself — soft floral work and warm lighting, sized for an intimate gathering.",
    inclusions: [
      "Nikah stage backdrop & seating styling",
      "Fresh or premium faux floral arch",
      "Candlelight / lantern accents",
      "Entrance welcome signage styling",
    ],
    gallery: galleryFrom("nikah_walima", 3),
  },
  {
    id: "walima-reception-signature",
    name: "Walima Reception — Signature",
    occasion: "wedding",
    styleCategory: "nikah_walima",
    description:
      "Full reception styling for the Walima — stage, aisle, and table centrepieces designed as one considered scheme, not separate pieces.",
    inclusions: [
      "Full stage backdrop & floral arch",
      "Aisle / entrance arch styling",
      "Table centrepieces (per table)",
      "Lantern & candlelight lighting scheme",
      "Subtle geometric accent detailing",
    ],
    gallery: galleryFrom("nikah_walima", 4),
  },
  {
    id: "nikah-walima-combined-premium",
    name: "Nikah & Walima Combined — Premium",
    occasion: "wedding",
    styleCategory: "nikah_walima",
    description:
      "Styling for both the Nikah and the Walima across one or two venues, kept visually consistent from the stage to the last table.",
    inclusions: [
      "Nikah stage & Walima stage styling",
      "Full floral arch + hanging installations",
      "Complete table centrepiece scheme",
      "Entrance, aisle & signage styling",
      "On-site setup & breakdown team",
    ],
    gallery: galleryFrom("nikah_walima", 4),
  },
  {
    id: "poruwa-homecoming-classic",
    name: "Poruwa & Homecoming — Classic",
    occasion: "wedding",
    styleCategory: "traditional_sinhala",
    description:
      "Poruwa styling and homecoming (Ghara Gaman) setup with the oil lamp, settee back, and pathway decor styled true to tradition.",
    inclusions: [
      "Poruwa decoration",
      "Oil lamp (pahana) styling",
      "Settee back & head table",
      "Araliya & coconut-leaf pathway decor",
    ],
    gallery: galleryFrom("traditional_sinhala", 3),
  },
  {
    id: "homecoming-standard",
    name: "Homecoming Styling — Standard",
    occasion: "special",
    styleCategory: "traditional_sinhala",
    description:
      "A warm, traditional homecoming setup for the couple's arrival — entrance, pathway, and welcome styling.",
    inclusions: [
      "Entrance & pathway decor",
      "Araliya & coconut-leaf detailing",
      "Welcome signage styling",
      "Car decoration",
    ],
    gallery: galleryFrom("traditional_sinhala", 2),
  },
  {
    id: "garden-arch-foliage",
    name: "Garden Arch — Foliage Forward",
    occasion: "wedding",
    styleCategory: "natural",
    description:
      "An organic, greenery-led arch and backdrop for couples who want the styling to feel grown rather than built.",
    inclusions: [
      "Foliage-forward floral arch",
      "Natural-texture backdrop styling",
      "Minimal-intervention table accents",
    ],
    gallery: galleryFrom("natural", 3),
  },
  {
    id: "garden-styling-engagement",
    name: "Garden Styling — Engagement",
    occasion: "special",
    styleCategory: "natural",
    description:
      "Soft, foliage-forward styling scaled for an engagement — arch, seating, and a few key accent pieces.",
    inclusions: [
      "Garden-style arch or backdrop",
      "Seating area styling",
      "Fresh floral accents",
    ],
    gallery: galleryFrom("natural", 2),
  },
  {
    id: "modern-stage-clean-line",
    name: "Modern Stage — Clean Line",
    occasion: "wedding",
    styleCategory: "modern",
    description:
      "A precise, geometric stage backdrop with fairy-light drape work — for couples who want styling that feels current.",
    inclusions: [
      "Geometric backdrop structure",
      "Fairy-light drape work",
      "Clean-lined floral accents",
      "Table styling to match",
    ],
    gallery: galleryFrom("modern", 3),
  },
  {
    id: "modern-birthday-backdrop",
    name: "Modern Birthday Backdrop",
    occasion: "birthday",
    styleCategory: "modern",
    description:
      "A clean-lined backdrop and cake table styled for a grown-up birthday celebration, not a kids' theme.",
    inclusions: [
      "Backdrop wall styling",
      "Cake table styling",
      "Balloon or floral accenting (your choice)",
    ],
    gallery: galleryFrom("modern", 2),
  },
  {
    id: "themed-birthday-balloon-backdrop",
    name: "Themed Birthday — Balloon & Backdrop",
    occasion: "birthday",
    styleCategory: "themed",
    description:
      "Balloon arches, a character backdrop wall, and cake table styling built around your child's favourite theme.",
    inclusions: [
      "Balloon arch or column",
      "Character/theme backdrop wall",
      "Cake table styling",
    ],
    gallery: [],
  },
  {
    id: "luxury-grand-stage",
    name: "Luxury Grand Stage",
    occasion: "wedding",
    styleCategory: "luxury",
    description:
      "Gold-accented stage decor and chandelier floral installations, built to fill a full banquet hall.",
    inclusions: [
      "Gold-accented grand stage backdrop",
      "Chandelier floral installation",
      "Premium draping",
      "Aisle & entrance styling",
      "Full table centrepiece scheme",
    ],
    gallery: galleryFrom("luxury", 4),
  },
  {
    id: "luxury-reception-styling",
    name: "Luxury Reception Styling",
    occasion: "special",
    styleCategory: "luxury",
    description:
      "Premium draping and gold-accented centrepieces for a reception that calls for scale and polish.",
    inclusions: [
      "Premium draping",
      "Gold-accented centrepieces",
      "Lounge / seating area styling",
    ],
    gallery: galleryFrom("luxury", 3),
  },
]

export function getPackageById(id: string) {
  return packages.find((p) => p.id === id)
}
