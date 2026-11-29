import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Keyboard, Navigation, Pagination, Zoom } from "swiper/modules"
import type { Swiper as SwiperType } from "swiper"
import { ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react"
import type { GalleryEntry } from "@/lib/gallery"
import { buildWhatsAppLink } from "@/lib/whatsapp"
import { lockScroll, unlockScroll } from "@/lib/lenis"

interface Props {
  items: GalleryEntry[]
  index: number | null
  onClose: () => void
}

export function Lightbox({ items, index, onClose }: Props) {
  const swiper = useRef<SwiperType | null>(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return
    lockScroll()
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => {
      unlockScroll()
      document.documentElement.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="lb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-sage-950/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          data-lenis-prevent
        >
          <button type="button" onClick={onClose} aria-label="Close" className="pt-safe absolute top-4 right-4 z-20 flex size-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur active:scale-95">
            <X className="size-5" />
          </button>
          <Swiper
            modules={[Keyboard, Navigation, Pagination, Zoom]}
            initialSlide={index ?? 0}
            keyboard
            zoom
            spaceBetween={24}
            navigation={{ prevEl: ".lb-prev", nextEl: ".lb-next" }}
            onSwiper={(s) => (swiper.current = s)}
            className="lightbox-swiper size-full"
          >
            {items.map((it) => (
              <SwiperSlide key={it.id}>
                <div className="flex size-full flex-col items-center justify-center px-3 pt-20 pb-36 sm:px-16" onClick={(e) => e.target === e.currentTarget && onClose()}>
                  {it.type === "image" ? (
                    <div className="swiper-zoom-container">
                      <img src={it.src} alt={`${it.categoryName.replace(" Styling", "")} decoration setup by Zahara Flora, Panadura`} className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl" />
                    </div>
                  ) : (
                    <video src={it.src} controls autoPlay muted loop playsInline className="max-h-full max-w-full rounded-2xl shadow-2xl" />
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className="lb-prev absolute top-1/2 left-4 z-20 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 sm:flex" aria-label="Previous">
            <ChevronLeft />
          </button>
          <button className="lb-next absolute top-1/2 right-4 z-20 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 sm:flex" aria-label="Next">
            <ChevronRight />
          </button>
          <div className="pb-safe absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 bg-gradient-to-t from-sage-950 to-transparent px-4 pt-10 pb-5">
            <CaptionBar items={items} swiper={swiper} start={index ?? 0} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


function CaptionBar({ items, swiper, start }: { items: GalleryEntry[]; swiper: React.RefObject<SwiperType | null>; start: number }) {
  const [i, setI] = useState(start)
  useEffect(() => {
    const s = swiper.current
    if (!s) return
    const on = () => setI(s.activeIndex)
    s.on("slideChange", on)
    return () => s.off("slideChange", on)
  }, [swiper])
  const it = items[i] ?? items[0]
  return (
    <>
      <p className="text-sm font-medium text-white/80">
        {it.categoryName} <span className="text-white/40">· {i + 1} / {items.length}</span>
      </p>
      <a href={buildWhatsAppLink(`Hi Zahara Flora! I love this ${it.categoryName} setup from your gallery — could you style something similar for my occasion?`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blush-500 px-6 text-sm font-semibold text-white hover:bg-blush-400">
        <MessageCircle className="size-4" /> I want this style
      </a>
    </>
  )
}
