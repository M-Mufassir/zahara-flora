import { site } from "@/data/site"

/** Builds a wa.me deep link with a URL-encoded pre-filled message. */
export function buildWhatsAppLink(message: string, phone: string = site.whatsappNumber) {
  const digits = phone.replace(/[^\d]/g, "")
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function buildTelLink(phone: string = site.phoneNumber) {
  return `tel:${phone}`
}

export function packageEnquiryMessage(packageName: string) {
  return `Hi Zahara Flora! I'd like to enquire about the "${packageName}" package. Could you share more details?`
}

export function generalEnquiryMessage() {
  return `Hi Zahara Flora! I'd like to enquire about styling for an upcoming occasion.`
}

export interface EnquiryFormValues {
  name: string
  occasion: string
  preferredDate: string
  message: string
}

export function enquiryFormToWhatsAppMessage(values: EnquiryFormValues) {
  const lines = [
    `Hi Zahara Flora! I'd like to make an enquiry.`,
    ``,
    `Name: ${values.name}`,
    `Occasion: ${values.occasion}`,
    `Preferred date: ${values.preferredDate}`,
    `Message: ${values.message}`,
  ]
  return lines.join("\n")
}
