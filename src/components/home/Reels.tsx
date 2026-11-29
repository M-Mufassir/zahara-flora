import { useState } from "react"
import { galleryVideos } from "@/lib/gallery"
import { LazyVideo } from "@/components/shared/LazyVideo"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { Reveal } from "@/components/fx/Reveal"

function ReelCard({ src, index }: { src: string; index: number }) {
  const [ratio, setRatio] = useState(9 / 16)
  const wide = ratio > 1
  return (
    <Reveal delay={index * 0.08} className={`shrink-0 snap-center ${wide ? "w-[84vw] sm:w-[58vw] lg:w-[34vw]" : "w-[62vw] sm:w-[34vw] lg:w-[19vw]"}`}>
      <div className="rounded-[2.2rem] bg-sage-950 p-2 shadow-[0_30px_60px_-24px_rgba(13,40,29,.7)]">
        <div className="relative overflow-hidden rounded-[1.7rem]" style={{ aspectRatio: ratio }}>
          <LazyVideo src={src} onAspect={setRatio} />
          {!wide && <div className="pointer-events-none absolute top-2 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-sage-950/90" />}
        </div>
      </div>
    </Reveal>
  )
}

export function Reels() {
  return (
    <section className="overflow-hidden py-16 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="In motion" title="Watch it come *alive*" description="Lights, florals and drapes — as guests actually see them on the night." />
      </div>
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-5 pb-6 sm:gap-6 sm:px-8 lg:mt-14 lg:justify-center" data-lenis-prevent-wheel>
        {galleryVideos.map((v, i) => (
          <ReelCard key={v.id} src={v.src} index={i} />
        ))}
      </div>
    </section>
  )
}
