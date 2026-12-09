import fs from "fs"
import path from "path"

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local")
  if (!fs.existsSync(envPath)) return
  for (const line of fs.readFileSync(envPath, "utf-8").split("\n")) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const idx = trimmed.indexOf("=")
    if (idx === -1) continue
    const key = trimmed.slice(0, idx).trim()
    const val = trimmed.slice(idx + 1).trim().replace(/^["']|["']$/g, "")
    if (!process.env[key]) process.env[key] = val
  }
}

loadEnvLocal()

const DATA_FILE = path.join(process.cwd(), "data", "katraj_businesses.json")
const TINYFISH_API_KEY = process.env.TINYFISH_API_KEY

function upgradeGooglePhoto(url: string): string {
  if (!url) return url
  if (url.includes("googleusercontent.com")) {
    return url.replace(/=[ws]\d+(?:-h\d+)?(?:-k-no)?$/i, "=w1200-h900-k-no")
  }
  return url
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function isMatch(a: string, b: string): boolean {
  const na = normalizeName(a)
  const nb = normalizeName(b)
  if (!na || !nb) return false
  if (na === nb || na.includes(nb) || nb.includes(na)) return true
  const wordsA = new Set(na.split(" ").filter((w) => w.length > 2))
  const wordsB = new Set(nb.split(" ").filter((w) => w.length > 2))
  if (wordsA.size === 0 || wordsB.size === 0) return false
  let overlap = 0
  for (const w of Array.from(wordsA)) {
    if (wordsB.has(w)) overlap++
  }
  return overlap / Math.min(wordsA.size, wordsB.size) >= 0.7
}

async function syncToSupabase(slug: string, logoUrl: string, photos: string[]) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return

  await fetch(`${url}/rest/v1/businesses?slug=eq.${encodeURIComponent(slug)}`, {
    method: "PATCH",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ logo_url: logoUrl, photos }),
  })
}

async function callTinyFish(searchQuery: string, goal: string) {
  if (!TINYFISH_API_KEY) {
    throw new Error("❌ TINYFISH_API_KEY not found in .env.local")
  }

  const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`

  const payload = {
    url: searchUrl,
    goal,
    output_schema: {
      type: "object",
      properties: {
        results: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              photo_urls: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["name", "photo_urls"],
          },
        },
      },
      required: ["results"],
    },
    browser_profile: "stealth",
    proxy_config: {
      enabled: true,
      type: "tinyfish",
      country_code: "IN",
    },
    agent_config: {
      mode: "strict",
      max_steps: 25,
      max_duration_seconds: 120,
    },
  }

  const response = await fetch("https://agent.tinyfish.ai/v1/automation/run", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": TINYFISH_API_KEY,
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`TinyFish API (${response.status}): ${errorText}`)
  }

  const data = await response.json()
  return data?.result?.results || data?.data?.results || []
}

async function run() {
  const args = process.argv.slice(2)
  const limitArg = args.find((a) => a.startsWith("--limit="))
  const limit = limitArg ? parseInt(limitArg.split("=")[1], 10) : 10
  const isSingle = args.includes("--single")

  if (!fs.existsSync(DATA_FILE)) {
    console.error("❌ Missing data/katraj_businesses.json")
    process.exit(1)
  }

  const businesses: any[] = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"))
  const targets = businesses.filter(
    (b) => !b.logo_url || b.logo_url.includes("unsplash.com")
  )

  console.log(`📸 ${targets.length} businesses currently using stock/fallback photos.`)

  let totalUpdated = 0

  if (isSingle) {
    const batch = targets.slice(0, limit)
    console.log(`🐟 [TinyFish Single Mode] Fetching HD photos for ${batch.length} businesses...\n`)

    for (let i = 0; i < batch.length; i++) {
      const biz = batch[i]
      try {
        const results = await callTinyFish(
          `${biz.name} ${biz.locality || "Katraj"} Pune`,
          `Open the Google Maps listing for "${biz.name}" in Katraj, Pune and extract up to 4 real photo URLs (googleusercontent.com) from the listing.`
        )
        const match = results.find((r: any) => r.photo_urls?.length > 0)
        if (match) {
          const hdPhotos = match.photo_urls
            .filter((u: string) => u.includes("googleusercontent.com"))
            .map(upgradeGooglePhoto)
            .slice(0, 4)

          if (hdPhotos.length > 0) {
            biz.logo_url = hdPhotos[0]
            biz.photos = hdPhotos
            await syncToSupabase(biz.slug, biz.logo_url, biz.photos)
            fs.writeFileSync(DATA_FILE, JSON.stringify(businesses, null, 2), "utf-8")
            totalUpdated++
            console.log(`[${i + 1}/${batch.length}] ✅ ${biz.name} -> ${hdPhotos.length} HD photo(s)`)
            continue
          }
        }
        console.log(`[${i + 1}/${batch.length}] ⏭️ ${biz.name} -> no Google photo found`)
      } catch (err: any) {
        console.log(`[${i + 1}/${batch.length}] ⚠️ ${biz.name}: ${err?.message || err}`)
      }
    }
  } else {
    // Group targets by (category + locality) so 1 TinyFish call updates 10-20 businesses at once
    const groups = new Map<string, { category: string; locality: string; items: any[] }>()
    for (const b of targets) {
      const cat = (b.category || "shopping").replace(/_/g, " ")
      const loc = b.locality || "Katraj"
      const key = `${cat}::${loc}`
      if (!groups.has(key)) groups.set(key, { category: cat, locality: loc, items: [] })
      groups.get(key)!.items.push(b)
    }

    const groupList = Array.from(groups.values())
      .sort((a, b) => b.items.length - a.items.length)
      .slice(0, limit)

    console.log(`🐟 [TinyFish Batch Mode] Running ${groupList.length} category+locality scans (zero local Chrome needed)...\n`)

    for (let i = 0; i < groupList.length; i++) {
      const g = groupList[i]
      const query = `${g.category} in ${g.locality} Katraj Pune`
      console.log(`[${i + 1}/${groupList.length}] 🔍 Scanning "${query}" (${g.items.length} pending)...`)

      try {
        const results = await callTinyFish(
          query,
          `Scroll through the Google Maps results list for "${query}" and extract up to 20 businesses with their exact name and thumbnail/photo URLs (googleusercontent.com).`
        )

        let groupHits = 0
        for (const biz of g.items) {
          const match = results.find(
            (r: any) => r.name && r.photo_urls?.length > 0 && isMatch(biz.name, r.name)
          )
          if (match) {
            const hdPhotos = match.photo_urls
              .filter((u: string) => u.includes("googleusercontent.com"))
              .map(upgradeGooglePhoto)
              .slice(0, 4)

            if (hdPhotos.length > 0) {
              biz.logo_url = hdPhotos[0]
              biz.photos = hdPhotos
              await syncToSupabase(biz.slug, biz.logo_url, biz.photos)
              groupHits++
              totalUpdated++
            }
          }
        }

        if (groupHits > 0) {
          fs.writeFileSync(DATA_FILE, JSON.stringify(businesses, null, 2), "utf-8")
        }
        console.log(`   ✅ Matched & updated ${groupHits} business(es) with HD Google photos.`)
      } catch (err: any) {
        console.log(`   ⚠️ TinyFish error: ${err?.message || err}`)
      }
    }
  }

  console.log(`\n🎉 Done! Updated ${totalUpdated} businesses with real HD Google Maps photos.`)
}

run().catch((e) => {
  console.error("Fatal:", e)
  process.exit(1)
})
