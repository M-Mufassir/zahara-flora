import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface Props {
  src: string
  className?: string
  onAspect?: (ratio: number) => void
  controls?: boolean
}

/** Muted looping video that only loads/plays while on screen. */
export function LazyVideo({ src, className, onAspect, controls }: Props) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={`${src}#t=0.1`}
      muted
      loop
      playsInline
      controls={controls}
      preload="metadata"
      onLoadedMetadata={(e) => {
        const v = e.currentTarget
        if (v.videoWidth && onAspect) onAspect(v.videoWidth / v.videoHeight)
      }}
      className={cn("size-full object-cover", className)}
    />
  )
}
