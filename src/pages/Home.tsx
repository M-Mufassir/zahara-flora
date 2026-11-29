import { Hero } from "@/components/home/Hero"
import { ServicesMarquee } from "@/components/home/ServicesMarquee"
import { Statement } from "@/components/home/Statement"
import { StylesShowcase } from "@/components/home/StylesShowcase"
import { CoverflowGallery } from "@/components/home/CoverflowGallery"
import { StatsBand } from "@/components/home/StatsBand"
import { Reels } from "@/components/home/Reels"
import { Process } from "@/components/home/Process"
import { FeaturedPackages } from "@/components/home/FeaturedPackages"
import { Faq } from "@/components/home/Faq"
import { Seo } from "@/components/shared/Seo"
import { CtaBanner } from "@/components/shared/CtaBanner"

export default function HomePage() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <ServicesMarquee />
      <Statement />
      <StylesShowcase />
      <CoverflowGallery />
      <StatsBand />
      <Reels />
      <Process />
      <FeaturedPackages />
      <Faq />
      <CtaBanner />
    </>
  )
}
