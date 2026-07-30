import { MessageCircle, Phone } from "lucide-react"

import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full blur-3xl"
        style={{ background: "rgba(201, 161, 90, 0.35)" }}
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
        <p className="font-script text-xl text-white/90">Let's style your occasion</p>
        <h2 className="text-balance font-heading text-3xl font-medium sm:text-4xl">
          Tell us the date, we'll take care of the details
        </h2>
        <p className="max-w-xl text-white/85">
          Weddings, Nikah & Walima, birthdays, or anything in between — reach out and we'll
          talk through what you have in mind.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildWhatsAppLink(generalEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-gold inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="size-4" />
            Enquire on WhatsApp
          </a>
          <a
            href={buildTelLink()}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone className="size-4" />
            Call Us
          </a>
        </div>
      </div>
    </section>
  )
}
