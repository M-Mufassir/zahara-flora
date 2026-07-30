import { Link } from "react-router-dom"
import { motion } from "motion/react"

import { packages } from "@/data/packages"
import type { OccasionSlug } from "@/data/occasions"
import { occasionTabs } from "@/data/occasions"
import { PackageCard } from "@/components/shared/PackageCard"
import { SectionHeading } from "@/components/shared/SectionHeading"

export function FeaturedPackages({ occasion }: { occasion: OccasionSlug }) {
  const activeTab = occasionTabs.find((tab) => tab.slug === occasion) ?? occasionTabs[0]
  const filtered = packages.filter((pkg) => pkg.occasion === activeTab.packageOccasion).slice(0, 4)
  const shown = filtered.length > 0 ? filtered : packages.slice(0, 4)

  return (
    <section className="bg-muted/50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Packages"
            title={`Featured for ${activeTab.label}`}
            description="A starting point — every package can be tailored once we talk through your date and venue."
          />
          <Link
            to="/packages"
            className="mb-1 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            View all packages
          </Link>
        </div>

        <motion.div
          key={activeTab.slug}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {shown.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
