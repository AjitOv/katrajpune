import type { Metadata } from "next"
import Link from "next/link"
import { getWhatsAppUrl, SITE_CONFIG } from "@/lib/config"

export const metadata: Metadata = {
  title: "Contact KatrajPune",
  description: "Send a directory correction, guide update, or listing question to KatrajPune support.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage({ searchParams }: { searchParams: { listing?: string } }) {
  const slug = searchParams.listing
  const listingUrl = typeof slug === "string" && /^[a-z0-9-]{1,200}$/.test(slug)
    ? `https://katrajpune.com/business/${slug}`
    : ""
  const supportUrl = getWhatsAppUrl("Hello KatrajPune, I have a question about the directory.")
  const correctionUrl = getWhatsAppUrl(
    `Hello KatrajPune, I'd like to report a correction.\nPage: ${listingUrl}\nSuggested change: `
  )

  return (
    <main className="mx-auto w-full max-w-4xl space-y-8 px-4 py-12 text-navy sm:px-6">
      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Contact KatrajPune</h1>
        <p className="max-w-xl text-gray-600">
          Contact support about a listing, suggest an update to a local guide, or report an incorrect map pin.
        </p>
      </header>
      <section id="report" className="space-y-4 rounded-2xl border border-navy/10 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold">Report a correction</h2>
        <p className="text-sm leading-relaxed text-gray-600">
          Include the listing or guide link, the detail that needs updating, and a public source if you have one.
          For a map pin, include the correct address or a pin link.
        </p>
        {listingUrl && <p className="break-all text-sm text-gray-600">Reporting {listingUrl}</p>}
        <a className="inline-block rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white" href={correctionUrl}>
          Open correction message in WhatsApp
        </a>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Listing and account questions</h2>
        <p className="text-sm leading-relaxed text-gray-600">
          Contact us on <a className="font-semibold underline" href={supportUrl}>WhatsApp at {SITE_CONFIG.support.displayPhone}</a>.
          Business owners can also <Link className="font-semibold underline" href="/claim">claim an existing listing</Link>.
        </p>
      </section>
    </main>
  )
}
