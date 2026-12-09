import fs from "fs"
import path from "path"
import puppeteer, { Browser, Page } from "puppeteer-core"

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

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

function upgradeGooglePhoto(url: string): string {
  if (url.includes("googleusercontent.com")) {
    return url.replace(/=[ws]\d+(?:-h\d+)?(?:-k-no)?$/i, "=w1200-h900-k-no")
  }
  return url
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

async function createFreshPage(browser: Browser): Promise<Page> {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 800 })
  await page.setUserAgent(
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
  )
  return page
}

async function run() {
  const args = process.argv.slice(2)
  const limitArg = args.find((a) => a.startsWith("--limit="))
  const limit = limitArg ? parseInt(limitArg.split("=")[1], 10) : 50

  if (!fs.existsSync(DATA_FILE)) {
    console.error("❌ Missing data/katraj_businesses.json")
    process.exit(1)
  }

  const businesses: any[] = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"))
  const targets = businesses.filter(
    (b) => !b.logo_url || b.logo_url.includes("unsplash.com")
  )

  console.log(`📸 Found ${targets.length} businesses using fallback/stock photos.`)
  console.log(`🚀 Processing batch of ${Math.min(limit, targets.length)} businesses via Google Maps...\n`)

  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
    ],
  })

  let page = await createFreshPage(browser)
  let updated = 0
  const batch = targets.slice(0, limit)

  for (let i = 0; i < batch.length; i++) {
    const biz = batch[i]
    const query = encodeURIComponent(`${biz.name} ${biz.locality || "Katraj"} Pune`)
    const searchUrl = `https://www.google.com/maps/search/${query}`

    // Recycle tab every 15 businesses to prevent memory bloat / detached frames
    if (i > 0 && i % 15 === 0) {
      await page.close().catch(() => {})
      page = await createFreshPage(browser)
    }

    try {
      await page.goto(searchUrl, { waitUntil: "domcontentloaded", timeout: 25000 })
      await sleep(2500)

      const foundPhotos = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"))
          .map((img) => img.getAttribute("src") || "")
          .filter(
            (src) =>
              src.includes("googleusercontent.com/p/") ||
              src.includes("googleusercontent.com/gps-cs-s/") ||
              src.includes("googleusercontent.com/grass-cs/")
          )
        return Array.from(new Set(imgs)).slice(0, 4)
      })

      if (foundPhotos.length > 0) {
        const hdPhotos = foundPhotos.map(upgradeGooglePhoto)
        biz.logo_url = hdPhotos[0]
        biz.photos = hdPhotos
        await syncToSupabase(biz.slug, biz.logo_url, biz.photos)
        updated++
        console.log(`[${i + 1}/${batch.length}] ✅ ${biz.name} -> ${hdPhotos.length} HD photo(s)`)
      } else {
        console.log(`[${i + 1}/${batch.length}] ⏭️ ${biz.name} -> no Google photo found`)
      }

      if ((i + 1) % 10 === 0) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(businesses, null, 2), "utf-8")
      }
      await sleep(1000)
    } catch (err: any) {
      const msg = err?.message || "timeout"
      console.log(`[${i + 1}/${batch.length}] ⚠️ ${biz.name}: ${msg}`)
      if (msg.includes("detached") || msg.includes("Target closed") || msg.includes("Session closed")) {
        await page.close().catch(() => {})
        page = await createFreshPage(browser)
      }
    }
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(businesses, null, 2), "utf-8")
  await browser.close()
  console.log(`\n🎉 Done! Updated ${updated} businesses with real HD Google Maps photos.`)
}

run().catch((e) => {
  console.error("Fatal:", e)
  process.exit(1)
})
