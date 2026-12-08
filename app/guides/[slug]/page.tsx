import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { KATRAJ_GUIDES } from "@/lib/guides/data"
import { jsonLd, SITE_URL } from "@/lib/seo"

export function generateStaticParams() {
  return KATRAJ_GUIDES.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = KATRAJ_GUIDES.find((item) => item.slug === params.slug)
  if (!guide) return {}
  const url = `/guides/${guide.slug}`
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { title: guide.title, description: guide.description, url, type: "article" },
  }
}

export default function GuideDetailPage({ params }: { params: { slug: string } }) {
  const guide = KATRAJ_GUIDES.find((item) => item.slug === params.slug)
  if (!guide) notFound()

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedDate,
    dateModified: guide.updatedDate,
    author: { "@type": "Organization", name: "KatrajPune", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    citation: guide.sources?.map(({ url }) => url),
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 text-navy sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article) }} />
      <article className="space-y-8">
        <header className="space-y-4 border-b border-navy/10 pb-6">
          <Link href="/guides" className="text-sm font-semibold underline underline-offset-4">← Local guides</Link>
          <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">{guide.title}</h1>
          <p className="text-base leading-relaxed text-gray-700">{guide.description}</p>
          <p className="text-sm text-gray-600">
            By KatrajPune · Updated <time dateTime={guide.updatedDate}>{new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(guide.updatedDate))}</time>
          </p>
        </header>
        <div
          className="space-y-4 leading-relaxed text-gray-700 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5"
          dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
        />
        {guide.sources && (
          <section className="space-y-3 rounded-xl border border-navy/10 bg-white p-5">
            <h2 className="text-base font-bold">Sources</h2>
            <ul className="space-y-2 text-sm">
              {guide.sources.map(({ url, label }) => (
                <li key={url}><a href={url} className="underline underline-offset-4">{label}</a></li>
              ))}
            </ul>
          </section>
        )}
        <p className="border-t border-navy/10 pt-4 text-sm">
          <Link href="/contact#report" className="font-semibold underline underline-offset-4">Suggest a correction to this guide</Link>
        </p>
      </article>
    </main>
  )
}
