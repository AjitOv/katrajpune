import Link from "next/link"
import HomeExperience from "@/components/map/HomeExperience"

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">Find local businesses in Katraj, Pune</h1>
      <HomeExperience />
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-navy">Plan a visit or an errand in Katraj</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-700">
          Use the map to find businesses nearby. In the directory, choose a landmark to sort shops and services by distance.
          Local guides cover the zoo, bus trips, and student housing.
        </p>
        <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold text-navy">
          <Link className="underline underline-offset-4" href="/directory">Search the directory</Link>
          <Link className="underline underline-offset-4" href="/guides">Read the local guides</Link>
          <Link className="underline underline-offset-4" href="/contact#report">Report a correction</Link>
        </div>
      </section>
    </>
  )
}
