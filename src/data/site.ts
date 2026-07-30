/**
 * Business facts. Values marked PLACEHOLDER must be replaced with real
 * information before launch — see the build summary for the full list.
 */
export const site = {
  name: "Zahara Flora",
  tagline: "Event styling for weddings, Nikah & Walima, and every special occasion",

  // PLACEHOLDER — real phone number needed
  phoneNumber: "+94770000000",
  // PLACEHOLDER — real WhatsApp number needed (can match phoneNumber)
  whatsappNumber: "+94770000000",

  location: {
    line1: "Sarikkamulla, Panadura",
    line2: "Sri Lanka",
    serviceArea: "Panadura and surrounding areas",
    // PLACEHOLDER — confirm island-wide availability
    islandWide: false,
    // PLACEHOLDER — real Google Maps embed URL needed for Sarikkamulla, Panadura
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Sarikkamulla,+Panadura,+Sri+Lanka&output=embed",
  },

  // PLACEHOLDER — confirm real business hours
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 6:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],

  social: {
    // PLACEHOLDER — Instagram handle, if any
    instagram: "",
    // PLACEHOLDER — Facebook handle, if any
    facebook: "",
  },

  // PLACEHOLDER — real experience stats, if we want to state them
  stats: {
    yearsExperience: null as number | null,
    eventsStyled: null as number | null,
  },
} as const
