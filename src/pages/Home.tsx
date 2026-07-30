import { useState } from "react"

import type { OccasionSlug } from "@/data/occasions"
import { Hero } from "@/components/home/Hero"
import { AboutTeaser } from "@/components/home/AboutTeaser"
import { CategoriesPreview } from "@/components/home/CategoriesPreview"
import { FeaturedPackages } from "@/components/home/FeaturedPackages"
import { GalleryTeaser } from "@/components/home/GalleryTeaser"
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel"
import { CtaBanner } from "@/components/shared/CtaBanner"

export default function HomePage() {
  const [occasion, setOccasion] = useState<OccasionSlug>("weddings")

  return (
    <>
      <Hero occasion={occasion} onOccasionChange={setOccasion} />
      <AboutTeaser />
      <CategoriesPreview />
      <FeaturedPackages occasion={occasion} />
      <GalleryTeaser />
      <TestimonialsCarousel />
      <CtaBanner />
    </>
  )
}
