import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { motion } from "motion/react"
import Lenis from "lenis"
import { setLenis } from "@/lib/lenis"
import { Navbar } from "./Navbar"
import { MobileDock } from "./MobileDock"
import { Footer } from "./Footer"
import { ContactFab } from "./ContactFab"
import { ScrollProgress } from "@/components/fx/ScrollProgress"
import { CursorGlow } from "@/components/fx/CursorGlow"

export function SiteLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, smoothWheel: true })
    setLenis(lenis)
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <div className="relative min-h-svh">
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0, transitionEnd: { transform: "none" } }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 pb-24 lg:pb-0"
      >
        <Outlet />
        <Footer />
      </motion.main>
      <MobileDock />
      <ContactFab />
    </div>
  )
}
