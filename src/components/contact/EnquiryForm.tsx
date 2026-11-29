import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { AnimatePresence, motion } from "motion/react"
import { CheckCircle2, Send } from "lucide-react"
import { buildWhatsAppLink, enquiryFormToWhatsAppMessage } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

const occasions = ["Nikah", "Walima", "Wedding", "Poruwa", "Engagement", "Birthday", "Homecoming", "Anniversary", "Baby shower", "Other"]

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  occasion: z.string().min(1, "Choose an occasion"),
  preferredDate: z.string().min(1, "Pick a preferred date"),
  message: z.string().min(5, "Tell us a little about what you have in mind"),
})
type Values = z.infer<typeof schema>

const field = "w-full rounded-2xl border border-blush-200 bg-white px-4 py-3.5 text-base text-sage-950 placeholder:text-sage-800/35 outline-none transition-all focus:border-blush-400 focus:ring-4 focus:ring-blush-200/60"

export function EnquiryForm() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", occasion: "", preferredDate: "", message: "" },
  })
  const occasion = watch("occasion")

  function onSubmit(v: Values) {
    window.open(buildWhatsAppLink(enquiryFormToWhatsAppMessage(v)), "_blank", "noopener,noreferrer")
    setSent(true)
  }

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-10 text-center">
          <CheckCircle2 className="size-16 text-sage-500" />
          <h3 className="mt-4 text-3xl">WhatsApp is opening</h3>
          <p className="mt-2 max-w-xs text-sage-800/70">Just press send in WhatsApp and we'll reply soon.</p>
          <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-blush-600 underline underline-offset-4">Send another enquiry</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6" exit={{ opacity: 0 }}>
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-sage-900">Your name</label>
            <input id="name" autoComplete="name" placeholder="e.g. Fathima Rizvi" className={field} {...register("name")} />
            {errors.name && <p className="mt-1.5 text-sm text-blush-700">{errors.name.message}</p>}
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-sage-900">What are we styling?</legend>
            <div className="flex flex-wrap gap-2">
              {occasions.map((o) => (
                <button key={o} type="button" onClick={() => setValue("occasion", o, { shouldValidate: true })} aria-pressed={occasion === o} className={cn("min-h-11 rounded-full border px-4 text-sm font-semibold transition-all active:scale-95", occasion === o ? "border-transparent bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-md" : "border-blush-200 bg-white text-sage-800 hover:border-blush-400")}>
                  {o}
                </button>
              ))}
            </div>
            {errors.occasion && <p className="mt-1.5 text-sm text-blush-700">{errors.occasion.message}</p>}
          </fieldset>

          <div>
            <label htmlFor="date" className="mb-2 block text-sm font-semibold text-sage-900">Preferred date</label>
            <input id="date" type="date" className={cn(field, "min-h-[3.25rem]")} {...register("preferredDate")} />
            {errors.preferredDate && <p className="mt-1.5 text-sm text-blush-700">{errors.preferredDate.message}</p>}
          </div>

          <div>
            <label htmlFor="msg" className="mb-2 block text-sm font-semibold text-sage-900">Tell us about your day</label>
            <textarea id="msg" rows={4} placeholder="Venue, colours, guest count, anything you've imagined…" className={cn(field, "resize-none")} {...register("message")} />
            {errors.message && <p className="mt-1.5 text-sm text-blush-700">{errors.message.message}</p>}
          </div>

          <button type="submit" className="group flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-sage-500 to-sage-700 font-semibold text-white shadow-[0_12px_30px_-8px_rgba(45,104,73,.6)] transition-transform active:scale-[0.98]">
            <Send className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            Continue on WhatsApp
          </button>
          <p className="text-center text-xs text-sage-800/55">We'll open WhatsApp with your details pre-filled — no email involved.</p>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
