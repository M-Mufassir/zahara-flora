import { useEffect, useState } from "react"
import { Quote } from "lucide-react"

import { testimonials } from "@/data/testimonials"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (testimonials.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Client stories" title="What it felt like" align="center" />

      <div className="mt-10">
        {testimonials.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-muted/40 px-8 py-12 text-muted-foreground">
            Client stories are on their way — check back soon, or ask us to share references
            directly over WhatsApp.
          </div>
        ) : (
          <div>
            <Quote className="mx-auto size-8 text-primary/60" />
            <p className="mt-4 text-balance font-heading text-xl text-foreground sm:text-2xl">
              "{testimonials[index].quote}"
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              {testimonials[index].name} · {testimonials[index].occasion}
            </p>
            {testimonials.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`size-2 rounded-full transition-colors ${i === index ? "bg-primary" : "bg-border"}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
