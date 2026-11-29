import { useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectCreative, FreeMode, Keyboard, Navigation, Pagination, Thumbs } from "swiper/modules"
import type { Swiper as SwiperType } from "swiper"
import { ArrowLeft, Check, MessageCircle } from "lucide-react"
import { getPackageById } from "@/data/packages"
import { getCategoryBySlug } from "@/data/categories"
import { buildWhatsAppLink, packageEnquiryMessage } from "@/lib/whatsapp"
import { SeoCustom } from "@/components/shared/Seo"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { SplitText } from "@/components/fx/SplitText"
import { Reveal } from "@/components/fx/Reveal"
import { WhatsAppButton } from "@/components/shared/Buttons"

export default function PackageDetailPage() {
  const { id } = useParams<{ id: string }>()
  const pkg = id ? getPackageById(id) : undefined
  const [thumbs, setThumbs] = useState<SwiperType | null>(null)
  if (!pkg) return <Navigate to="/packages" replace />
  const cat = getCategoryBySlug(pkg.styleCategory)

  return (
    <div className="mesh-bg pt-28 lg:pt-36">
      <SeoCustom title={`${pkg.name} — Decoration Package | Zahara Flora Panadura`} description={`${pkg.description.slice(0, 120).trim()}… Enquire with Zahara Flora on WhatsApp.`} path={`/packages/${pkg.id}`} />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link to="/packages" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sage-700 hover:text-blush-600">
          <ArrowLeft className="size-4" /> All packages
        </Link>
        <div className="mt-4 grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            {pkg.gallery.length > 0 ? (
              <>
                <Swiper
                  modules={[EffectCreative, Pagination, Navigation, Keyboard, Thumbs]}
                  effect="creative"
                  creativeEffect={{ prev: { shadow: false, translate: ["-20%", 0, -1] }, next: { translate: ["100%", 0, 0] } }}
                  grabCursor
                  keyboard
                  pagination={{ clickable: true }}
                  thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
                  className="aspect-[4/3.4] w-full overflow-hidden rounded-[28px] shadow-[0_30px_70px_-30px_rgba(165,44,90,.5)] sm:rounded-[36px]"
                >
                  {pkg.gallery.map((g) => (
                    <SwiperSlide key={g.src}>
                      {g.type === "image" ? <img src={g.src} alt={pkg.name} className="size-full object-cover" /> : <video src={g.src} controls muted loop playsInline className="size-full object-cover" />}
                    </SwiperSlide>
                  ))}
                </Swiper>
                {pkg.gallery.length > 1 && (
                  <Swiper modules={[FreeMode, Thumbs]} onSwiper={setThumbs} spaceBetween={10} slidesPerView={4} freeMode watchSlidesProgress className="mt-3 w-full">
                    {pkg.gallery.map((g) => (
                      <SwiperSlide key={g.src} className="cursor-pointer overflow-hidden rounded-2xl opacity-55 transition-opacity [&.swiper-slide-thumb-active]:opacity-100">
                        {g.type === "image" && <img src={g.src} alt="" className="aspect-[4/3] size-full object-cover" />}
                      </SwiperSlide>
                    ))}
                  </Swiper>
                )}
              </>
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center rounded-[28px] border border-dashed border-sage-300 bg-white/60 px-8 text-center text-sage-700">Photography for this package is coming soon.</div>
            )}
          </div>

          <div className="min-w-0 lg:col-span-5 lg:pt-4">
            <div className="flex flex-wrap gap-2">
              {cat && <span className="rounded-full bg-sage-100 px-3 py-1 text-xs font-semibold text-sage-700">{cat.name}</span>}
              <span className="rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold text-blush-700 capitalize">{pkg.occasion}</span>
            </div>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl"><SplitText immediate text={pkg.name} /></h1>
            <Reveal delay={0.2}><p className="mt-5 text-lg leading-relaxed text-sage-800/75">{pkg.description}</p></Reveal>
            <p className="mt-6 font-display text-3xl text-sage-900">{pkg.priceFrom ? `From LKR ${pkg.priceFrom.toLocaleString()}` : "Price on enquiry"}</p>
            <div className="mt-6 hidden lg:block"><WhatsAppButton size="lg" label="Enquire about this package" message={packageEnquiryMessage(pkg.name)} /></div>

            <h2 className="mt-10 text-2xl">What's included</h2>
            <ul className="mt-4 space-y-3">
              {pkg.inclusions.map((item, i) => (
                <Reveal key={item} delay={i * 0.06} y={14}>
                  <li className="flex items-start gap-3 rounded-2xl bg-white/70 p-3.5 text-sage-900">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sage-500 text-white"><Check className="size-3.5" /></span>
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sticky enquiry bar — phones & tablets, sits above the dock */}
      <div className="fixed inset-x-3 bottom-[5.9rem] z-40 mx-auto max-w-md lg:hidden">
        <a href={buildWhatsAppLink(packageEnquiryMessage(pkg.name))} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-blush-400 to-blush-600 font-semibold text-white shadow-[0_14px_40px_-8px_rgba(232,90,140,.85)]">
          <MessageCircle className="size-5" /> Enquire about this package
        </a>
      </div>
      <div className="mt-12"><CtaBanner /></div>
    </div>
  )
}
