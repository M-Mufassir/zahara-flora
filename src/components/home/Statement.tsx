import { ScrollRevealText } from "@/components/fx/ScrollRevealText"

export function Statement() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-40">
      <p className="mb-6 font-serif-i text-2xl text-blush-600 sm:text-3xl">Our promise</p>
      <ScrollRevealText
        className="font-display text-[1.9rem] leading-[1.12] tracking-tight text-sage-950 sm:text-5xl lg:text-6xl"
        text="We believe styling should feel like it belongs to your occasion — soft lantern light for the Nikah, araliya along the Poruwa path, balloons for the birthday star. Every stage, aisle and table, designed as one considered scheme."
      />
    </section>
  )
}
