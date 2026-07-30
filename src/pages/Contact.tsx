import { Clock, MapPin, MessageCircle, Phone } from "lucide-react"

import { site } from "@/data/site"
import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { EnquiryForm } from "@/components/contact/EnquiryForm"

export default function ContactPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's talk about your occasion"
          description="Call, WhatsApp, or send an enquiry below — we don't use email, so nothing gets lost in an inbox."
        />

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={buildTelLink()}
            className="glow-gold inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.02]"
          >
            <Phone className="size-4" />
            {site.phoneNumber}
          </a>
          <a
            href={buildWhatsAppLink(generalEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-blush inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            <MessageCircle className="size-4" />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-heading text-xl text-foreground">Send an enquiry</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                We'll open WhatsApp with your details filled in — you just hit send.
              </p>
              <div className="mt-5">
                <EnquiryForm />
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Zahara Flora location — Sarikkamulla, Panadura"
                src={site.location.mapsEmbedUrl}
                className="h-72 w-full sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2 text-foreground">
                  <MapPin className="size-4 text-primary" />
                  <h3 className="font-heading text-lg">Where we're based</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {site.location.line1}, {site.location.line2}
                  <br />
                  Serving {site.location.serviceArea}
                  {site.location.islandWide ? " and available island-wide." : "."}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2 text-foreground">
                  <Clock className="size-4 text-primary" />
                  <h3 className="font-heading text-lg">Hours</h3>
                </div>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {site.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span>{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs italic text-muted-foreground">
                  Placeholder hours — to be confirmed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
