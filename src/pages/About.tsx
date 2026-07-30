import { site } from "@/data/site"
import { getCategoryImages } from "@/lib/media"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { CtaBanner } from "@/components/shared/CtaBanner"

export default function AboutPage() {
  const images = getCategoryImages("nikah_walima")
  const stats = [
    {
      label: "Years styling occasions",
      value: site.stats.yearsExperience ? `${site.stats.yearsExperience}+` : "—",
    },
    {
      label: "Events styled",
      value: site.stats.eventsStyled ? `${site.stats.eventsStyled}+` : "—",
    },
  ]

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our story"
          title="Event styling, rooted in Panadura"
          description="Zahara Flora is an event styling and decoration business based in Sarikkamulla, Panadura — styling weddings, birthdays, and every special occasion in between, from small home setups to full hall or hotel decoration."
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {images.slice(0, 3).map((src) => (
            <div key={src} className="overflow-hidden rounded-2xl bg-muted">
              <img src={src} alt="" loading="lazy" className="aspect-[4/3] size-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-heading text-2xl text-foreground">Our styling philosophy</h3>
            <p className="mt-4 text-muted-foreground">
              Good styling should feel like it belongs to the occasion, not layered on top of
              it. We build every setup — stage, aisle, table, entrance — as one considered
              scheme, working within a palette that suits the moment rather than reaching for
              generic decor.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-2xl text-foreground">
              Nikah & Walima — a particular strength
            </h3>
            <p className="mt-4 text-muted-foreground">
              We're known for our Nikah and Walima styling — modest, elegant decor built around
              what those ceremonies mean, from soft lantern and candlelight to floral work kept
              deliberately restrained. It's one of our deepest specialties, but it sits
              alongside styling for every other tradition: from Nikah and Walima celebrations
              to Poruwa ceremonies, birthdays, and every special occasion in between — Zahara
              Flora styles it all.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-8 text-center"
            >
              <p className="font-heading text-4xl text-primary">{stat.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {stat.label}
                {stat.value === "—" && (
                  <span className="mt-1 block text-xs italic">
                    Placeholder — real figure to be confirmed
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card p-8">
          <h3 className="font-heading text-xl text-foreground">Where we work</h3>
          <p className="mt-3 text-muted-foreground">
            We're based in {site.location.line1}, {site.location.line2}, and style occasions
            across {site.location.serviceArea}.
            {site.location.islandWide
              ? " We're also available island-wide — get in touch to discuss your venue."
              : " Ask us about availability outside this area — island-wide travel may be possible."}
          </p>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
