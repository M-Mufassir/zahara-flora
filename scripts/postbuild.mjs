// Runs after `vite build`: writes a static, SEO-ready HTML file per route
// (correct <title>, description, canonical, Open Graph) plus sitemap.xml and robots.txt.
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const dist = path.join(root, "dist")
const cfg = JSON.parse(fs.readFileSync(path.join(root, "seo.config.json"), "utf8"))
const envFile = fs.existsSync(path.join(root, ".env")) ? fs.readFileSync(path.join(root, ".env"), "utf8") : ""
const fromFile = envFile.match(/^VITE_SITE_URL=(.+)$/m)?.[1]?.trim()
const SITE = (process.env.VITE_SITE_URL || fromFile || "https://zaharaflora.lk").replace(/\/$/, "")

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8")

// Package routes — read ids/names from the data file (plain text parse, no TS runtime needed).
const pkgSrc = fs.readFileSync(path.join(root, "src/data/packages.ts"), "utf8")
const pkgs = [...pkgSrc.matchAll(/id:\s*"([a-z0-9-]+)",\s*\n\s*name:\s*"([^"]+)"/g)].map((m) => ({ id: m[1], name: m[2] }))

const pages = Object.entries(cfg.routes).map(([route, v]) => ({ route, ...v }))
for (const p of pkgs) {
  pages.push({
    route: `/packages/${p.id}`,
    title: `${p.name} — Decoration Package | Zahara Flora Panadura`,
    description: `${p.name}: a wedding / event decoration package by Zahara Flora in Panadura, Sri Lanka. Tailored to your venue — enquire on WhatsApp.`,
  })
}

function render(html, { route, title, description }) {
  const url = `${SITE}${route}`
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/<noscript>[\s\S]*?<h1>[\s\S]*?<\/h1>/, `<noscript><h1>${esc(title)}</h1><p>${esc(description)}</p>`)
}

// The root page also gets the site-wide values (already correct in the template).
for (const page of pages) {
  const out = page.route === "/" ? path.join(dist, "index.html") : path.join(dist, page.route, "index.html")
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, render(template, page))
}

const today = new Date().toISOString().slice(0, 10)
const prio = (r) => (r === "/" ? "1.0" : ["/gallery", "/packages", "/styling-services", "/contact"].includes(r) ? "0.9" : r === "/about" ? "0.7" : "0.6")
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p.route === "/" ? "/" : p.route}</loc><lastmod>${today}</lastmod><changefreq>${p.route.startsWith("/packages/") ? "monthly" : "weekly"}</changefreq><priority>${prio(p.route)}</priority></url>`).join("\n")}
</urlset>
`
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap)
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`postbuild: ${pages.length} pages, sitemap + robots written for ${SITE}`)
