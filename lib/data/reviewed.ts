import type { Business } from "@/types/business"

type ReviewedListing = {
  source: string
  sourceLabel: string
  checked: string
  details: Pick<Business, "address" | "locality" | "phone" | "description" | "website">
}

export const reviewedListings: Partial<Record<string, ReviewedListing>> = {
  "giva-silver-gold-jewellery-store-ambegaon-high-street-ambegaon-budruk": {
    source: "https://www.giva.co/pages/store-locator/jewellery-shops-in-pune",
    sourceLabel: "GIVA Pune store locator",
    checked: "2026-12-08",
    details: {
      address: "Shop 07, MBM Orbit, Survey 41, opposite D-Mart, Mumbai–Pune Bypass Road, Ambegaon Budruk, Pune 411046",
      locality: "Ambegaon Budruk", phone: "+919606997252",
      website: "https://www.giva.co/pages/store-locator/jewellery-shops-in-pune",
      description: "Looking for GIVA near the Ambegaon D-Mart? Select “Ambegaon HS” in GIVA’s Pune store locator. The branch lists 9 am to 9 pm. Call the shop before travelling for a particular ring size, repair or exchange.",
    },
  },
  "sctrs-pune-institute-of-computer-technology-katraj-chowk": {
    source: "https://admissions.pict.edu/life_at_pict/",
    sourceLabel: "PICT admissions and campus information",
    checked: "2026-12-08",
    details: {
      address: "Survey 27, near Trimurti Chowk, Dhankawadi, Pune 411043",
      locality: "Dhankawadi", phone: "+912024371101", website: "https://pict.edu/",
      description: "For a campus visit, use Trimurti Chowk in Dhankawadi as your landmark. Before making a trip for admission or a hostel enquiry, use the institute’s admissions page to find the course, fee schedule or hostel contact you need.",
    },
  },
}
