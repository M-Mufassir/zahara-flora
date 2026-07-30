import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { MessageCircle, Phone, Plus, X } from "lucide-react"

import { buildTelLink, buildWhatsAppLink, generalEnquiryMessage } from "@/lib/whatsapp"

export function ContactFab() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            className="flex flex-col items-end gap-3"
            initial="closed"
            animate="open"
            exit="closed"
          >
            <motion.a
              href={buildWhatsAppLink(generalEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              variants={{
                closed: { opacity: 0, y: 12, scale: 0.9 },
                open: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ duration: 0.18, delay: 0.04 }}
              className="glow-blush flex items-center gap-2 rounded-full bg-secondary py-2.5 pr-4 pl-3 text-sm font-medium text-secondary-foreground shadow-lg"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </motion.a>
            <motion.a
              href={buildTelLink()}
              variants={{
                closed: { opacity: 0, y: 12, scale: 0.9 },
                open: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ duration: 0.18 }}
              className="glow-gold flex items-center gap-2 rounded-full bg-accent py-2.5 pr-4 pl-3 text-sm font-medium text-accent-foreground shadow-lg"
            >
              <Phone className="size-4" />
              Call Us
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close contact options" : "Contact us"}
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
        className="glow-blush-static flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-colors hover:bg-primary/90"
      >
        <motion.span
          animate={{ rotate: open ? 135 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {open ? <X className="size-6" /> : <Plus className="size-6" />}
        </motion.span>
      </motion.button>
    </div>
  )
}
