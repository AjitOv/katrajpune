"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { DirectoryListing, directoryFilters, matchesDirectory, mapQuery, updateDirectoryUrl } from "@/lib/directory"
import ListingPhoto from "./ListingPhoto"
import { BUSINESS_CATEGORIES } from "@/lib/maplibre"
import { MapPin } from "lucide-react"

interface DirectoryGridProps {
  businesses: DirectoryListing[]
  onViewOnMap?: (business: DirectoryListing) => void
}

const LANDMARKS = {
  zoo: { name: "Katraj Zoo", latitude: 18.4529061, longitude: 73.8611752 },
  campus: { name: "Bharati Vidyapeeth campus", latitude: 18.4591509, longitude: 73.8551725 },
  dairy: { name: "Katraj Dairy", latitude: 18.454124, longitude: 73.858071 },
} as const

type LandmarkKey = keyof typeof LANDMARKS

function distanceFromLandmark(business: DirectoryListing, landmark: (typeof LANDMARKS)[LandmarkKey]) {
  const { latitude, longitude } = business
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)
    || Math.abs(latitude) > 90 || Math.abs(longitude) > 180
    || (latitude === 0 && longitude === 0)) return undefined

  const radians = Math.PI / 180
  const latitudeDelta = (latitude - landmark.latitude) * radians
  const longitudeDelta = (longitude - landmark.longitude) * radians
  const a = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(landmark.latitude * radians) * Math.cos(latitude * radians) * Math.sin(longitudeDelta / 2) ** 2

  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(a, 1)))
}

const CATEGORY_EMOJIS: Record<string, string> = {
  all: "🏙️",
  shopping: "🛒",
  restaurants: "🍴",
  healthcare: "🏥",
  education: "🎓",
  home_services: "🔧",
  automotive: "🚗",
  fitness: "💪",
  professional_services: "💼",
}

export default function DirectoryGrid({ businesses, onViewOnMap }: DirectoryGridProps) {
  const params = useSearchParams()
  const filterSuffix = directoryFilters(params)
  const searchQuery = params.get("search") ?? params.get("q") ?? ""
  const selectedCategory = params.get("category") || "all"
  const selectedLocality = params.get("locality") || "all"
  const key = params.get("landmark")
  const landmarkKey = key && Object.prototype.hasOwnProperty.call(LANDMARKS, key) ? key as LandmarkKey : ""
  const landmark = landmarkKey ? LANDMARKS[landmarkKey] : undefined
  const [visibleCount, setVisibleCount] = useState(24)
  const setSearchQuery = (search: string) => updateDirectoryUrl({ search })
  const setSelectedCategory = (category: string) => updateDirectoryUrl({ category })
  const setSelectedLocality = (locality: string) => updateDirectoryUrl({ locality })
  const setLandmarkKey = (landmark: string) => updateDirectoryUrl({ landmark })
  const reset = () => {
    updateDirectoryUrl({ search: null, category: null, locality: null, landmark: null })
    setVisibleCount(24)
  }

  // Unique localities list
  const localities = useMemo(() => {
    const set = new Set<string>()
    for (const b of businesses) {
      if (b.locality) set.add(b.locality)
    }
    return Array.from(set).sort()
  }, [businesses])

  const distances = useMemo(() => {
    const result = new Map<string, number>()
    if (landmark) {
      for (const business of businesses) {
        const distance = distanceFromLandmark(business, landmark)
        if (distance !== undefined) result.set(business.slug, distance)
      }
    }
    return result
  }, [businesses, landmark])

  // Filter and sort businesses
  const filteredBusinesses = useMemo(() => {
    return businesses
      .filter(b => matchesDirectory(b, searchQuery, selectedCategory, selectedLocality))
      .sort((a, b) => {
        if (landmark) {
          const aDistance = distances.get(a.slug) ?? Infinity
          const bDistance = distances.get(b.slug) ?? Infinity
          return aDistance === bDistance ? a.name.localeCompare(b.name) : aDistance - bDistance
        }
        return a.name.localeCompare(b.name)
      })
  }, [businesses, searchQuery, selectedCategory, selectedLocality, landmark, distances])

  const visibleBusinesses = useMemo(() => {
    return filteredBusinesses.slice(0, visibleCount)
  }, [filteredBusinesses, visibleCount])

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 24)
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Search & Filter Controls */}
      <div className="bg-white rounded-2xl shadow-sm border border-navy/10 p-4 sm:p-6 mb-8 space-y-4">
        {/* Top search & sorting bar */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              🔍
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setVisibleCount(24)
              }}
              placeholder="Try biryani, dental, or Ambegaon"
              aria-label="Search Katraj businesses"
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-gray-50 border border-gray-200 text-navy text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-navy focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                aria-label="Clear search"
                onClick={() => { setSearchQuery(""); setVisibleCount(24) }}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-navy text-sm"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Locality Dropdown */}
            <select
              value={selectedLocality}
              onChange={(e) => {
                setSelectedLocality(e.target.value)
                setVisibleCount(24)
              }}
              aria-label="Filter by locality in Katraj"
              className="px-3.5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-navy cursor-pointer"
            >
              <option value="all">📍 All Localities ({localities.length})</option>
              {localities.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-amber-200 bg-amber-50 p-3 sm:px-4">
          <label htmlFor="directory-landmark" className="flex items-center gap-2 text-sm font-semibold text-navy">
            <MapPin aria-hidden="true" className="h-4 w-4" />
            Nearest to
          </label>
          <select
            id="directory-landmark"
            value={landmarkKey}
            onChange={(e) => {
              setLandmarkKey(e.target.value as LandmarkKey | "")
              setVisibleCount(24)
            }}
            aria-describedby="distance-help"
            className="max-w-full rounded-lg border border-navy/20 bg-white px-3 py-2 text-sm text-navy"
          >
            <option value="">Choose a landmark</option>
            {Object.entries(LANDMARKS).map(([key, point]) => (
              <option key={key} value={key}>{point.name}</option>
            ))}
          </select>
          <p id="distance-help" className="text-xs text-gray-700">Distances are estimates from directory map pins. Walking routes may be longer.</p>
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          <button
            aria-pressed={selectedCategory === "all"}
            onClick={() => {
              setSelectedCategory("all")
              setVisibleCount(24)
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === "all"
                ? "bg-navy text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <span>🏙️</span>
            <span>All Categories ({businesses.length})</span>
          </button>
          {BUSINESS_CATEGORIES.filter(cat => cat.value !== "all").map((cat) => (
            <button
              aria-pressed={selectedCategory === cat.value}
              key={cat.value}
              onClick={() => {
                setSelectedCategory(cat.value)
                setVisibleCount(24)
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat.value
                  ? "bg-navy text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span>{CATEGORY_EMOJIS[cat.value]}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Result summary */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
          <span aria-live="polite">
            Showing <strong className="text-navy">{visibleBusinesses.length}</strong> of{" "}
            <strong className="text-navy">{filteredBusinesses.length}</strong> matching businesses in Katraj
          </span>
          {(searchQuery || selectedCategory !== "all" || selectedLocality !== "all" || landmark) && (
            <button
              onClick={reset}
              className="text-orange font-bold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Directory Grid */}
      {visibleBusinesses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-navy/10 p-12 text-center my-8">
          <span className="text-5xl mb-4 block">🔍</span>
          <h3 className="text-lg font-bold text-navy mb-1">No businesses found</h3>
          <p className="text-sm text-gray-500 mb-4">
            Try adjusting your search terms, locality, or category filter.
          </p>
          <button
            onClick={reset}
            className="px-4 py-2 bg-navy text-white text-sm font-semibold rounded-xl hover:bg-blue transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleBusinesses.map((biz) => {
            const distance = distances.get(biz.slug)
            const mapParams = new URLSearchParams(params.toString())
            mapParams.set("view", "map")
            mapParams.set("focus", biz.slug)
            mapParams.set("lat", String(biz.latitude))
            mapParams.set("lng", String(biz.longitude))
            return <article key={biz.slug} className="flex flex-col overflow-hidden rounded-xl border border-navy/15 bg-white">
              {biz.photo && <ListingPhoto src={biz.photo} name={biz.name} category={biz.category} className="h-40 w-full object-cover" />}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">{biz.category.replace(/_/g, " ")}</p>
                <h2 className="mt-2 text-lg font-bold leading-tight text-navy">
                  <Link prefetch={false} className="hover:underline" href={`/business/${biz.slug}${filterSuffix}`}>{biz.name}</Link>
                </h2>
                {landmark && <p className="mt-2 text-sm font-semibold text-navy">{distance === undefined ? "Distance unavailable" : `${distance.toFixed(1)} km from ${landmark.name}`}</p>}
                <p className="mb-4 mt-2 text-sm leading-relaxed text-gray-600">{biz.address && biz.address !== biz.name ? biz.address : biz.locality}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 border-t border-gray-200 pt-1 text-sm font-semibold text-navy">
                  <a className="py-3 underline" href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery(biz)}`}>Directions</a>
                  {biz.phone && <a className="py-3 underline" href={`tel:${biz.phone}`}>Call</a>}
                  {onViewOnMap
                    ? <button className="py-3 underline" onClick={() => onViewOnMap(biz)}>View on map</button>
                    : <Link prefetch={false} className="py-3 underline" href={`/?${mapParams}`}>View on map</Link>}
                </div>
              </div>
            </article>
          })}
        </div>
      )}

      {/* Load More Button */}
      {visibleBusinesses.length < filteredBusinesses.length && (
        <div className="mt-10 text-center">
          <button
            onClick={handleLoadMore}
            className="px-8 py-3.5 bg-navy hover:bg-blue text-white text-sm font-bold rounded-2xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Load More Businesses ({filteredBusinesses.length - visibleBusinesses.length} remaining)
          </button>
        </div>
      )}
    </div>
  )
}

