import { jsonLd, localitySlug } from "@/lib/seo"
import { getBusinessBySlug, getAllApprovedBusinesses } from "@/lib/data/businesses"
import { Business } from "@/types/business"
import { notFound } from "next/navigation"
import Link from "next/link"
import ListingPhoto from "@/components/directory/ListingPhoto"
import { directoryFilters, directoryListing, mapQuery } from "@/lib/directory"
import { reviewedListings } from "@/lib/data/reviewed"

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const business = await getBusinessBySlug(params.slug)

  if (!business) {
    return { title: "Business Not Found — KatrajPune" }
  }

  const title = `${business.name} in ${business.locality || "Katraj"}, Pune`
  const description = business.description
    ? `${business.name} — ${business.category.replace("_", " ")} in ${business.locality}, Katraj, Pune. ${business.description}`
    : `Find ${business.name}, a ${business.category.replace("_", " ")} business in ${business.locality}, Katraj, Pune.`

  return {
    title,
    robots: { index: !!reviewedListings[business.slug], follow: true },
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://katrajpune.com/business/${params.slug}`,
      siteName: "KatrajPune",
      images: business.photos && business.photos.length > 0 ? [business.photos[0]] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: business.photos && business.photos.length > 0 ? [business.photos[0]] : undefined,
    },
    alternates: {
      canonical: `https://katrajpune.com/business/${params.slug}`,
    },
    other: {
      "geo.region": "IN-MH",
      "geo.placename": `${business.locality || "Katraj"}, Pune, Maharashtra, India`,

    },
  }
}

export default async function BusinessProfilePage({
  params, searchParams,
}: {
  params: { slug: string }
  searchParams: Record<string, string | string[] | undefined>
}) {
  const business = await getBusinessBySlug(params.slug)

  if (!business) {
    notFound()
  }

  const categoryLabel = business.category.replace(/_/g, " ")
  const review = reviewedListings[business.slug]
  const place = mapQuery(business)
  const filterSuffix = directoryFilters({ get: key => typeof searchParams[key] === "string" ? searchParams[key] as string : null })
  const openingHours = (business.opening_hours as Record<string, string> | null) || {}
  const currentDay = new Date()
    .toLocaleDateString("en-US", { weekday: "short", timeZone: "Asia/Kolkata" })
    .toLowerCase() as string


  const heroImage = directoryListing(business).photo
  const schemaType = getSchemaType(business.category)
  const whatsappUrl = business.whatsapp
    ? `https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}`
    : null

  // Fetch related/nearby businesses for internal linking (SEO crawl graph & topical authority)
  const allBusinesses = await getAllApprovedBusinesses()
  const relatedBusinesses = allBusinesses
    .filter(
      (b) =>
        b.slug !== business.slug &&
        (b.locality === business.locality || b.category === business.category)
    )
    .slice(0, 4)

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": schemaType,
        "@id": `https://katrajpune.com/business/${business.slug}#business`,
        name: business.name,
        description: business.description || `${business.name} in ${business.locality || "Katraj"}, Pune`,
        image: heroImage,
        url: `https://katrajpune.com/business/${business.slug}`,
        telephone: business.phone || business.whatsapp || undefined,
        sameAs: whatsappUrl ? [whatsappUrl] : undefined,
        mainEntityOfPage: `https://katrajpune.com/business/${business.slug}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address || undefined,
          addressLocality: business.locality || "Katraj",
          addressRegion: "Maharashtra",
          postalCode: business.address?.match(/\b4\d{5}\b/)?.[0] || undefined,
          addressCountry: "IN",
        },
        geo: business.location_verified ? {
          "@type": "GeoCoordinates",
          latitude: business.latitude,
          longitude: business.longitude,
        } : undefined,
        hasMap: `https://www.google.com/maps/search/?api=1&query=${place}`,
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: business.locality || "Katraj",
          },
          {
            "@type": "City",
            name: "Pune",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://katrajpune.com/business/${business.slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://katrajpune.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Directory",
            item: "https://katrajpune.com/directory",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: categoryLabel,
            item: `https://katrajpune.com/category/${business.category}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: business.name,
            item: `https://katrajpune.com/business/${business.slug}`,
          },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      {/* JSON-LD structured data for SEO, GEO & AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(jsonLdGraph) }}
      />

      <div className="max-w-4xl mx-auto pt-6 pb-12 px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-navy/50 mb-6 flex-wrap">
          <a href="/" className="hover:text-navy transition-colors">KatrajPune</a>
          <span>/</span>
          <Link href={`/directory${filterSuffix}`} className="hover:text-navy transition-colors">{filterSuffix ? "Directory results" : "Directory"}</Link>
          <span>/</span>
          <a href={`/category/${business.category}`} className="hover:text-navy transition-colors">{categoryLabel}</a>
          <span>/</span>
          <span className="text-navy font-semibold">{business.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column: Business details card */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-navy/10 overflow-hidden">
              {heroImage && <ListingPhoto src={heroImage} name={business.name} category={business.category} className="max-h-72 w-full object-cover" />}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h1 className="text-2xl font-bold text-navy leading-tight">{business.name}</h1>

                </div>
                {business.locality && (
                  <p className="text-blue-600 font-medium text-sm mb-2">{business.locality}, Katraj, Pune</p>
                )}
                {business.rating && (
                  <div className="flex items-center gap-2 mb-4">
                    <span className="flex items-center gap-1 bg-amber-50 text-amber-800 font-bold px-2.5 py-1 rounded-lg text-sm border border-amber-200">
                      ★ {business.rating.toFixed(1)}
                    </span>
                    {business.reviews_count ? (
                      <span className="text-sm text-gray-500">
                        ({business.reviews_count} Google reviews)
                      </span>
                    ) : null}
                  </div>
                )}
                {business.description && (
                  <p className="text-gray-700 leading-relaxed mb-6">{business.description}</p>
                )}

                {review && <p className="mb-6 text-sm text-gray-600">Details checked <time dateTime={review.checked}>{review.checked}</time> against the <a href={review.source} className="underline">{review.sourceLabel}</a>.</p>}
                {/* Contact info */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      📍
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy">Address</p>
                      <p className="text-gray-600 text-sm">{business.address}</p>
                    </div>
                  </div>
                  {business.phone && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        📞
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">Phone</p>
                        <p className="text-gray-600 text-sm">{business.phone}</p>
                      </div>
                    </div>
                  )}
                  {business.whatsapp && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                        💬
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">WhatsApp</p>
                        <p className="text-gray-600 text-sm">{business.whatsapp}</p>
                      </div>
                    </div>
                  )}
                  {business.email && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        ✉️
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">Email</p>
                        <p className="text-gray-600 text-sm">{business.email}</p>
                      </div>
                    </div>
                  )}
                  {business.website && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        🌐
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">Website</p>
                        <a
                          href={business.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 text-sm hover:underline"
                        >
                          {business.website}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Opening hours */}
                {openingHours && Object.keys(openingHours).length > 0 && (
                  <div className="pt-6 border-t border-navy/5">
                    <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-4">Opening Hours</h3>
                    <div className="space-y-2">
                      {Object.entries(openingHours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between text-sm">
                          <span className={`
                            font-medium capitalize ${day === currentDay ? "text-navy" : "text-gray-600"}
                          `}>
                            {day.charAt(0).toUpperCase() + day.slice(1)}
                          </span>
                          <span className="text-gray-600">{hours === "closed" ? "Closed" : hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="bg-white rounded-2xl shadow-sm border border-navy/10 p-6">
              <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-4">Contact & Directions</h3>
              <div className="space-y-3">
                {business.phone && (
                  <a
                    href={`tel:${business.phone}`}
                    className="flex items-center gap-3 w-full px-4 py-3 bg-navy text-white text-sm font-medium rounded-xl text-center hover:bg-blue transition-colors"
                  >
                    📞 Call Now
                  </a>
                )}
                {business.whatsapp && (
                  <a
                    href={`https://wa.me/${business.whatsapp.replace(/\+/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full px-4 py-3 bg-green-500 text-white text-sm font-medium rounded-xl text-center hover:bg-green-600 transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                )}
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${place}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full px-4 py-3 bg-orange text-white text-sm font-medium rounded-xl text-center hover:bg-orange/90 transition-colors"
                >
                  🗺️ Get Directions
                </a>
                <a
                  href={`/?focus=${business.slug}&lat=${business.latitude}&lng=${business.longitude}`}
                  className="flex items-center gap-3 w-full px-4 py-3 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 transition-colors"
                >
                  📍 View on Map
                </a>
              </div>
            </div>

            {/* Photos */}
            {business.photos && business.photos.length > 1 && (
              <div className="bg-white rounded-2xl shadow-sm border border-navy/10 p-6">
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-4">Photos</h3>
                <div className="grid grid-cols-3 gap-3">
                  {business.photos.filter(photo => photo !== heroImage).map((photo: string, i: number) => (
                    <img
                      key={i}
                      loading="lazy"
                      src={photo}
                      alt={business.name}
                      className="w-full h-32 object-cover rounded-xl"
                    />
                  ))}
                </div>
              </div>
            )}

            <section className="bg-white rounded-2xl border border-navy/10 p-6 space-y-2">
              <h2 className="text-base font-bold text-navy">About this listing</h2>
              <p className="text-sm text-gray-600">
                Directory details may come from public business records or be supplied by the business. Confirm hours, contact details and availability with the business.
              </p>
              <Link
                href={`/contact?${new URLSearchParams({ listing: business.slug })}#report`}
                className="inline-block text-sm font-semibold text-navy underline"
              >
                Report a listing correction
              </Link>
            </section>
          </div>

          {/* Right column: mini map + quick facts */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-navy/10 overflow-hidden h-fit">
              <div className="relative h-52 overflow-hidden bg-gray-100">
                <iframe
                  title={`Map location of ${business.name}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${place}&zoom=15&output=embed`}
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-2">Location</h3>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${place}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-4 py-2 bg-blue-50 text-blue-600 text-sm font-medium rounded-xl text-center hover:bg-blue-100 transition-colors"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>


            <Link href={`/claim?slug=${business.slug}`} className="block px-4 py-3 text-sm text-navy underline">Business owner? Claim this listing</Link>
          </div>
        </div>

        {/* SEO & GEO Cross-Linking: Nearby & Similar Businesses in Katraj */}
        {relatedBusinesses.length > 0 && (
          <div className="mt-10 pt-8 border-t border-navy/10">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div>
                <h3 className="text-lg font-bold text-navy">
                  More {categoryLabel} &amp; Nearby in {business.locality || "Katraj"}
                </h3>
                <p className="text-xs text-gray-500">
                  Listings in the same locality or business category.
                </p>
              </div>
              <Link
                href={`/locality/${localitySlug(business.locality || "Katraj")}`}
                className="text-xs font-bold text-orange hover:underline"
              >
                View all in {business.locality || "Katraj"} →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedBusinesses.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/business/${rel.slug}`}
                  className="group bg-white rounded-xl border border-navy/10 p-4 hover:border-orange/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      {rel.category.replace(/_/g, " ")}
                    </span>
                    <h4 className="font-bold text-navy text-sm mt-1 group-hover:text-orange transition-colors line-clamp-1">
                      {rel.name}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      📍 {rel.locality || "Katraj"}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-navy/5 flex items-center justify-between text-xs">
                    <span className="text-gray-600">View details</span>
                    <span className="text-orange font-bold group-hover:translate-x-0.5 transition-transform">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

function getSchemaType(category: string): string {
  switch (category) {
    case "restaurants":
      return "Restaurant"
    case "healthcare":
      return "MedicalBusiness"
    case "education":
      return "EducationalOrganization"
    case "shopping":
      return "Store"
    case "fitness":
      return "ExerciseGym"
    case "automotive":
      return "AutoRepair"
    case "home_services":
      return "HomeAndConstructionBusiness"
    case "professional_services":
      return "ProfessionalService"
    default:
      return "LocalBusiness"
  }
}
