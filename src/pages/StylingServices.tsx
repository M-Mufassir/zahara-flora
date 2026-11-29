import { Link } from "react-router-dom"
import { Seo } from "@/components/shared/Seo"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade, Pagination } from "swiper/modules"
import { ArrowUpRight, Flower2 } from "lucide-react"
import "swiper/css/effect-fade"
import { styleCategories } from "@/data/categories"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { Reveal } from "@/components/fx/Reveal"
import { cn } from "@/lib/utils"

export default function StylingServicesPage() {
  return (
    <div className="mesh-bg pt-28 lg:pt-36">
      <Seo path="/styling-services" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" eyebrow="Styling & services" title="Six ways we style your *occasion*" description="Nikah & Walima leads — our featured specialty — followed by every other tradition and style we work in." />
      </section>

      <div className="mt-12 space-y-16 pb-12 lg:space-y-28">
        {styleCategories.map((c, i) => (
          <section key={c.slug} id={c.slug} className="mx-auto max-w-7xl scroll-mt-28 px-5 sm:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Reveal className={cn("min-w-0", i % 2 === 1 && "lg:order-2")}>
                {c.images.length > 0 ? (
                  <Swiper modules={[EffectFade, Autoplay, Pagination]} effect="fade" loop={c.images.length > 2} autoplay={{ delay: 3200 + i * 300, disableOnInteraction: false }} pagination={{ clickable: true }} grabCursor className="aspect-[4/4.4] w-full overflow-hidden rounded-[30px] shadow-[0_30px_70px_-30px_rgba(165,44,90,.5)] sm:aspect-[4/3.4] lg:rounded-[40px]">
                    {c.images.slice(0, 6).map((src) => (
                      <SwiperSlide key={src}><img src={src} alt={c.name} loading="lazy" className="size-full object-cover" /></SwiperSlide>
                    ))}
                  </Swiper>
                ) : (
                  <div className="mesh-dark flex aspect-[4/3.4] flex-col items-center justify-center gap-3 rounded-[30px] text-center text-white/80 lg:rounded-[40px]">
                    <Flower2 className="size-12 text-blush-300" />
                    <p className="font-serif-i text-2xl">Photos coming soon</p>
                  </div>
                )}
              </Reveal>
              <div className="min-w-0">
                <Reveal><p className="font-serif-i text-2xl text-blush-600">0{i + 1} · {c.eyebrow}</p></Reveal>
                <Reveal delay={0.05}><h2 className="mt-2 text-4xl sm:text-5xl">{c.name}</h2></Reveal>
                <Reveal delay={0.1}><p className="mt-5 text-base leading-relaxed text-sage-800/75 sm:text-lg">{c.description}</p></Reveal>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {c.elements.map((el) => (
                    <li key={el} className="rounded-full border border-sage-200 bg-white/80 px-4 py-2 text-sm text-sage-800">{el}</li>
                  ))}
                </ul>
                <Link to={`/packages?category=${c.slug}`} className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-sage-900 px-6 font-semibold text-white transition-colors hover:bg-blush-600">
                  See {c.name.split(" ")[0]} packages <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
      <CtaBanner />
    </div>
  )
}
