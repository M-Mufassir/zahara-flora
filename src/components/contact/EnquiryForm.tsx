import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { MessageCircle } from "lucide-react"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { buildWhatsAppLink, enquiryFormToWhatsAppMessage } from "@/lib/whatsapp"

const occasionOptions = [
  "Wedding — Nikah & Walima",
  "Wedding — Poruwa / Traditional",
  "Wedding — Other",
  "Birthday",
  "Engagement",
  "Homecoming",
  "Anniversary",
  "Baby Shower",
  "Other special occasion",
]

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  occasion: z.string().min(1, "Please choose an occasion type"),
  preferredDate: z.string().min(1, "Please choose a preferred date"),
  message: z.string().min(5, "Tell us a little about what you have in mind"),
})

type FormValues = z.infer<typeof schema>

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", occasion: "", preferredDate: "", message: "" },
  })

  function onSubmit(values: FormValues) {
    const message = enquiryFormToWhatsAppMessage(values)
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer")
    setSubmitted(true)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="space-y-1.5">
        <Label htmlFor="name">Your name</Label>
        <Input id="name" placeholder="e.g. Fathima Rizvi" {...register("name")} />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="occasion">Occasion type</Label>
        <select
          id="occasion"
          defaultValue=""
          {...register("occasion")}
          className={cn(
            "h-10 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          )}
        >
          <option value="" disabled>
            Choose an occasion
          </option>
          {occasionOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.occasion && (
          <p className="text-xs text-destructive">{errors.occasion.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="preferredDate">Preferred date</Label>
        <Input id="preferredDate" type="date" {...register("preferredDate")} />
        {errors.preferredDate && (
          <p className="text-xs text-destructive">{errors.preferredDate.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Tell us about your occasion</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Venue, guest count, colours you love — anything that helps us picture it."
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="glow-blush w-full gap-2 bg-primary py-5 text-primary-foreground hover:bg-primary/90"
      >
        <MessageCircle className="size-4" />
        Send via WhatsApp
      </Button>

      <p className="text-xs text-muted-foreground">
        This opens WhatsApp with your details pre-filled — just hit send. We don't use email,
        so nothing goes into an inbox we might miss.
      </p>

      {submitted && (
        <p className="rounded-lg bg-secondary/10 px-3 py-2 text-sm text-secondary">
          WhatsApp should have opened in a new tab — if it didn't, check your pop-up blocker.
        </p>
      )}
    </form>
  )
}
