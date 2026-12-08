import type { Metadata } from "next"
import Link from "next/link"
import { getAllApprovedBusinesses } from "@/lib/data/businesses"
import DirectoryGrid from "@/components/directory/DirectoryGrid"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Katraj Business Directory",
  description: "Find shops and services across Katraj and nearby Pune neighbourhoods. Filter by category or compare distances from a local landmark.",
  alternates: { canonical: "/directory" },
  openGraph: { title: "Katraj Business Directory", url: "/directory" },
}

export default async function DirectoryPage({ searchParams }: { searchParams: { search?: string; q?: string } }) {
  const businesses = await getAllApprovedBusinesses()

  return (
    <main className="min-h-screen bg-background">
      <header className="bg-navy px-4 py-10 text-white sm:px-6 sm:py-14">
        <div className="mx-auto max-w-7xl lg:px-2">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Katraj Business Directory</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-200 sm:text-base">
            Browse {businesses.length.toLocaleString("en-IN")} listings across Katraj and nearby neighbourhoods. Filter by category and area, or choose a landmark to see which businesses are closest.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link className="underline underline-offset-4" href="/browse">Browse the full list</Link>
            <Link className="underline underline-offset-4" href="/guides">Read the Katraj guides</Link>
            <Link className="underline underline-offset-4" href="/contact#report">Report a correction</Link>
          </div>
        </div>
      </header>
      <DirectoryGrid businesses={businesses} initialQuery={searchParams.search || searchParams.q || ""} />
    </main>
  )
}
