import { useEffect, useState } from "react"

export function useMediaQuery(query: string, initial = false) {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? initial : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [query])
  return matches
}

/** True on devices with a precise hover-capable pointer (desktop/laptop). */
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)")
export const useIsDesktop = () => useMediaQuery("(min-width: 1024px)")
export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)")

export function hasWebGL() {
  try {
    const c = document.createElement("canvas")
    return !!(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    return false
  }
}
