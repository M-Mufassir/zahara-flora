import { motion } from "motion/react"
import { ChevronDown } from "lucide-react"
import { HeroBloom } from "@/components/three/Scene3D"
import { SplitText } from "@/components/fx/SplitText"
import { Typewriter } from "@/components/fx/Typewriter"
import { CallButton, RouteButton, WhatsAppButton } from "@/components/shared/Buttons"
import { pick } from "@/lib/gallery"

const floaters = [
  { src: pick("nikah_walima", [10])[0], cls: "right-[5%] bottom-[12%] w-44 [--r:6deg] xl:w-52", delay: 1.2 },
  { src: pick("luxury", [7])[0], cls: "right-[30%] bottom-[7%] w-36 [--r:-5deg] xl:w-44", delay: 1.5 },
]

export function Hero() {
  return (
    <section className="mesh-bg grain relative min-h-svh overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -left-32 size-[28rem] animate-blob rounded-full bg-blush-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-[30rem] animate-blob rounded-full bg-sage-300/40 blur-3xl [animation-delay:-8s]" />

      <HeroBloom className="inset-x-0 top-[4svh] z-0 h-[40svh] [@media(max-height:700px)]:h-[32svh] md:top-[6svh] md:h-[50svh] lg:inset-y-0 lg:top-0 lg:left-[34%] lg:h-full" />

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col justify-end px-5 pt-[38svh] pb-[6.5rem] [@media(max-height:700px)]:pt-[30svh] sm:px-8 md:pt-[50svh] lg:justify-center lg:pt-24 lg:pb-16">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-sage-800 uppercase sm:px-4 sm:text-xs sm:tracking-[0.14em]"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-blush-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-blush-500" />
            </span>
            Event styling · Panadura<span className="hidden sm:inline">, Sri Lanka</span>
          </motion.span>

          <h1 className="mt-5 text-[clamp(2rem,9.6vw,2.6rem)] leading-[0.95] text-sage-950 sm:text-7xl lg:text-[5.6rem]">
            <SplitText immediate delay={0.25} text="Styling where every *moment* blooms" />
            <span className="sr-only"> — wedding, Nikah &amp; Walima and event decoration in Panadura, Sri Lanka</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-4 font-display text-xl text-sage-800 sm:mt-5 sm:text-3xl"
          >
            For your{" "}
            <Typewriter words={["Nikah & Walima", "wedding", "Poruwa", "birthday", "engagement", "homecoming"]} className="text-shimmer font-serif-i text-[1.15em]" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-4 hidden max-w-lg text-base leading-relaxed sm:block text-sage-800/75 sm:text-lg"
          >
            From Nikah and Walima celebrations to Poruwa ceremonies, birthdays and every special occasion in between — Zahara Flora styles it all.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-6 flex gap-3 sm:mt-7"
          >
            <WhatsAppButton size="lg" label="Get a free quote" className="max-sm:!min-h-13 max-sm:px-5" />
            <RouteButton to="/gallery" size="lg" variant="glass" className="max-sm:!min-h-13 max-sm:px-5">
              Gallery<span className="hidden sm:inline">&nbsp;&amp; reels</span>
            </RouteButton>
            <CallButton className="hidden md:inline-flex lg:hidden" size="lg" />
          </motion.div>
        </div>
      </div>

      {/* Floating photo cards — large screens */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        {floaters.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: f.delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className={`absolute ${f.cls}`}>
            <div className="animate-float rounded-3xl border-[5px] border-white shadow-[0_30px_60px_-20px_rgba(165,44,90,.55)]" style={{ animationDelay: `${i * -2}s` }}>
              <img src={f.src} alt="" className="aspect-[4/5] w-full rounded-[18px] object-cover" />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold tracking-widest text-sage-700/70 uppercase lg:flex">
        Scroll
        <ChevronDown className="size-4 animate-bounce" />
      </motion.div>
    </section>
  )
}
