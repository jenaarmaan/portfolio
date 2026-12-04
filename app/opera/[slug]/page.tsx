import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react"
import { operaProjects, getOperaProjectBySlug } from "@/lib/opera-projects"

interface OperaProjectDetailProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return operaProjects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: OperaProjectDetailProps): Promise<Metadata> {
  const { slug } = await params
  const project = getOperaProjectBySlug(slug)

  if (!project) {
    return {
      title: "Project Not Found | Opera",
    }
  }

  return {
    title: `${project.number}. ${project.shortTitle} | Opera`,
    description: project.tagline,
  }
}

export default async function OperaProjectDetailPage({
  params,
}: OperaProjectDetailProps) {
  const { slug } = await params
  const project = getOperaProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const currentIndex = operaProjects.findIndex((p) => p.slug === project.slug)
  const prevProject = currentIndex > 0 ? operaProjects[currentIndex - 1] : null
  const nextProject =
    currentIndex < operaProjects.length - 1
      ? operaProjects[currentIndex + 1]
      : null

  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/opera"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Opera Projects
        </Link>

        {/* Common Template Header */}
        <section className="p-8 sm:p-10 rounded-2xl bg-card border border-border mb-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-primary">
                PROJECT {project.number} / {project.shortCategory.toUpperCase()}
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                {project.status}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="w-3 h-3" />
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              {project.title}
            </h1>

            <p className="text-primary/90 font-medium text-base sm:text-lg mb-4">
              {project.tagline}
            </p>

            <p className="text-xs font-mono text-muted-foreground">
              {project.subtitleBadge} · {project.category}
            </p>
          </div>
        </section>

        {/* Overview */}
        <section className="mb-10 p-8 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-4">Overview</h2>
          <div className="space-y-3">
            {project.overview.map((para, idx) => (
              <p
                key={idx}
                className="text-muted-foreground leading-relaxed text-sm sm:text-base"
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* The Problem & The Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-8 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-bold mb-3 text-primary">The Problem</h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-bold mb-3 text-primary">The Solution</h2>
            <div className="space-y-3">
              {project.solution.map((para, idx) => (
                <p
                  key={idx}
                  className="text-muted-foreground text-sm sm:text-base leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-10 p-8 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-5">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-sm text-muted-foreground"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Differentiating Systems / Technical Focus / Assessment Parameters */}
        {project.differentiators && (
          <section className="mb-10">
            <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              {project.differentiatorsTitle ?? "Core Systems"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.differentiators.map((diff) => (
                <div
                  key={diff.title}
                  className="p-6 rounded-xl bg-card border border-border"
                >
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {diff.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* System Architecture & Technology Stack */}
        <section className="mb-10 p-8 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-primary" />
            System Architecture &amp; Technology Stack
          </h2>

          {project.architectureFlow && (
            <p className="text-sm font-mono text-foreground bg-secondary/50 border border-border rounded-lg px-4 py-3 mb-5">
              {project.architectureFlow}
            </p>
          )}

          {project.architectureDetails && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {project.architectureDetails.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-secondary/40 border border-border/70"
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm text-foreground font-medium">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* My Contribution */}
        {project.contribution && (
          <section className="mb-10 p-8 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-bold mb-3">My Contribution</h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {project.contribution}
            </p>
          </section>
        )}

        {/* Results & Recognition / Research Foundation / Important Note */}
        <section className="mb-12 p-8 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-4">Results &amp; Recognition</h2>
          <ul className="space-y-2.5">
            {project.impact.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {project.researchFoundation && (
            <div className="mt-5 pt-5 border-t border-border">
              <h3 className="text-sm font-semibold text-foreground mb-1">
                Research Foundation
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.researchFoundation}
              </p>
            </div>
          )}

          {project.importantNote && (
            <div className="mt-5 p-4 rounded-xl bg-amber-400/10 border border-amber-400/25 text-sm text-amber-200 leading-relaxed">
              {project.importantNote}
            </div>
          )}
        </section>

        {/* Sequence Navigation (01 -> 16) */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 pt-6 border-t border-border">
          {prevProject ? (
            <Link
              href={`/opera/${prevProject.slug}`}
              className="group p-4 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors flex items-center gap-3"
            >
              <ArrowLeft className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <div>
                <p className="text-xs font-mono text-muted-foreground">
                  Previous · {prevProject.number}
                </p>
                <p className="text-sm font-semibold group-hover:text-primary transition-colors">
                  {prevProject.shortTitle}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/opera/${nextProject.slug}`}
              className="group p-4 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors flex items-center justify-end gap-3 text-right"
            >
              <div>
                <p className="text-xs font-mono text-muted-foreground">
                  Next · {nextProject.number}
                </p>
                <p className="text-sm font-semibold group-hover:text-primary transition-colors">
                  {nextProject.shortTitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
