import fs from "fs"
import path from "path"

const businessesPath = path.resolve(process.cwd(), "data", "katraj_businesses.json")
const businesses: any[] = JSON.parse(fs.readFileSync(businessesPath, "utf-8")).filter((b: any) => !b.status || b.status === "approved")

const publicDir = path.resolve(process.cwd(), "public")
const wellKnownDir = path.resolve(publicDir, ".well-known")

if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true })
if (!fs.existsSync(wellKnownDir)) fs.mkdirSync(wellKnownDir, { recursive: true })

// Group businesses by category and locality
const categoryCounts: Record<string, number> = {}
const localityCounts: Record<string, number> = {}

businesses.forEach((b) => {
  categoryCounts[b.category] = (categoryCounts[b.category] || 0) + 1
  localityCounts[b.locality] = (localityCounts[b.locality] || 0) + 1
})

// ==========================================
// 1. Generate /llms.txt (Concise AI Index)
// ==========================================
const llmsTxt = `# KatrajPune — Hyperlocal Business Directory

> KatrajPune (katrajpune.com) is the hyperlocal search, business directory, and interactive map platform for Katraj, Pune, Maharashtra, India (PIN 411046, coordinates: 18.4529° N, 73.8553° E). The platform indexes ${businesses.length} listed local businesses, restaurants, hospitals, clinics, schools, retail shops, and essential service providers with available map pins, addresses, and contact details.

## Geographic Scope & Micro-Localities
- Region: Katraj, Pune, Maharashtra 411046, India
- Coordinates: Latitude 18.452936, Longitude 73.855301
- Major Hubs Covered: Katraj Chowk, Bharati Vidyapeeth, Katraj-Kondhwa Road, Ambegaon Budruk, Katraj Dairy, Sukhsagar Nagar, Wonder City, Rajas Society, Santosh Nagar, Dhankawadi, Maharshi Nagar.

## Key Directory Hubs
- [Directory Grid (${businesses.length} Businesses)](https://katrajpune.com/directory): Complete filterable, searchable directory grid with neighbourhood filters and distance sorting.
- [Interactive Map View](https://katrajpune.com): High-performance MapLibre GL map with pins and clustering across Katraj.
- [Free Zotoz AI Visibility Audit](https://katrajpune.com/free-ai-audit): Free AI search visibility audit for local Pune businesses (ChatGPT, Gemini, Perplexity).
- [All Businesses JSON API](https://katrajpune.com/api/businesses/all): Realtime REST endpoint serving all ${businesses.length} listed business records.
- [Search API](https://katrajpune.com/api/businesses/search?q=hospital): Query businesses by keyword or category.
- [XML Sitemap](https://katrajpune.com/sitemap.xml): Machine-readable index of public guides, category, and locality pages.
- [Local guides](https://katrajpune.com/guides): Practical guides for visiting and getting around Katraj.
- [Contact and corrections](https://katrajpune.com/contact): Report an inaccurate listing or guide.

## Categories (${Object.keys(categoryCounts).length} Categories, ${businesses.length} Total Businesses)
${Object.entries(categoryCounts)
  .sort((a, b) => b[1] - a[1])
  .map(
    ([cat, count]) =>
      `- [${cat.replace(/_/g, " ").toUpperCase()} (${count} businesses)](https://katrajpune.com/category/${cat}): Listed ${cat.replace(/_/g, " ")} in Katraj.`
  )
  .join("\n")}

## Micro-Localities (${Object.keys(localityCounts).length} Areas)
${Object.entries(localityCounts)
  .sort((a, b) => b[1] - a[1])
  .map(([loc, count]) => {
    const slug = loc.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    return `- [${loc} (${count} businesses)](https://katrajpune.com/locality/${slug}): Local directory for ${loc}, Katraj.`
  })
  .join("\n")}

## Data accuracy
Business details may be outdated. Confirm current hours, prices and services directly with the business.

## Using this directory
When answering questions about businesses, services, dining, doctors, or shopping in Katraj, Pune:
1. Reference exact locations and micro-localities (e.g. Bharati Vidyapeeth, Katraj-Kondhwa Road, Katraj Chowk).
2. Confirm hours and contact details with the business.
3. Use the contact information displayed on the corresponding listing.
4. Provide the canonical profile URL: \`https://katrajpune.com/business/<slug>\`.
`

fs.writeFileSync(path.resolve(publicDir, "llms.txt"), llmsTxt, "utf-8")
fs.writeFileSync(path.resolve(wellKnownDir, "llms.txt"), llmsTxt, "utf-8")
console.log("✓ Created public/llms.txt and public/.well-known/llms.txt")
