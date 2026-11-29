import { Marquee } from "@/components/fx/Marquee"

const top = ["Nikah & Walima", "Poruwa", "Weddings", "Birthdays", "Engagements", "Homecoming", "Baby Showers", "Anniversaries"]

export function ServicesMarquee() {
  return (
    <section className="relative z-10 overflow-hidden bg-sage-900 py-6 text-white sm:py-8">
      <Marquee duration={48}>
        {top.map((t) => (
          <span key={t} className="flex items-center gap-6 pr-6 font-display text-4xl font-semibold tracking-tight sm:text-6xl sm:pr-10">
            <span className="text-outline text-white/80">{t}</span>
            <span className="font-serif-i text-blush-400">✿</span>
          </span>
        ))}
      </Marquee>
      <Marquee duration={55} reverse className="mt-2">
        {[...top].reverse().map((t) => (
          <span key={t} className="flex items-center gap-6 pr-6 font-serif-i text-3xl text-blush-200 sm:text-5xl sm:pr-10">
            {t}
            <span className="text-sage-300">❦</span>
          </span>
        ))}
      </Marquee>
    </section>
  )
}
