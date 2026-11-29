import { Clock, MapPin } from "lucide-react"
import { Seo } from "@/components/shared/Seo"
import { site } from "@/data/site"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { EnquiryForm } from "@/components/contact/EnquiryForm"
import { CallButton, WhatsAppButton } from "@/components/shared/Buttons"
import { Reveal } from "@/components/fx/Reveal"

export default function ContactPage() {
  return (
    <div className="mesh-bg pt-28 lg:pt-36">
      <Seo path="/contact" />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as="h1" eyebrow="Get in touch" title="Let's talk about your *occasion*" description="Call, WhatsApp, or fill in the short form — we don't use email, so nothing gets lost in an inbox." />
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton size="lg" />
          <CallButton size="lg" label={site.phoneNumber} />
        </div>
      </section>

      <section className="mx-auto mt-12 grid max-w-7xl gap-8 px-5 pb-24 sm:px-8 lg:grid-cols-5 lg:gap-12">
        <Reveal className="lg:col-span-2">
          <div className="rounded-[30px] border border-blush-100 bg-white/85 p-6 shadow-[0_30px_70px_-40px_rgba(165,44,90,.5)] backdrop-blur sm:p-8">
            <h2 className="text-3xl">Send an enquiry</h2>
            <p className="mt-1 mb-6 text-sm text-sage-800/65">We'll open WhatsApp with your details filled in — you just hit send.</p>
            <EnquiryForm />
          </div>
        </Reveal>

        <div className="space-y-5 lg:col-span-3">
          <Reveal>
            <div className="overflow-hidden rounded-[30px] border-[6px] border-white shadow-[0_30px_70px_-40px_rgba(32,80,58,.6)]">
              <iframe title="Zahara Flora location — Sarikkamulla, Panadura" src={site.location.mapsEmbedUrl} className="h-72 w-full sm:h-[26rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[26px] bg-gradient-to-br from-blush-100 to-white p-6">
                <MapPin className="size-6 text-blush-600" />
                <h3 className="mt-3 text-xl">Where we're based</h3>
                <p className="mt-2 text-sage-800/75">{site.location.line1}, {site.location.line2}<br />Serving {site.location.serviceArea}{site.location.islandWide ? " and island-wide." : "."}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-[26px] bg-gradient-to-br from-sage-100 to-white p-6">
                <Clock className="size-6 text-sage-600" />
                <h3 className="mt-3 text-xl">Hours</h3>
                <ul className="mt-2 space-y-1 text-sm text-sage-800/75">
                  {site.hours.map((h) => (<li key={h.day} className="flex justify-between gap-4"><span>{h.day}</span><span className="font-semibold">{h.time}</span></li>))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
