import { NavLink } from "react-router-dom"
import { motion } from "motion/react"
import { House, Images, MessageCircle, Package, Sparkles } from "lucide-react"
import { buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

const items = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/styling-services", label: "Styles", icon: Sparkles },
  { to: "/gallery", label: "Gallery", icon: Images },
  { to: "/packages", label: "Packages", icon: Package },
] as const

/** Thumb-reach bottom navigation for phones and tablets. */
export function MobileDock() {
  return (
    <nav aria-label="Quick navigation" className="bottom-dock fixed inset-x-3 z-50 mx-auto max-w-md sm:max-w-xl lg:hidden">
      <div className="glass flex items-center justify-between rounded-[28px] p-1.5 shadow-[0_18px_50px_-14px_rgba(32,80,58,.5)]">
        {items.map(({ to, label, icon: Icon, ...rest }) => (
          <NavLink key={to} to={to} end={"end" in rest} className="relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-[11px] font-semibold">
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="dock-pill" className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-blush-100 to-sage-100" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <Icon className={cn("relative size-5 transition-colors", isActive ? "text-blush-600" : "text-sage-700")} />
                <span className={cn("relative transition-colors", isActive ? "text-blush-700" : "text-sage-700")}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
        <a
          href={buildWhatsAppLink(generalEnquiryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="ml-1 flex size-14 shrink-0 items-center justify-center rounded-[22px] bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-[0_8px_24px_-6px_rgba(232,90,140,.8)] active:scale-95"
        >
          <MessageCircle className="size-6" />
        </a>
      </div>
    </nav>
  )
}
