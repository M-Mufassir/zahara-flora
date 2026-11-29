import { Link } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { FreeMode, Pagination } from "swiper/modules"
import { ArrowRight } from "lucide-react"
import { packages } from "@/data/packages"
import { PackageCard } from "@/components/shared/PackageCard"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function FeaturedPackages() {
  const featured = packages.filter((p) => p.gallery.length > 0).slice(0, 8)
  return (
    <section className="overflow-hidden py-16 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
        <SectionHeading eyebrow="Packages" title="Ready-made, *tailored* to you" description="Start from a package, then we adjust it to your date and venue." />
        <Link to="/packages" className="group inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-sage-900 px-6 font-semibold text-white hover:bg-sage-700">
          All packages <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="mx-auto mt-10 max-w-[90rem] pl-5 sm:pl-8 lg:mt-14">
        <Swiper modules={[FreeMode, Pagination]} freeMode grabCursor slidesPerView={1.15} spaceBetween={16} breakpoints={{ 640: { slidesPerView: 2.1, spaceBetween: 20 }, 1024: { slidesPerView: 3.1, spaceBetween: 24 }, 1536: { slidesPerView: 3.6 } }} pagination={{ clickable: true }} className="!pb-14 !pr-5">
          {featured.map((p) => (
            <SwiperSlide key={p.id} className="!h-auto">
              <PackageCard pkg={p} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
