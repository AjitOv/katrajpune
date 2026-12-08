import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { KATRAJ_GUIDES } from "@/lib/guides/data"

export const metadata: Metadata = {
  title: "Katraj Local Guides",
  description: "Practical guides for visiting Katraj Zoo, taking the bus, finding student housing and exploring Katraj’s heritage.",
  alternates: { canonical: "/guides" },
  openGraph: { title: "Katraj Local Guides", url: "/guides" },
}

export default function GuidesDirectoryPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-12 text-navy sm:px-6">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-black tracking-tight sm:text-5xl">Katraj Local Guides</h1>
        <p className="max-w-xl text-base leading-relaxed text-gray-600">
          Plan a visit, work out a bus trip, explore Katraj’s history, or check what to ask before renting a room.
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {KATRAJ_GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-navy/10 bg-white p-5 transition-colors hover:border-navy/40 hover:bg-amber-50/50 sm:p-6"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">{guide.category}</p>
                <h2 className="text-lg font-bold group-hover:underline">{guide.title}</h2>
                <p className="text-sm leading-relaxed text-gray-600">{guide.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
