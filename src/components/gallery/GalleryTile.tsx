import { motion } from "motion/react"
import { Play } from "lucide-react"
import type { GalleryEntry } from "@/lib/gallery"
import { LazyVideo } from "@/components/shared/LazyVideo"

export function GalleryTile({ item, onOpen, index }: { item: GalleryEntry; onOpen: () => void; index: number }) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onOpen}
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.03, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[22px] bg-blush-100 text-left sm:mb-4 sm:rounded-[28px]"
      aria-label={`Open ${item.type} — ${item.categoryName}`}
    >
      {item.type === "image" ? (
        <img src={item.src} alt={`${item.categoryName.replace(" Styling", "")} decoration setup by Zahara Flora, Panadura, Sri Lanka`} loading="lazy" decoding="async" className="block w-full transition-transform duration-700 group-hover:scale-105" />
      ) : (
        <div className="relative">
          <LazyVideo src={item.src} className="aspect-[9/16] w-full" />
          <span className="glass absolute top-3 right-3 flex size-9 items-center justify-center rounded-full text-sage-900">
            <Play className="size-4 fill-current" />
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-sage-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-sm:opacity-100 max-sm:from-sage-950/45" />
      <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold text-sage-900 opacity-0 transition-all duration-500 group-hover:opacity-100 max-sm:hidden">
        {item.categoryName.replace(" Styling", "")}
      </span>
    </motion.button>
  )
}
