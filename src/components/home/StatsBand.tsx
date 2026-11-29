import { Counter } from "@/components/fx/Counter"
import { galleryImages, galleryVideos } from "@/lib/gallery"
import { styleCategories } from "@/data/categories"
import { packages } from "@/data/packages"

const stats = [
  { n: galleryImages.length, s: "", label: "Real setups photographed" },
  { n: galleryVideos.length, s: "", label: "Behind-the-scenes reels" },
  { n: styleCategories.length, s: "", label: "Styling looks to choose from" },
  { n: packages.length, s: "", label: "Ready-made packages" },
]

export function StatsBand() {
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="mesh-dark grain relative mx-auto grid max-w-7xl grid-cols-2 gap-y-10 overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-10 lg:grid-cols-4 lg:rounded-[3rem] lg:py-16">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-5xl font-bold text-white sm:text-7xl">
              <span className="text-gradient"><Counter to={s.n} suffix={s.s} /></span>
            </p>
            <p className="mx-auto mt-2 max-w-[12rem] text-sm text-white/65">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
