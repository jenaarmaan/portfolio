import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpenCheck,
  CheckCircle2,
  FileCheck2,
  ScrollText,
  Sparkles,
} from "lucide-react"
import { cogitoHighlights, getCogitoHighlightBySlug } from "@/lib/cogito-highlights"

interface CogitoDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return cogitoHighlights.map((item) => ({
    slug: item.slug,
  }))
}

export async function generateMetadata({
  params,
}: CogitoDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const highlight = getCogitoHighlightBySlug(slug)

  if (!highlight) {
    return {
      title: "Research Record Not Found | Cogito",
    }
  }

  return {
    title: `${highlight.detailedTitle} | Cogito`,
    description: highlight.detailedSummary,
  }
}

export default async function CogitoHighlightDetailPage({
  params,
}: CogitoDetailPageProps) {
  const { slug } = await params
  const highlight = getCogitoHighlightBySlug(slug)

  if (!highlight) {
    notFound()
  }

  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/cogito"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cogito
        </Link>

        {/* Hero / Summary Card */}
        <section className="p-8 sm:p-10 rounded-2xl bg-card border border-border mb-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-primary text-primary-foreground">
                {highlight.visualVariant === "patent" ? (
                  <ScrollText className="w-3.5 h-3.5" />
                ) : (
                  <BookOpenCheck className="w-3.5 h-3.5" />
                )}
                {highlight.badgeText}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-primary px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25">
                {highlight.eyebrow}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {highlight.detailedTitle}
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-3xl mb-6">
              {highlight.detailedSummary}
            </p>

            {highlight.documentLink && (
              <Link
                href={highlight.documentLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-bold tracking-wider uppercase hover:bg-primary/90 transition-colors"
              >
                {highlight.documentLink.label}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </section>

        {/* Structured Record Metadata */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Record Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlight.metadata.map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-xl bg-card border border-border"
              >
                <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1.5">
                  {item.label}
                </p>
                <p className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Highlights */}
        <section className="mb-10 p-8 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-5">Key Highlights</h2>
          <ul className="space-y-3">
            {highlight.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Evidence & Documentation */}
        <section>
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-primary" />
            Evidence & Documentation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlight.evidence.map((ev) => (
              <div
                key={ev.title}
                className="p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <h3 className="text-base font-semibold text-foreground mb-1.5">
                  {ev.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {ev.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
