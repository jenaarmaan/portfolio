import Link from "next/link"
import type { Metadata } from "next"
import { ArrowUpRight, Sparkles } from "lucide-react"
import { operaProjects } from "@/lib/opera-projects"

export const metadata: Metadata = {
  title: "Opera | Projects & Systems",
  description:
    "An evolving collection of intelligent applications, AI-powered solutions, privacy-preserving systems and real-world platforms.",
}

function statusBadgeStyle(status: "Completed" | "In Development" | "Prototype") {
  switch (status) {
    case "Completed":
      return "bg-primary/15 text-primary border-primary/30"
    case "In Development":
      return "bg-amber-400/15 text-amber-300 border-amber-400/30"
    case "Prototype":
      return "bg-sky-400/15 text-sky-300 border-sky-400/30"
  }
}

export default function OperaPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Opera
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Projects &amp; Systems
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            An evolving collection of intelligent applications, AI-powered solutions,
            privacy-preserving systems and real-world platforms. Each project reflects
            my approach to solving practical problems through thoughtful engineering,
            scalable architecture and technology-driven innovation.
          </p>
        </div>

        {/* Projects List in Exact Sequence (01 - 16) */}
        <div className="space-y-8">
          {operaProjects.map((project) => (
            <article
              key={project.slug}
              id={project.slug}
              className={`group p-8 rounded-2xl bg-card border transition-all duration-300 ${
                project.featured
                  ? "border-primary/30 hover:border-primary/60 shadow-[0_0_30px_rgba(45,212,191,0.04)]"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex flex-col gap-6">
                {/* Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-secondary text-foreground border border-border">
                      {project.number}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border ${statusBadgeStyle(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary text-primary-foreground">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                    <span className="text-xs font-mono text-muted-foreground">
                      {project.subtitleBadge}
                    </span>
                  </div>

                  <Link
                    href={`/opera/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                  >
                    View Details
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Title & Tagline */}
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-primary/80 mb-1.5">
                    {project.category}
                  </p>
                  <Link href={`/opera/${project.slug}`} className="inline-block">
                    <h2 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.number}. {project.title}
                    </h2>
                  </Link>
                  <p className="text-sm font-medium text-foreground/80 italic">
                    {project.tagline}
                  </p>
                </div>

                {/* Overview */}
                <div className="space-y-2.5">
                  {project.overview.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-muted-foreground leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Problem / Solution / Architecture / Impact */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                  <div>
                    <h3 className="text-sm font-semibold text-primary mb-1.5">
                      Problem Statement
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-primary mb-1.5">
                      Solution
                    </h3>
                    <div className="space-y-1.5">
                      {project.solution.map((item, i) => (
                        <p
                          key={i}
                          className="text-sm text-muted-foreground leading-relaxed"
                        >
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>

                  {project.architectureFlow && (
                    <div className="md:col-span-2">
                      <h3 className="text-sm font-semibold text-primary mb-1.5">
                        Technical Architecture
                      </h3>
                      <p className="text-sm font-mono text-muted-foreground bg-secondary/40 border border-border/60 rounded-lg px-3.5 py-2.5">
                        {project.architectureFlow}
                      </p>
                    </div>
                  )}

                  {project.architectureDetails && (
                    <div className="md:col-span-2">
                      <h3 className="text-sm font-semibold text-primary mb-2">
                        Technical Architecture
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {project.architectureDetails.map((arch) => (
                          <div
                            key={arch.label}
                            className="p-3 rounded-lg bg-secondary/40 border border-border/60"
                          >
                            <p className="text-[11px] font-mono uppercase tracking-wider text-primary mb-0.5">
                              {arch.label}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {arch.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.contribution && (
                    <div className="md:col-span-2">
                      <h3 className="text-sm font-semibold text-primary mb-1.5">
                        My Contribution
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.contribution}
                      </p>
                    </div>
                  )}

                  {project.differentiators && (
                    <div className="md:col-span-2">
                      <h3 className="text-sm font-semibold text-primary mb-2">
                        {project.differentiatorsTitle ?? "Key Systems"}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {project.differentiators.map((diff) => (
                          <div
                            key={diff.title}
                            className="p-3.5 rounded-lg bg-secondary/40 border border-border/60"
                          >
                            <p className="text-xs font-semibold text-foreground mb-1">
                              {diff.title}
                            </p>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {diff.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Features */}
                  <div className="md:col-span-2">
                    <h3 className="text-sm font-semibold text-primary mb-2">
                      Key Features
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature, i) => (
                        <span
                          key={i}
                          className="text-xs px-2.5 py-1 rounded bg-primary/5 text-muted-foreground border border-border/50 font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact & Notes */}
                  <div className="md:col-span-2">
                    <h3 className="text-sm font-semibold text-primary mb-1.5">
                      Impact &amp; Highlights
                    </h3>
                    <ul className="space-y-1">
                      {project.impact.map((line, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-muted-foreground leading-relaxed"
                        >
                          • {line}
                        </li>
                      ))}
                    </ul>
                    {project.researchFoundation && (
                      <p className="text-xs text-muted-foreground mt-2.5">
                        <span className="font-semibold text-foreground">
                          Research Foundation:
                        </span>{" "}
                        {project.researchFoundation}
                      </p>
                    )}
                    {project.importantNote && (
                      <p className="text-xs text-amber-300/90 bg-amber-400/10 border border-amber-400/25 rounded-lg px-3 py-2 mt-3">
                        {project.importantNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Technology Stack Tags */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border/60">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/opera/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary hover:underline shrink-0"
                  >
                    Open Project Page
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
