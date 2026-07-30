import { useEffect, useRef, useState } from "react"

interface LazyVideoProps {
  src: string
  poster?: string
  className?: string
  controls?: boolean
}

/** Only mounts the <video> (and its network request) once it nears the viewport. */
export function LazyVideo({ src, poster, className, controls }: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: "200px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  function handleEnter() {
    videoRef.current?.play().catch(() => {})
  }
  function handleLeave() {
    videoRef.current?.pause()
  }

  return (
    <div
      ref={containerRef}
      className={className}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onTouchStart={handleEnter}
    >
      {inView ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          controls={controls}
          preload="none"
          className="size-full object-cover"
        />
      ) : (
        <div
          className="size-full bg-muted"
          style={
            poster
              ? { backgroundImage: `url(${poster})`, backgroundSize: "cover", backgroundPosition: "center" }
              : undefined
          }
        />
      )}
    </div>
  )
}
