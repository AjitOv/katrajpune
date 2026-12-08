import type { Metadata } from "next"
import Link from "next/link"
import { Sparkles, ArrowRight } from "lucide-react"
import DailyPulseClient from "@/components/pulse/DailyPulseClient"
import DhanDematBanner from "@/components/ads/DhanDematBanner"

export const metadata: Metadata = {
  title: "Katraj Daily Pulse — PMPML Bus Radar, Zoo Timings, Food & 24/7 Emergency",
  description:
    "Your daily utility hub for Katraj, Pune (411046): Live Rajiv Gandhi Zoo open/closed status, Katraj PMPML bus depot routes to Hinjawadi & Station, budget student mess, and 24/7 emergency numbers.",
  alternates: { canonical: "/pulse" },
  openGraph: {
    title: "Katraj Daily Pulse — Live Bus Radar, Zoo Status & Student Hub",
    description:
      "Check live Katraj Zoo timings, PMPML bus routes, top misal spots, and 24/7 emergency medicals in Katraj, Pune.",
    url: "https://katrajpune.com/pulse",
    siteName: "KatrajPune",
  },
}

export default function DailyPulsePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy via-[#162D4A] to-blue text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>दैनंदिन कट्टा • Katraj Daily Pulse</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Katraj Daily <span className="text-orange">Pulse</span> &amp; Transit Hub
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Live Katraj Zoo &amp; Dairy timings, direct PMPML bus routes from Katraj Depot, student mess &amp; misal radar, and 24/7 emergency contacts for PIN 411046.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        <DailyPulseClient />

        {/* Business Owner CTA */}
        <div className="bg-gradient-to-br from-navy via-[#162D4A] to-navy text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Own a Cafe, Mess, Pharmacy or Shop in Katraj?
            </span>
            <h2 className="text-xl sm:text-2xl font-black">
              Get Featured in Katraj Daily Pulse &amp; Map
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Connect directly with 50,000+ students and daily Katraj commuters on WhatsApp for ₹350/year.
            </p>
          </div>
          <Link
            href="/claim"
            className="shrink-0 px-6 py-3 rounded-xl bg-orange hover:bg-orange/90 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all"
          >
            <span>Claim Your Business</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <DhanDematBanner variant="horizontal" />
      </main>
    </div>
  )
}
