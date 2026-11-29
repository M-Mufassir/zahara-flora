import { Typewriter } from "@/components/fx/Typewriter"
import { Reveal } from "@/components/fx/Reveal"
import { CallButton, WhatsAppButton } from "./Buttons"

export function CtaBanner() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mesh-dark grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] px-6 py-16 text-center sm:px-12 lg:rounded-[3rem] lg:py-28">
        <div className="pointer-events-none absolute -top-24 -left-24 size-72 animate-blob rounded-full bg-blush-500/35 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 size-80 animate-blob rounded-full bg-sage-400/30 blur-3xl [animation-delay:-6s]" />
        <Reveal>
          <p className="font-serif-i text-2xl text-blush-200 sm:text-3xl">Your story, beautifully set</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mx-auto mt-4 max-w-4xl text-4xl text-white sm:text-6xl lg:text-7xl">
            Let's style your <br className="sm:hidden" />
            <Typewriter words={["Nikah", "Walima", "Wedding", "Birthday", "Homecoming", "Big day"]} className="text-shimmer font-serif-i" />
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-white/70">
            Message us your date and venue — we'll reply on WhatsApp with ideas, availability and a quote. No email, no waiting in an inbox.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton size="lg" label="WhatsApp us now" />
            <CallButton size="lg" variant="light" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
