import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About KatrajPune",
  description: "How KatrajPune maintains its neighbourhood guides and business listings, and how to report a correction.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About KatrajPune", url: "/about" },
}

export default function About() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-8 px-4 py-12 text-navy sm:px-6">
      <header className="space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">About KatrajPune</h1>
        <p className="leading-relaxed text-gray-700">
          KatrajPune is a directory, map and collection of local guides for Katraj and nearby Pune neighbourhoods.
        </p>
      </header>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">How the directory works</h2>
        <p className="leading-relaxed text-gray-700">
          Directory records include basic details from publicly listed information and business submissions. Hours, contacts and map pins can change. Confirm details with the business before visiting. Distance estimates use map coordinates and measure the straight line from your selected landmark.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">How we maintain the guides</h2>
        <p className="leading-relaxed text-gray-700">
          Guide pages show their update dates and link to primary sources for published local facts. For changing details, such as ticket prices and bus departures, check the operator links in the guide before you travel.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Updates from readers and businesses</h2>
        <p className="leading-relaxed text-gray-700">
          <Link className="font-semibold underline" href="/contact#report">Report a correction</Link> if a listed contact, address or guide detail needs updating. Owners can <Link className="underline" href="/claim">claim their business</Link> or <Link className="underline" href="/add-business">submit a listing</Link>. Paid listing services cover profile features and placement.
        </p>
      </section>
    </main>
  )
}
