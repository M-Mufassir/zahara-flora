import { useEffect } from "react"
import config from "../../seo.config.json"

export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://zaharaflora.lk").replace(/\/$/, "")
export const seoConfig = config

type RouteKey = keyof typeof config.routes

export function routeSeo(path: RouteKey) {
  return config.routes[path]
}

function upsert(selector: string, create: () => HTMLElement, set: (el: HTMLElement) => void) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  set(el)
}

const meta = (attr: "name" | "property", key: string, content: string) =>
  upsert(
    `meta[${attr}="${key}"]`,
    () => {
      const m = document.createElement("meta")
      m.setAttribute(attr, key)
      return m
    },
    (m) => m.setAttribute("content", content),
  )

interface SeoInput {
  title: string
  description: string
  path: string
  noindex?: boolean
}

/** Updates <title>, description, canonical and social tags in place (no duplicate tags). */
export function useSeo({ title, description, path, noindex }: SeoInput) {
  useEffect(() => {
    const url = `${SITE_URL}${path === "/" ? "/" : path}`
    document.title = title
    meta("name", "description", description)
    meta("name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1")
    meta("property", "og:title", title)
    meta("property", "og:description", description)
    meta("property", "og:url", url)
    meta("name", "twitter:title", title)
    meta("name", "twitter:description", description)
    upsert(
      'link[rel="canonical"]',
      () => {
        const l = document.createElement("link")
        l.rel = "canonical"
        return l
      },
      (l) => l.setAttribute("href", url),
    )
  }, [title, description, path, noindex])
}
