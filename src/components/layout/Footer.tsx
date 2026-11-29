import { Link } from "react-router-dom"
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react"
import { site } from "@/data/site"
import { navLinks } from "./nav-links"
import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"
import { Marquee } from "@/components/fx/Marquee"

export function Footer() {
  return (
    <footer className="mesh-dark relative overflow-hidden rounded-t-[2.2rem] text-white lg:rounded-t-[3.5rem]">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif-i text-3xl text-blush-200">Styled with love in Panadura</p>
            <p className="mt-4 max-w-md text-white/65">{site.tagline}. From Nikah and Walima to Poruwa ceremonies, birthdays and every special occasion in between.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={buildWhatsAppLink(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blush-500 px-6 font-semibold text-white hover:bg-blush-400">
                <MessageCircle className="size-4" /> WhatsApp
              </a>
              <a href={buildTelLink()} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white/10 px-6 font-semibold text-white hover:bg-white/20">
                <Phone className="size-4" /> {site.phoneNumber}
              </a>
            </div>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">Explore</h3>
            <ul className="mt-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex min-h-11 items-center text-lg text-white/85 transition-colors hover:text-blush-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">Visit & hours</h3>
            <p className="mt-5 flex gap-3 text-white/80">
              <MapPin className="mt-1 size-4 shrink-0 text-blush-300" />
              <span>{site.location.line1}, {site.location.line2}</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {site.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-sage-300" />
                  <span className="flex-1">{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Marquee duration={50} className="mt-16 select-none">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="px-6 font-display text-[22vw] leading-none font-extrabold tracking-tighter text-white/[0.06] md:text-[14vw]">
            ZAHARA FLORA <span className="font-serif-i text-blush-400/20">✿</span>
          </span>
        ))}
      </Marquee>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/45">
        © {new Date().getFullYear()} {site.name} · {site.location.line1}, Sri Lanka · Bookings via WhatsApp & phone
      </div>
    </footer>
  )
}
