export const CATEGORY_FALLBACK_PHOTOS: Record<string, string> = {
  restaurants:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80",
  healthcare:
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80",
  shopping:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80",
  education:
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80",
  fitness:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80",
  automotive:
    "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80",
  home_services:
    "https://images.unsplash.com/photo-1581578731548-c6464f3c3885?w=800&auto=format&fit=crop&q=80",
  professional_services:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80",
}

const DEFAULT_FALLBACK_PHOTO =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80"

export function getCategoryFallbackPhoto(category?: string | null): string {
  if (!category) return DEFAULT_FALLBACK_PHOTO
  return CATEGORY_FALLBACK_PHOTOS[category] || DEFAULT_FALLBACK_PHOTO
}

/**
 * Upgrade tiny Google Maps thumbnails (=w86-h86-k-no) to crisp =w800-h600-k-no
 * and fall back to a reliable category image if missing.
 */
export function upgradeBusinessImageUrl(
  url?: string | null,
  category?: string | null
): string {
  if (!url || !url.trim()) {
    return getCategoryFallbackPhoto(category)
  }
  if (url.includes("googleusercontent.com")) {
    return url.replace(/=[ws]\d+(?:-h\d+)?(?:-k-no)?$/i, "=w800-h600-k-no")
  }
  return url
}
