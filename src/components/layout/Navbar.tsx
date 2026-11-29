import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "motion/react"
import { Menu, X, MessageCircle, Phone } from "lucide-react"
import logo from "@/assets/brand/logo.jpg"
import { navLinks } from "./nav-links"
import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"
import { lockScroll, unlockScroll } from "@/lib/lenis"
import { cn } from "@/lib/utils"

function Logo({ className }: { className?: string }) {
  return <img src={logo} alt="Zahara Flora" className={cn("h-10 w-auto rounded-md mix-blend-multiply", className)} />
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  useEffect(() => {
    if (open) {
      lockScroll()
      document.documentElement.style.overflow = "hidden"
    } else {
      unlockScroll()
      document.documentElement.style.overflow = ""
    }
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [open])

  return (
    <>
      {/* Desktop: floating glass pill */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 hidden justify-center lg:flex">
        <nav
          className={cn(
            "pointer-events-auto flex items-center gap-2 rounded-full py-2 pr-2 pl-4 transition-all duration-500",
            scrolled ? "glass shadow-[0_14px_50px_-18px_rgba(165,44,90,.5)]" : "glass shadow-[0_8px_30px_-18px_rgba(165,44,90,.3)]",
          )}
        >
          <Link to="/" aria-label="Zahara Flora home" className="mr-3">
            <Logo />
          </Link>
          <ul className="flex items-center">
            {navLinks.slice(1, 5).concat(navLinks[5]).map((l) => (
              <li key={l.to} className="relative">
                <NavLink to={l.to} className={({ isActive }) => cn("relative block rounded-full px-4 py-2.5 text-sm font-semibold transition-colors", isActive ? "text-white" : "text-sage-800 hover:text-blush-600")}>
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gradient-to-br from-blush-400 to-blush-600" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                      <span className="relative">{l.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <a href={buildWhatsAppLink(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-2 rounded-full bg-sage-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage-600">
            <MessageCircle className="size-4" />
            Book now
          </a>
        </nav>
      </header>

      {/* Mobile + tablet: slim top bar */}
      <header className="pt-safe pointer-events-none fixed inset-x-0 top-0 z-50 lg:hidden">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" aria-label="Zahara Flora home" className="pointer-events-auto glass rounded-2xl px-3 py-1.5">
            <Logo className="h-9" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="pointer-events-auto glass relative z-[60] flex size-12 items-center justify-center rounded-full text-sage-900 active:scale-95"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="mesh-dark fixed inset-0 z-[55] flex flex-col justify-between overflow-y-auto px-6 pt-28 pb-10 lg:hidden"
            data-lenis-prevent
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <motion.li key={l.to} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <NavLink to={l.to} className={({ isActive }) => cn("flex items-baseline gap-4 py-1.5 font-display text-5xl tracking-tight sm:text-6xl", isActive ? "text-gradient" : "text-white")}>
                    <span className="font-sans text-xs font-semibold text-white/40">0{i + 1}</span>
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={buildWhatsAppLink(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer" className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-blush-500 font-semibold text-white">
                <MessageCircle className="size-5" /> WhatsApp
              </a>
              <a href={buildTelLink()} className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-white/10 font-semibold text-white">
                <Phone className="size-5" /> Call us
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
