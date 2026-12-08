import { MetadataRoute } from "next"
import { getAllApprovedBusinesses } from "@/lib/data/businesses"
import { CATEGORY_LABELS } from "@/types/business"
import { SITE_URL, localities, localitySlug } from "@/lib/seo"
import { KATRAJ_GUIDES } from "@/lib/guides/data"

import { reviewedListings } from "@/lib/data/reviewed"

export const revalidate = 3600
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const businesses = await getAllApprovedBusinesses()
  const paths = [
    "",
    "/directory",
    "/pulse",
    "/browse",
    "/about",
    "/privacy",
    "/terms",
    "/contact",
    "/guides",
    "/free-ai-audit",
    "/add-business",
    "/claim",
    ...businesses.filter(b => reviewedListings[b.slug]).map(b => `/business/${b.slug}`),
    ...KATRAJ_GUIDES.map((g) => `/guides/${g.slug}`),
    ...Object.keys(CATEGORY_LABELS)
      .filter((cat) => businesses.some((b) => b.category === cat))
      .map((cat) => `/category/${cat}`),
    ...localities(businesses).map((label) => `/locality/${localitySlug(label)}`),
  ]
  return Array.from(new Set(paths)).map((path) => ({
    url: SITE_URL + path,
    lastModified: KATRAJ_GUIDES.find((guide) => path === `/guides/${guide.slug}`)?.updatedDate,
  }))
}
