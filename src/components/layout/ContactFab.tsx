import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { MessageCircle, Phone, Plus } from "lucide-react"
import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"

/** Desktop floating contact button (phones/tablets use the bottom dock). */
export function ContactFab() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed right-6 bottom-6 z-50 hidden flex-col items-end gap-3 lg:flex">
      <AnimatePresence>
        {open && (
          <>
            <motion.a key="wa" href={buildWhatsAppLink(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 16, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.8 }} transition={{ type: "spring", stiffness: 420, damping: 26 }} className="flex items-center gap-2 rounded-full bg-sage-700 py-3 pr-5 pl-4 text-sm font-semibold text-white shadow-xl">
              <MessageCircle className="size-4" /> WhatsApp
            </motion.a>
            <motion.a key="call" href={buildTelLink()} initial={{ opacity: 0, y: 16, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.8 }} transition={{ type: "spring", stiffness: 420, damping: 26, delay: 0.05 }} className="glass flex items-center gap-2 rounded-full py-3 pr-5 pl-4 text-sm font-semibold text-sage-900 shadow-xl">
              <Phone className="size-4" /> Call us
            </motion.a>
          </>
        )}
      </AnimatePresence>
      <motion.button type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close contact options" : "Contact us"} aria-expanded={open} whileTap={{ scale: 0.92 }} className="relative flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-[0_12px_36px_-6px_rgba(232,90,140,.8)]">
        <span className="absolute inset-0 animate-ping rounded-full bg-blush-400/40 [animation-duration:2.8s]" />
        <motion.span animate={{ rotate: open ? 135 : 0 }} className="relative">
          <Plus className="size-6" />
        </motion.span>
      </motion.button>
    </div>
  )
}
