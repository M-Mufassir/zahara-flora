# Build brief: Zahara Flora — Event Styling Website

You are building a production website for **Zahara Flora**, an event styling and decoration
business based in **Sarikkamulla, Panadura, Sri Lanka**. They specialize in styling for
**weddings, birthdays, and all other special occasions** (engagements, homecomings,
anniversaries, baby showers, and similar celebrations) — with **Nikah and Walima (Muslim
wedding) styling as a particular specialty**, alongside styling for every other community
and tradition. This is not an exclusively Muslim-focused business — it's a general event
stylist that has deep, specific expertise in Islamic wedding traditions as one of its
strengths.

Read this entire brief before writing any code. Ask me before scaffolding if anything below
is ambiguous — don't guess on business facts (pricing, phone number, exact service area,
years of experience). Use clearly marked placeholders for anything I haven't given you, and
list what's still needed at the end of your first response.

---

## 1. Critical contact rule — read this twice

**Do not add an email contact method anywhere on this site.** No "mailto:" link, no email
input field, no "Email us" copy. The business owner does not want email as a contact channel.

The only two contact methods are:

- **Phone call** — `tel:+94773177790` links (placeholder number, I'll give you the real one)
- **WhatsApp** — `https://wa.me/94773177790?text=...` deep links with a pre-filled message

Every CTA on the site ("Book Now", "Get a Quote", "Enquire", "Contact Us") must resolve to
one of these two, never a form that submits to an email backend.

For the Contact page, build a short enquiry form (name, occasion type, preferred date,
message) that, on submit, **does not send an email** — instead it URL-encodes the field
values into a WhatsApp message and opens `wa.me` with it pre-filled, so the customer just
hits send in WhatsApp. This gives us structured enquiries without needing a backend or inbox.

Add a persistent floating action button (bottom-right, all pages) that expands to two
options: **Call** and **WhatsApp**. This is a standard, expected pattern for Sri Lankan
service businesses — customers will look for it.

## 2. Business content

- **Name:** Zahara Flora
- **Location:** Sarikkamulla, Panadura, Sri Lanka (mention Panadura and nearby areas as the
  core service area; note island-wide availability if I confirm that)
- **What they do:** full-service event styling — weddings, birthdays, and other special
  occasions, from small home setups to full hall/hotel decoration
- **Specialty to foreground (without narrowing the business):** Nikah and Walima styling —
  modest, elegant decor for Islamic wedding ceremonies and receptions. State this clearly as
  a strength ("known for Nikah and Walima styling") but always pair it with explicit
  inclusive language — this business styles celebrations for every community and tradition,
  not only Muslim weddings. Never write copy that reads as "Muslim weddings only." A good
  pattern for hero/about copy: _"From Nikah and Walima celebrations to Poruwa ceremonies,
  birthdays, and every special occasion in between — Zahara Flora styles it all."_
- **Media:** I have photos and videos in the project's asset folder. Use real videos as
  looping background media where noted below (muted, autoplay, `playsInline`, loop, with a
  static poster-image fallback for slow connections/reduced-data mode). Never invent or
  placeholder-generate stock photography — if a section needs media I haven't supplied,
  leave a clearly labeled placeholder block and tell me what's missing.

### Styling categories (use these six, with this Sri Lankan-specific vocabulary)

1. **Nikah & Walima Styling** _(featured specialty — lead with this category on the Styling
   & Services page)_ — Nikah stage and backdrop styling, Walima reception decor, soft
   lantern and candlelight lighting, modest and elegant floral work, subtle Islamic
   geometric/arabesque accent patterns used tastefully as dividers or backdrop texture (this
   motif should be scoped to this category only — don't apply it site-wide)
2. **Traditional Sinhala & Cultural Styling** — Poruwa decoration, homecoming (Ghara Gaman)
   setup, oil lamp (pahana) styling, settee back, head table, entrance and pathway decor
   with araliya (frangipani) and coconut leaves, car decoration
3. **Natural / Garden Styling** — foliage-forward, organic textures, minimal-intervention
   fresh floral arches and backdrops
4. **Modern / Contemporary Styling** — clean-lined backdrops, geometric stage structures,
   fairy-light drape work
5. **Themed / Fantasy Styling** — for kids' birthdays: balloon arches and columns, character
   and cartoon themes, backdrop walls, cake table styling
6. **Luxury / Royal Styling** — gold-accented grand stage decor, chandelier floral
   installations, premium draping

Each category needs: a short description (write this — see tone notes below), a sample
gallery pulling from the relevant media folder, and a link into filtered Packages.

## 3. Design direction

**Palette** (named, not generic pink/green/white):

- Ivory/cream base: `#FBF7F2`
- Peony pink (primary accent): `#D46A8C`
- Botanical green (secondary): `#3F6B4F`
- Soft gold (occasion/premium accent, used sparingly): `#C9A15A`
- Warm charcoal ink (body text): `#2B2620`

This palette already sits comfortably with Nikah & Walima styling conventions (ivory, gold,
soft greenery are common there too) — no separate palette needed for that category, just the
optional geometric accent motif noted above.

**Type:** an expressive serif for headings (Fraunces or Cormorant — something with an
invitation-calligraphy feel), paired with a clean sans (Inter or General Sans) for body/UI
text. A script/italic accent font may be used only for small flourishes (package names,
section eyebrows) — never for body copy.

**Glow, not neon.** Don't use hard saturated neon glow (that reads as gaming/nightclub, and
fights this palette). Where you want a "glow" moment — CTA buttons, highlighted package
cards — use a soft, blurred, warm-toned halo (gold or blush), like candlelight or fairy
lights, not an electric edge-glow.

**Signature hero interaction:** an occasion switcher — a small tab control in the hero:
**Weddings & Nikah / Birthdays / Other Occasions**. Switching tabs cross-fades the hero
background video/image, shifts the accent tint, and swaps the particle effect: falling
petals for Weddings & Nikah, a confetti burst for Birthdays, soft sparkles for Other
Occasions. This should tie directly into filtering the Packages section lower on the page,
not just be decorative. Naming the first tab "Weddings & Nikah" (rather than just "Wedding")
is a deliberate choice — it signals the specialty right in the hero without needing a
separate tab or a standalone page.

**Motion principles:** one orchestrated moment (the hero switcher) lands harder than
scattered effects everywhere else. Keep hover/scroll animation elsewhere restrained and
purposeful. Respect `prefers-reduced-motion` throughout.

## 4. Tech stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** — CSS-first `@theme` config (no `tailwind.config.js`), first-party
  Vite plugin (`@tailwindcss/vite`)
- **React Router** for multi-page navigation
- **Motion** (formerly Framer Motion) for component-level animation: enter/exit, hover/tap,
  layout transitions
- **GSAP + ScrollTrigger** (via `@gsap/react`'s `useGSAP` hook) for scroll-driven reveals in
  the Gallery and Packages sections — use this sparingly, only where it earns its place
- **tsParticles** (`@tsparticles/react`) for the petal/confetti/sparkle hero effect —
  configure custom shapes (petal image/SVG) rather than default circles; throttle particle
  count sharply or disable entirely below ~768px width for mobile performance
- **shadcn/ui** for base components (buttons, dialogs, tabs, form fields) — skin with the
  palette above, don't leave default shadcn styling
- **react-hook-form + zod** for the enquiry form (validation only — no email submission,
  see section 1)
- **lucide-react** for icons
- Optional: **Lenis** for smooth inertia scrolling if the portfolio/gallery scroll feels flat

## 5. Site structure & navigation

**Navbar** (sticky; transparent over the hero, solid on scroll): logo left, links center —
`Home · About · Styling & Services · Packages · Gallery · Contact` — plus a "Book on
WhatsApp" button on the right.

**Floating action button** (bottom-right, every page): expands to Call / WhatsApp.

**Pages:**

1. **Home**
   - Hero: background video, occasion switcher (Weddings & Nikah / Birthdays / Other
     Occasions), primary WhatsApp/Call CTA
   - About teaser (2–3 sentences + link to About) — mention the Nikah & Walima specialty
     alongside the full range of occasions styled
   - Styling categories preview grid (6 cards, Nikah & Walima Styling shown first, linking
     into Styling & Services)
   - Featured packages (3–4 cards, linking into Packages)
   - Gallery teaser (photo/video masonry, link to full Gallery)
   - Testimonials carousel
   - CTA banner (Call / WhatsApp)
2. **About** — story, styling philosophy, explicit note on styling for every community and
   tradition with Nikah & Walima as a particular strength, service area (Panadura and
   surrounding), any experience stats (mark placeholder until I confirm real numbers)
3. **Styling & Services** — the 6 categories in full (Nikah & Walima Styling first), each
   with description + sample gallery
4. **Packages** — data-driven cards, filterable by Occasion (Wedding/Birthday/Special) ×
   Styling Category (including Nikah & Walima); each opens a detail view with inclusions
   list, gallery, and a WhatsApp enquiry button pre-filled with the package name
5. **Gallery** — full photo + video portfolio, filterable by occasion/category; videos play
   muted inline on hover/tap
6. **Contact** — click-to-call, click-to-WhatsApp, Google Maps embed for Sarikkamulla,
   Panadura, business hours, service-area note, and the WhatsApp-routing enquiry form from
   section 1 (no email field)

**Footer** — logo, short tagline, nav links, category links, phone + WhatsApp icons, social
icons (if I provide Instagram/Facebook handles), location line, copyright.

## 6. Data model (example)

```ts
interface Package {
  id: string;
  name: string;
  occasion: "wedding" | "birthday" | "special";
  styleCategory:
    | "nikah_walima"
    | "traditional_sinhala"
    | "natural"
    | "modern"
    | "themed"
    | "luxury";
  description: string;
  inclusions: string[];
  priceFrom?: number; // LKR — placeholder until real pricing confirmed, label clearly as "starting from"
  gallery: { type: "image" | "video"; src: string; poster?: string }[];
}
```

Model packages as data (this array, or JSON), rendered through one card component — this
gets filtering and future comparison views without rebuilding sections.

## 7. Mobile & performance

- Mobile browsers block autoplay unless video is muted and `playsInline` — always set both,
  plus a poster image fallback
- Lazy-load background videos with an IntersectionObserver so they only load/play when
  scrolled into view
- Throttle or disable particle effects below ~768px
- Respect `prefers-reduced-motion` for all animation (Motion, GSAP, and the particle layer)
- Lazy-load gallery images/videos below the fold

## 8. Deployment

Targeting Vercel. Vite auto-detects with zero config (`vite build`, output `dist`). Since
this uses React Router, add a `vercel.json` rewrite so client-side routes don't 404 on
refresh:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

## 9. Content tone

Write from the customer's side, not the business's: describe what an occasion will feel
like, not what the company sells. Avoid generic decor-site filler ("we bring your dreams to
life") — be specific to Sri Lankan occasion styling (name the actual rituals and elements:
Nikah, Walima, Poruwa, homecoming, oil lamp, settee back) so the copy reads as genuinely
local and knowledgeable, not templated.

When writing about the Nikah & Walima specialty, keep the tone respectful and specific
(modesty, elegance, family) rather than generic "beautiful decorations" copy — but always
frame it as one strength within a business that styles every tradition and occasion. Don't
let any single page read as if this is a Muslim-only wedding vendor.

## 10. What I still need to give you (flag these back to me)

- Real phone number and WhatsApp number
- Instagram/Facebook handles, if any
- Actual package names, inclusions, and pricing
- Real experience stats (years in business, events completed) if we want to state them
- Google Maps pin/embed link for the Sarikkamulla, Panadura location
