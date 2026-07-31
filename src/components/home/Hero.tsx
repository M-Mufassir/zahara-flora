import { AnimatePresence, motion } from "motion/react"
import { ParticlesProvider } from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"
import { MessageCircle, Phone } from "lucide-react"

import { occasionTabs, type OccasionSlug } from "@/data/occasions"
import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"
import { useReducedMotion } from "@/lib/use-reduced-motion"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HeroParticles } from "@/components/home/HeroParticles"

interface HeroProps {
  occasion: OccasionSlug
  onOccasionChange: (occasion: OccasionSlug) => void
}

export function Hero({ occasion, onOccasionChange }: HeroProps) {
  const reducedMotion = useReducedMotion()
  const active = occasionTabs.find((tab) => tab.slug === occasion) ?? occasionTabs[0]

  return (
    <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-ink text-white">
      <AnimatePresence mode="sync">
        <motion.div
          key={active.slug}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {active.video ? (
            <video
              className="size-full object-cover"
              autoPlay={!reducedMotion}
              muted
              loop
              playsInline
              preload="auto"
              poster={active.poster}
            >
              <source src={active.video} type="video/mp4" />
            </video>
          ) : active.poster ? (
            <img
              src={active.poster}
              alt=""
              className="size-full object-cover"
            />
          ) : (
            <div
              className="size-full"
              style={{
                background: `linear-gradient(155deg, ${active.accent} 0%, #2B2620 65%)`,
              }}
            />
          )}
          <div
            className="absolute inset-0 transition-colors duration-700"
            style={{
              background: `linear-gradient(0deg, rgba(20,17,13,0.88) 0%, rgba(20,17,13,0.55) 45%, rgba(20,17,13,0.35) 100%), radial-gradient(ellipse at top right, ${active.accentSoft}, transparent 60%)`,
            }}
          />
        </motion.div>
      </AnimatePresence>

      <ParticlesProvider init={async (engine) => { await loadSlim(engine) }}>
        <HeroParticles occasion={active.slug} />
      </ParticlesProvider>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pt-32 pb-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-script text-lg text-white/85 sm:text-xl">
            Zahara Flora · Event Styling · Panadura
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="mt-3 text-balance font-heading text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
                {active.headline}
              </h1>
              <p className="mt-5 max-w-lg text-balance text-base text-white/80 sm:text-lg">
                {active.subcopy}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppLink(generalEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-blush inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="size-4" />
              Enquire on WhatsApp
            </a>
            <a
              href={buildTelLink()}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              <Phone className="size-4" />
              Call Us
            </a>
          </div>
        </div>

        <Tabs
          value={occasion}
          onValueChange={(value) => onOccasionChange(value as OccasionSlug)}
        >
          <TabsList
            variant="line"
            className="w-fit gap-1 rounded-full border border-white/25 bg-white/10 p-1 backdrop-blur-md"
          >
            {occasionTabs.map((tab) => (
              <TabsTrigger
                key={tab.slug}
                value={tab.slug}
                className="rounded-full px-4 py-2 text-sm font-medium text-white/75 data-active:bg-white data-active:text-ink data-active:shadow-none"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </section>
  )
}
