import type { Business } from "@/types/business"
import { upgradeBusinessImageUrl } from "@/lib/images"

export type DirectoryListing = Pick<Business, "slug" | "name" | "category" | "locality" | "address" | "phone" | "description" | "latitude" | "longitude"> & { photo: string | null }

export function directoryListing(b: Business): DirectoryListing {
  const { slug, name, category, locality, address, phone, description, latitude, longitude } = b
  const rawPhoto = slug === "katraj-dairy-katraj-dairy" ? "/images/katraj-dairy-2012.jpg" : b.photos?.[0] || b.logo_url
  return {
    slug,
    name,
    category,
    locality,
    address,
    phone,
    description,
    latitude,
    longitude,
    photo: rawPhoto === "/images/katraj-dairy-2012.jpg" ? rawPhoto : upgradeBusinessImageUrl(rawPhoto, category),
  }
}

export function mapQuery(b: Pick<Business, "name" | "address" | "locality">) {
  return encodeURIComponent([b.name, b.address, b.locality, "Pune"].filter(Boolean).join(", "))
}

export function matchesDirectory(b: Pick<DirectoryListing, "name" | "category" | "locality" | "address" | "description">, search: string, category: string, locality: string) {
  const query = search.trim().toLowerCase()
  return (category === "all" || category === b.category) && (locality === "all" || locality === b.locality)
    && (!query || [b.name, b.category, b.locality, b.address, b.description].some(value => value?.toLowerCase().includes(query)))
}

export function directoryFilters(params: { get(name: string): string | null }) {
  const filters = new URLSearchParams()
  for (const key of ["search", "category", "locality", "landmark"]) {
    const value = params.get(key) || (key === "search" ? params.get("q") : null)
    if (value) filters.set(key, value)
  }
  return filters.size ? `?${filters}` : ""
}

export function updateDirectoryUrl(values: Record<string, string | null>) {
  const url = new URL(window.location.href)
  for (const [key, value] of Object.entries(values)) {
    if (value && value !== "all") url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  if ("search" in values) url.searchParams.delete("q")
  window.history.replaceState(null, "", url)
}
