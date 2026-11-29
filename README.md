# Zahara Flora — v2 redesign (Blush & Botanical)

React 19 · Vite · TypeScript · Tailwind v4 · three.js / react-three-fiber / drei · Swiper · Motion · Lenis

```
npm install
npm run dev      # local dev
npm run build    # production build (dist/)
```

## What's new
- Pink + green theme, mesh gradients, glass UI, Bricolage Grotesque / Instrument Serif / Plus Jakarta Sans (self-hosted)
- 3D procedural rose hero with drifting petals (lazy-loaded, pauses off-screen, falls back gracefully without WebGL)
- 3D draggable photo ring on /gallery, plus filterable mosaic, swipeable lightbox with zoom
- Typing effect, word-reveal headings, scroll-lit paragraph, marquees, tilt cards, magnetic buttons, counters
- Expanding style panels, coverflow carousel, reel phone-frames, scroll-drawn process timeline, Swiper package sliders
- Mobile/tablet first: bottom dock, full-screen menu, sticky enquiry bar, safe-area aware, touch-friendly 44px+ targets
- WhatsApp/phone-only contact rule kept (no email anywhere)

## Still placeholders (unchanged from v1)
Business hours, map URL, social handles, years/events stats, package names & prices, testimonials, themed-birthday photos.
The "How it works" steps are generic copy — edit in `src/components/home/Process.tsx`.

---
## SEO, domain & app install (v2.1)

**Set the domain in ONE place:** `.env` → `VITE_SITE_URL` (canonical links, Open Graph, sitemap, structured data all follow it).
- Recommended: `https://zaharaflora.lk` — a .lk domain is the strongest local signal for Sri Lankan searches and is owned by the client, not the developer.
- Alternative (works today): `https://zahara-flora.mohamedmufassir.me` — add a CNAME `zahara-flora` → `cname.vercel-dns.com`, then add the domain in Vercel → Project → Domains.
- Once the new domain is live, in Vercel set the primary domain so `zahara-flora.vercel.app` redirects (301) to it.

**What `npm run build` now produces:** a static HTML file per page (own title, description, canonical), 12 package pages, `sitemap.xml`, `robots.txt`.
**Also included:** LocalBusiness + WebSite + FAQPage structured data, keyword-focused titles, descriptive image alt text, social share image (`public/og-image.jpg`), installable web-app manifest + icons ("Add to Home Screen").

**After launch (do these — they matter most):**
1. Google Search Console → add the domain → submit `/sitemap.xml`.
2. Create/claim a Google Business Profile (Sarikkamulla, Panadura; category "Event decorator") — biggest driver of "near me" results.
3. Put real hours, Instagram/Facebook links in `src/data/site.ts`; add them to `sameAs` in `index.html`.
