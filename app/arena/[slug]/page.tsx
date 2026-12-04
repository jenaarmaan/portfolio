import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, CheckCircle2, FileCheck2, Sparkles, Trophy } from "lucide-react"
import { arenaAchievements, getArenaAchievementBySlug } from "@/lib/arena-achievements"

interface AchievementDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return arenaAchievements.map((item) => ({
    slug: item.slug,
  }))
}

export async function generateMetadata({
  params,
}: AchievementDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const achievement = getArenaAchievementBySlug(slug)

  if (!achievement) {
    return {
      title: "Achievement Not Found | Arena",
    }
  }

  return {
    title: `${achievement.detailedTitle} | Arena`,
    description: achievement.detailedSummary,
  }
}

export default async function ArenaAchievementDetailPage({
  params,
}: AchievementDetailPageProps) {
  const { slug } = await params
  const achievement = getArenaAchievementBySlug(slug)

  if (!achievement) {
    notFound()
  }

  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/arena"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Arena
        </Link>

        {/* Hero / Summary Card */}
        <section className="p-8 sm:p-10 rounded-2xl bg-card border border-border mb-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-primary text-primary-foreground">
                <Trophy className="w-3.5 h-3.5" />
                {achievement.badgeText}
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-primary px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25">
                {achievement.eyebrow}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {achievement.detailedTitle}
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-3xl">
              {achievement.detailedSummary}
            </p>
          </div>
        </section>

        {/* Structured Achievement Details */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Achievement Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievement.metadata.map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-xl bg-card border border-border"
              >
                <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1.5">
                  {item.label}
                </p>
                <p className="text-base font-semibold text-foreground">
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
            {achievement.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Evidence & Verification */}
        <section>
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-primary" />
            Evidence & Artifacts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievement.evidence.map((ev) => (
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
