import { useRef } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import { MessageCircle, Palette, Flower2, PartyPopper } from "lucide-react"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { Reveal } from "@/components/fx/Reveal"

const steps = [
  { icon: MessageCircle, title: "Say hello", text: "Message us on WhatsApp with your date, venue and the feeling you're after." },
  { icon: Palette, title: "Pick your look", text: "Browse our styles and packages, then we shape a scheme in your colours." },
  { icon: Flower2, title: "We craft it", text: "Florals, drapes, lighting and signage are prepared and tailored to your hall." },
  { icon: PartyPopper, title: "Celebrate", text: "We set up before your guests arrive, so all you do is enjoy the day." },
]

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] })
  const h = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return (
    <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-28">
      <SectionHeading eyebrow="How it works" title="From first message to *final flower*" align="center" />
      <div ref={ref} className="relative mx-auto mt-14 max-w-3xl">
        <div className="absolute top-0 bottom-0 left-6 w-px bg-sage-200 md:left-1/2" />
        <motion.div style={{ scaleY: h }} className="absolute top-0 bottom-0 left-6 w-[3px] -translate-x-[1px] origin-top rounded-full bg-gradient-to-b from-blush-400 to-sage-500 md:left-1/2" />
        <ol className="space-y-12">
          {steps.map((s, i) => (
            <li key={s.title} className={`relative pl-16 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}>
              <span className={`absolute top-0 left-0 flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-lg ${i % 2 ? "md:-left-6" : "md:left-auto md:-right-6"}`}>
                <s.icon className="size-5" />
              </span>
              <Reveal>
                <p className="font-serif-i text-lg text-blush-600">Step 0{i + 1}</p>
                <h3 className="text-3xl text-sage-950">{s.title}</h3>
                <p className="mt-2 text-sage-800/70">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
