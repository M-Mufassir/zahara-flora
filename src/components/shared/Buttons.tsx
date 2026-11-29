import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { MessageCircle, Phone } from "lucide-react"
import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"
import { Magnetic } from "@/components/fx/Magnetic"
import { cn } from "@/lib/utils"

type Variant = "rose" | "leaf" | "glass" | "dark" | "light"

const variants: Record<Variant, string> = {
  rose: "bg-gradient-to-br from-blush-400 via-blush-500 to-blush-600 text-white shadow-[0_10px_30px_-8px_rgba(232,90,140,.65)] hover:shadow-[0_14px_40px_-6px_rgba(232,90,140,.8)]",
  leaf: "bg-gradient-to-br from-sage-500 to-sage-700 text-white shadow-[0_10px_30px_-8px_rgba(45,104,73,.6)] hover:shadow-[0_14px_40px_-6px_rgba(45,104,73,.75)]",
  glass: "glass text-sage-900 hover:bg-white/80",
  dark: "bg-sage-900 text-white hover:bg-sage-800",
  light: "bg-white text-sage-900 hover:bg-blush-50 shadow-lg",
}

interface BtnProps {
  variant?: Variant
  className?: string
  children: ReactNode
  size?: "md" | "lg"
}

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold whitespace-nowrap transition-all duration-300 active:scale-[0.97]"
const sizes = { md: "px-6 text-[15px]", lg: "px-8 min-h-14 text-base" }

export function ExternalButton({ href, variant = "rose", size = "md", className, children, ...rest }: BtnProps & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      {children}
    </a>
  )
}

export function RouteButton({ to, variant = "glass", size = "md", className, children }: BtnProps & { to: string }) {
  return (
    <Link to={to} className={cn(base, sizes[size], variants[variant], className)}>
      {children}
    </Link>
  )
}

export function WhatsAppButton({ message = generalEnquiryMessage(), label = "Chat on WhatsApp", variant = "rose", size = "md", magnetic = true, className }: { message?: string; label?: string; variant?: Variant; size?: "md" | "lg"; magnetic?: boolean; className?: string }) {
  const btn = (
    <ExternalButton href={buildWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" variant={variant} size={size} className={className}>
      <MessageCircle className="size-5" />
      {label}
    </ExternalButton>
  )
  return magnetic ? <Magnetic strength={0.2}>{btn}</Magnetic> : btn
}

export function CallButton({ variant = "glass", size = "md", label = "Call us", className }: { variant?: Variant; size?: "md" | "lg"; label?: string; className?: string }) {
  return (
    <ExternalButton href={buildTelLink()} variant={variant} size={size} className={className}>
      <Phone className="size-5" />
      {label}
    </ExternalButton>
  )
}
