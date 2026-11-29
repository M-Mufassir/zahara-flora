import { routeSeo, useSeo } from "@/lib/seo"

type Known = "/" | "/about" | "/styling-services" | "/packages" | "/gallery" | "/contact"

/** Per-page SEO from seo.config.json. */
export function Seo({ path }: { path: Known }) {
  const { title, description } = routeSeo(path)
  useSeo({ title, description, path })
  return null
}

/** Free-form SEO (package pages, 404). */
export function SeoCustom(props: { title: string; description: string; path: string; noindex?: boolean }) {
  useSeo(props)
  return null
}
