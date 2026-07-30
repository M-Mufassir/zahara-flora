import { styleCategories } from "@/data/categories"
import { CategoryCard } from "@/components/shared/CategoryCard"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function CategoriesPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Styling categories"
        title="A style for every occasion"
        description="Nikah & Walima leads the list — our deepest specialty — alongside five more ways we style celebrations."
      />
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {styleCategories.map((category, i) => (
          <CategoryCard key={category.slug} category={category} featured={i === 0} />
        ))}
      </div>
    </section>
  )
}
