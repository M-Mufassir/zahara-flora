import { Sparkles, Flower2, HeartHandshake } from "lucide-react"
import { Seo } from "@/components/shared/Seo"
import { site } from "@/data/site"
import { pick } from "@/lib/gallery"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { CtaBanner } from "@/components/shared/CtaBanner"
import { ParallaxImage } from "@/components/fx/ParallaxImage"
import { Reveal } from "@/components/fx/Reveal"
import { TiltCard } from "@/components/fx/TiltCard"

const [a, b, c] = [pick("nikah_walima", [10])[0], pick("luxury", [7])[0], pick("natural", [0])[0]]

const values = [
  { icon: Sparkles, title: "One considered scheme", text: "Stage, aisle, table and entrance are designed together — a palette that suits the moment, never generic decor." },
  { icon: Flower2, title: "Nikah & Walima, a particular strength", text: "Modest, elegant styling built around what the ceremony means — soft lantern and candlelight, florals kept restrained." },
  { icon: HeartHandshake, title: "Every tradition welcome", text: "From Poruwa and homecoming to birthdays and engagements — Zahara Flora styles it all, with the same care." },
]

export default function AboutPage() {
  const stats = [
    site.stats.yearsExperience && { v: `${site.stats.yearsExperience}+`, l: "Years styling occasions" },
    site.stats.eventsStyled && { v: `${site.stats.eventsStyled}+`, l: "Events styled" },
  ].filter(Boolean) as { v: string; l: string }[]

  return (
    <div className="mesh-bg pt-28 lg:pt-36">
      <Seo path="/about" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" eyebrow="Our story" title="Event styling, *rooted* in Panadura" description="Zahara Flora is an event styling and decoration business based in Sarikkamulla, Panadura — styling weddings, birthdays, and every special occasion in between, from small home setups to full hall or hotel decoration." />
        <div className="mt-12 grid grid-cols-6 gap-3 sm:gap-5">
          <ParallaxImage src={a} className="col-span-6 aspect-[16/9] rounded-[28px] sm:col-span-4 sm:aspect-[4/3] lg:rounded-[40px]" />
          <div className="col-span-6 grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-1 sm:gap-5">
            <ParallaxImage src={b} className="aspect-square rounded-[24px] sm:aspect-auto sm:flex-1 lg:rounded-[32px]" />
            <ParallaxImage src={c} className="aspect-square rounded-[24px] sm:aspect-auto sm:flex-1 lg:rounded-[32px]" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1}>
            <TiltCard className="h-full rounded-[28px]">
              <div className="h-full rounded-[28px] border border-blush-100 bg-white/80 p-7 backdrop-blur">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-100 to-sage-100 text-blush-600"><v.icon className="size-6" /></span>
                <h3 className="mt-5 text-2xl">{v.title}</h3>
                <p className="mt-3 text-sage-800/70">{v.text}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="mesh-dark grain relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:rounded-[3rem] lg:p-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-serif-i text-2xl text-blush-200">Where we work</p>
              <h2 className="mt-2 text-4xl sm:text-5xl">Based in {site.location.line1}</h2>
              <p className="mt-4 text-white/70">
                We style occasions across {site.location.serviceArea}.{" "}
                {site.location.islandWide ? "We're also available island-wide — get in touch to discuss your venue." : "Ask us about availability outside this area — island-wide travel may be possible."}
              </p>
            </div>
            {stats.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.l} className="glass-dark rounded-3xl p-6 text-center">
                    <p className="text-gradient font-display text-5xl font-bold">{s.v}</p>
                    <p className="mt-1 text-sm text-white/65">{s.l}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <CtaBanner />
    </div>
  )
}
