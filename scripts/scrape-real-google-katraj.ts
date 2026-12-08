import fs from "fs"
import path from "path"
import puppeteer from "puppeteer-core"

interface RealBusiness {
  slug: string
  name: string
  description: string | null
  category: "shopping" | "restaurants" | "healthcare" | "education" | "home_services" | "automotive" | "fitness" | "professional_services"
  locality: string
  address: string
  phone: string | null
  whatsapp: string | null
  email: string | null
  website: string | null
  logo_url: string | null
  photos: string[]
  rating: number | null
  reviews_count: number
  latitude: number
  longitude: number
  opening_hours: Record<string, string> | null
  location_verified: boolean
  geocoding_source: string
  status: "approved"
}

const SEARCH_QUERIES = [
  { query: "restaurants in Katraj Pune", category: "restaurants" },
  { query: "cafes in Katraj Pune", category: "restaurants" },
  { query: "bakeries and sweets in Katraj Pune", category: "restaurants" },
  { query: "misal and snacks in Katraj Pune", category: "restaurants" },
  { query: "fast food in Bharati Vidyapeeth Katraj", category: "restaurants" },
  { query: "family restaurants in Katraj Pune", category: "restaurants" },
  { query: "hospitals in Katraj Pune", category: "healthcare" },
  { query: "clinics in Katraj Pune", category: "healthcare" },
  { query: "dental clinics in Katraj Pune", category: "healthcare" },
  { query: "pathology labs in Katraj Pune", category: "healthcare" },
  { query: "medical stores pharmacy in Katraj Pune", category: "healthcare" },
  { query: "supermarkets in Katraj Pune", category: "shopping" },
  { query: "kirana grocery stores in Katraj Pune", category: "shopping" },
  { query: "clothing and garments in Katraj Pune", category: "shopping" },
  { query: "electronics and mobile shops in Katraj Pune", category: "shopping" },
  { query: "jewellers in Katraj Pune", category: "shopping" },
  { query: "footwear shops in Katraj Pune", category: "shopping" },
  { query: "schools in Katraj Pune", category: "education" },
  { query: "coaching classes in Katraj Pune", category: "education" },
  { query: "junior colleges in Katraj Pune", category: "education" },
  { query: "institutes in Bharati Vidyapeeth Katraj", category: "education" },
  { query: "gym and fitness in Katraj Pune", category: "fitness" },
  { query: "crossfit and health club in Katraj Pune", category: "fitness" },
  { query: "car repair and service in Katraj Pune", category: "automotive" },
  { query: "two wheeler bike garage in Katraj Pune", category: "automotive" },
  { query: "tyre shops and wheel alignment in Katraj Pune", category: "automotive" },
  { query: "salons and beauty parlour in Katraj Pune", category: "home_services" },
  { query: "hardware and electrical stores in Katraj Pune", category: "home_services" },
  { query: "plumbing and sanitary shops in Katraj Pune", category: "home_services" },
  { query: "real estate property consultants in Katraj Pune", category: "professional_services" },
  { query: "advocates and legal services in Katraj Pune", category: "professional_services" },
  { query: "ca and tax consultants in Katraj Pune", category: "professional_services" },
  { query: "shops in Katraj Chowk Pune", category: "shopping" },
  { query: "shops in Bharati Vidyapeeth Katraj Pune", category: "shopping" },
  { query: "shops in Ambegaon Katraj Pune", category: "shopping" },
  { query: "shops in Sukhsagar Nagar Katraj Pune", category: "shopping" },
  { query: "shops in Katraj Kondhwa Road Pune", category: "shopping" },
  { query: "shops in Wonder City Katraj Pune", category: "shopping" },
  { query: "shops in Katraj Dairy Pune", category: "shopping" },
]

const LOCALITIES = [
  "Bharati Vidyapeeth",
  "Katraj Chowk",
  "Katraj Dairy",
  "Ambegaon Budruk",
  "Sukhsagar Nagar",
  "Santosh Nagar",
  "Katraj-Kondhwa Road",
  "Wonder City",
  "Rajas Society",
  "Katraj Bus Stand",
]

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim()
}

function detectLocality(address: string, name: string): string {
  const combined = `${name} ${address}`.toLowerCase()
  for (const loc of LOCALITIES) {
    if (combined.includes(loc.toLowerCase())) return loc
  }
  if (combined.includes("vidyapeeth") || combined.includes("bvdu") || combined.includes("bharti")) {
    return "Bharati Vidyapeeth"
  }
  if (combined.includes("dairy") || combined.includes("dudh")) {
    return "Katraj Dairy"
  }
  if (combined.includes("ambegaon")) {
    return "Ambegaon Budruk"
  }
  if (combined.includes("kondhwa")) {
    return "Katraj-Kondhwa Road"
  }
  if (combined.includes("sukhsagar")) {
    return "Sukhsagar Nagar"
  }
  if (combined.includes("santosh")) {
    return "Santosh Nagar"
  }
  if (combined.includes("rajas")) {
    return "Rajas Society"
  }
  if (combined.includes("wonder")) {
    return "Wonder City"
  }
  return "Katraj"
}

function cleanAddress(raw: string): string {
  return raw
    .replace(/[\uE000-\uF8FF]/g, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[·]/g, " ")
    .replace(/\s+/g, " ")
    .trim()

}

async function scrapeGoogleQuery(page: any, query: string): Promise<any[]> {
  const url = `https://www.google.com/maps/search/${encodeURIComponent(query)}/@18.4593,73.8456,14z`
  console.log(`\n🔍 Searching Google Maps: "${query}"`)
  try {
    await page.goto(url, { waitUntil: "networkidle2", timeout: 25000 })
    await new Promise((r) => setTimeout(r, 1800))

    // Scroll 5 times to load ~40-60 results per query
    for (let i = 0; i < 5; i++) {
      await page.evaluate(() => {
        const feed = document.querySelector('div[role="feed"]')
        if (feed) feed.scrollTop += 2500
      })
      await new Promise((r) => setTimeout(r, 1200))
    }

    const items = await page.evaluate(() => {
      const list: any[] = []
      const elements = document.querySelectorAll('div[role="feed"] > div > div[jsaction]')

      for (const el of Array.from(elements)) {
        const link = el.querySelector('a.hfpxzc') || el.querySelector('a[href*="/maps/place/"]')
        if (!link) continue

        const name = link.getAttribute("aria-label")?.trim()
        const href = link.getAttribute("href") || ""

        // Extract exact coordinates from href
        const latMatch = href.match(/!3d(-?\d+\.\d+)/)
        const lngMatch = href.match(/!4d(-?\d+\.\d+)/)
        const lat = latMatch ? parseFloat(latMatch[1]) : null
        const lng = lngMatch ? parseFloat(lngMatch[1]) : null

        // Extract star rating
        const ratingEl = el.querySelector('span[role="img"]')
        const ratingText = ratingEl ? ratingEl.getAttribute("aria-label") : ""
        const ratingMatch = ratingText ? ratingText.match(/(\d+\.?\d*)\s*stars?/) : null
        const rating = ratingMatch ? parseFloat(ratingMatch[1]) : null

        // Extract reviews count
        const reviewsMatch = el.textContent?.match(/\((\d+[\d,]*)\)/)
        const reviews_count = reviewsMatch ? parseInt(reviewsMatch[1].replace(/,/g, ""), 10) : null

        // Extract real photo from googleusercontent
        const img = el.querySelector('img[src*="googleusercontent"]') || el.querySelector("img")
        const photo_url = img ? img.getAttribute("src") : null

        // Extract text and address snippet
        const rawText = (el as HTMLElement).innerText || ""
        const lines = rawText.split("\n").map((l) => l.trim()).filter(Boolean)

        let address = ""
        for (const line of lines) {
          if (
            line.includes("Rd") ||
            line.includes("Road") ||
            line.includes("Katraj") ||
            line.includes("Nagar") ||
            line.includes("Chowk") ||
            line.includes("Society") ||
            line.includes("Pune") ||
            line.includes("Gate") ||
            line.includes("Vidyapeeth") ||
            line.includes("Lane") ||
            line.includes("Sector")
          ) {
            address = line
            break
          }
        }
        if (!address && lines.length > 2) address = lines[2]

        // Extract phone number if present in text
        const phoneMatch = rawText.match(/(\+?91[\s-]?)?[6789]\d{4}[\s-]?\d{5}/) || rawText.match(/0\d{2,4}[\s-]?\d{6,8}/)
        const phone = phoneMatch ? phoneMatch[0].trim() : null

        if (name && !name.includes("Results for") && !name.includes("Directions")) {
          list.push({
            name,
            latitude: lat,
            longitude: lng,
            rating,
            reviews_count,
            photo_url,
            address,
            phone,
          })
        }
      }
      return list
    })

    console.log(`   ✓ Found ${items.length} listings`)
    return items
  } catch (err: any) {
    console.error(`   ✕ Error querying "${query}":`, err.message)
    return []
  }
}

async function main() {
  console.log("=========================================================")
  console.log("🚀 SCRAPING 100% REAL GOOGLE MAPS DATA FOR KATRAJ, PUNE")
  console.log("   Extracting authentic names, coordinates, ratings & photos")
  console.log("=========================================================")

  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--lang=en-US,en", "--window-size=1280,900"],
  })

  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })

  const uniqueBusinesses: RealBusiness[] = []
  const seenSlugs = new Set<string>()

  for (const { query, category } of SEARCH_QUERIES) {
    const rawItems = await scrapeGoogleQuery(page, query)

    for (const item of rawItems) {
      if (!item.name) continue

      const baseSlug = slugify(item.name)
      if (seenSlugs.has(baseSlug)) continue

      const locality = detectLocality(item.address || "", item.name)
      const address = cleanAddress(item.address || "")

      const lat = item.latitude
      const lng = item.longitude
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < 18.42 || lat > 18.49 || lng < 73.82 || lng > 73.88) continue
      seenSlugs.add(baseSlug)

      const rating = typeof item.rating === "number" ? item.rating : null
      const reviews_count = item.reviews_count ?? 0
      let phone = item.phone || null
      if (phone) {
        const digits = phone.replace(/\D/g, "")
        if (digits.length === 10) {
          phone = `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
        } else if (digits.length === 12 && digits.startsWith("91")) {
          phone = `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`
        }
      }

      uniqueBusinesses.push({
        slug: `${baseSlug}-${slugify(locality)}`,
        name: item.name,
        description: null,
        category: category as any,
        locality,
        address,
        phone,
        whatsapp: null,
        email: null,
        website: null,
        logo_url: null,
        photos: [],
        rating,
        reviews_count,
        latitude: lat,
        longitude: lng,
        opening_hours: null,
        location_verified: false,
        geocoding_source: "google_maps_live",
        status: "approved",
      })
    }
  }

  await browser.close()

  console.log(`\n=========================================================`)
  console.log(`✅ SCRAPED ${uniqueBusinesses.length} UNIQUE REAL GOOGLE MAPS BUSINESSES IN KATRAJ!`)
  console.log(`=========================================================`)

  // Save to JSON
  const dataDir = path.resolve(process.cwd(), "data")
  const jsonPath = path.join(dataDir, "katraj_businesses.json")
  fs.writeFileSync(jsonPath, JSON.stringify(uniqueBusinesses, null, 2), "utf-8")
  console.log(`💾 Saved REAL JSON: ${jsonPath}`)

  // Save to CSV
  const csvPath = path.join(dataDir, "katraj_businesses.csv")
  const csvHeaders = ["name", "category", "locality", "address", "whatsapp", "phone", "latitude", "longitude", "rating", "reviews_count", "photo_url"]
  const csvRows = [csvHeaders.join(",")]
  for (const b of uniqueBusinesses) {
    const row = [
      `"${b.name.replace(/"/g, '""')}"`,
      `"${b.category}"`,
      `"${b.locality}"`,
      `"${b.address.replace(/"/g, '""')}"`,
      `"${b.whatsapp ?? ""}"`,
      `"${b.phone ?? ""}"`,
      b.latitude,
      b.longitude,
      b.rating,
      b.reviews_count,
      `"${b.logo_url ?? ""}"`,
    ]
    csvRows.push(row.join(","))
  }
  fs.writeFileSync(csvPath, csvRows.join("\n"), "utf-8")
  console.log(`💾 Saved REAL CSV:  ${csvPath}`)

  // Save to SQL Seed File
  const sqlPath = path.resolve(process.cwd(), "database", "seed_1000_businesses.sql")
  let sqlContent = `-- REAL Katraj, Pune Businesses Seed File (Direct from Google Maps)
-- Generated live from Google Maps
-- Run this directly in your Supabase SQL Editor

ALTER TABLE businesses 
  ADD COLUMN IF NOT EXISTS rating NUMERIC(2, 1),
  ADD COLUMN IF NOT EXISTS reviews_count INT DEFAULT 0;

`
  const BATCH_SIZE = 50
  for (let i = 0; i < uniqueBusinesses.length; i += BATCH_SIZE) {
    const batch = uniqueBusinesses.slice(i, i + BATCH_SIZE)
    sqlContent += `INSERT INTO businesses (
  slug, name, description, category, locality, address, phone,
  whatsapp, email, website, logo_url, photos, opening_hours,
  location_verified, geocoding_source, location, latitude, longitude,
  rating, reviews_count, status
) VALUES\n`

    const values = batch.map((b) => {
      const escape = (str: string | null) => (str ? `'${str.replace(/'/g, "''")}'` : "NULL")
      const photosArray = "ARRAY[]::text[]"
      const hoursJson = "NULL"
      const geom = `ST_SetSRID(ST_MakePoint(${b.longitude}, ${b.latitude}), 4326)::geography`
      return `  (${escape(b.slug)}, ${escape(b.name)}, ${escape(b.description)}, ${escape(b.category)}, ${escape(b.locality)}, ${escape(b.address)}, ${escape(b.phone)}, ${escape(b.whatsapp)}, ${escape(b.email)}, ${escape(b.website)}, ${escape(b.logo_url)}, ${photosArray}, ${hoursJson}, false, 'google_maps_live', ${geom}, ${b.latitude}, ${b.longitude}, ${b.rating}, ${b.reviews_count}, 'approved')`
    })

    sqlContent += values.join(",\n") + "\nON CONFLICT (slug) DO NOTHING;\n\n"
  }

  fs.writeFileSync(sqlPath, sqlContent, "utf-8")
  console.log(`💾 Saved REAL SQL:  ${sqlPath}`)
  console.log("🎉 Complete! Restart or reload to view real Katraj businesses.")
}

main().catch((err) => {
  console.error("Fatal error:", err)
  process.exit(1)
})

