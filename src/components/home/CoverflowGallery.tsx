import { Link } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectCoverflow, Keyboard, Pagination } from "swiper/modules"
import { ArrowRight } from "lucide-react"
import { pick } from "@/lib/gallery"
import { SectionHeading } from "@/components/shared/SectionHeading"

const slides = [
  ...pick("nikah_walima", [10, 0, 14, 17, 11, 4]),
  ...pick("luxury", [7, 2, 3, 5]),
  ...pick("modern", [0, 1]),
  ...pick("natural", [5]),
]

/** 3D coverflow carousel — swipe, drag, or let it autoplay. */
export function CoverflowGallery() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-transparent via-blush-50 to-sage-50 py-16 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Swipe through" title="Real setups, real *celebrations*" align="center" description="Every photo is from a Zahara Flora event. Swipe or drag to browse." />
      </div>
      <div className="mt-10 lg:mt-14">
        <Swiper
          modules={[EffectCoverflow, Autoplay, Pagination, Keyboard]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          loop
          keyboard
          speed={700}
          autoplay={{ delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }}
          coverflowEffect={{ rotate: 34, stretch: 0, depth: 180, modifier: 1, slideShadows: false }}
          pagination={{ clickable: true }}
          className="!pb-14"
        >
          {slides.map((src, i) => (
            <SwiperSlide key={src + i} className="!w-[72vw] sm:!w-[46vw] lg:!w-[30vw] xl:!w-[26vw]">
              <div className="aspect-[4/5] overflow-hidden rounded-[28px] border-[6px] border-white bg-white shadow-[0_30px_70px_-30px_rgba(165,44,90,.6)] lg:rounded-[36px]">
                <img src={src} alt={`Wedding and event stage decoration by Zahara Flora, Panadura — setup ${i + 1}`} loading={i < 4 ? "eager" : "lazy"} decoding="async" draggable={false} className="size-full rounded-[22px] object-cover lg:rounded-[30px]" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="mt-2 flex justify-center">
        <Link to="/gallery" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-sage-900 px-7 font-semibold text-white transition-colors hover:bg-sage-700">
          Open the full gallery <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
