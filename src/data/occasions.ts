import { getCategoryImages, getVideos } from "@/lib/media"
import type { Occasion } from "@/data/packages"

export type OccasionSlug = "weddings" | "birthdays" | "other"

export interface OccasionTab {
  slug: OccasionSlug
  label: string
  packageOccasion: Occasion
  headline: string
  subcopy: string
  /** undefined when no real video/photo was supplied — falls back to a tinted gradient. */
  video?: string
  poster?: string
  accent: string
  accentSoft: string
}

const weddingVideos = getVideos()
const nikahImages = getCategoryImages("nikah_walima")

export const occasionTabs: OccasionTab[] = [
  {
    slug: "weddings",
    label: "Weddings & Nikah",
    packageOccasion: "wedding",
    headline: "From Nikah and Walima to every wedding tradition",
    subcopy:
      "Modest, elegant Nikah and Walima styling — one of our deepest specialties — alongside Poruwa, homecoming, and every wedding tradition we're trusted with.",
    video: weddingVideos[0],
    poster: nikahImages[0],
    accent: "#D46A8C",
    accentSoft: "rgba(212, 106, 140, 0.35)",
  },
  {
    slug: "birthdays",
    label: "Birthdays",
    packageOccasion: "birthday",
    headline: "Birthdays styled around what they love",
    subcopy:
      "Balloon arches, character backdrops, and cake tables built around this year's favourite theme.",
    // PLACEHOLDER — no birthday photography/video supplied yet.
    video: undefined,
    poster: undefined,
    accent: "#C9A15A",
    accentSoft: "rgba(201, 161, 90, 0.35)",
  },
  {
    slug: "other",
    label: "Other Occasions",
    packageOccasion: "special",
    headline: "Engagements, homecomings, and every celebration between",
    subcopy:
      "Baby showers, anniversaries, engagements, homecomings — styled with the same care as our largest weddings.",
    // PLACEHOLDER — no dedicated "other occasions" photography/video supplied yet.
    video: undefined,
    poster: undefined,
    accent: "#3F6B4F",
    accentSoft: "rgba(63, 107, 79, 0.35)",
  },
]
