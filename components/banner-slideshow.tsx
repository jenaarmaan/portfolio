"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Trophy,
  Sparkles,
  Bot,
  Award,
  Layers,
  MapPin,
  ScrollText,
  BookOpenCheck,
} from "lucide-react"

export type BannerVisualVariant =
  | "hack4hire"
  | "gdg-solution"
  | "gdg-agent"
  | "kodikon"
  | "patent"
  | "ieee-paper"

export interface BannerSlideItem {
  slug: string
  href: string
  slideNumber: string
  eyebrow: string
  title: string
  subtitle: string
  bannerDescription: string
  ctaLabel: string
  visualVariant: BannerVisualVariant
  badgeText: string
  metricHighlight: string
  footerLabel: string
  statusTag?: string
  showLocationPin?: boolean
}

const AUTOPLAY_INTERVAL_MS = 5500

const slideThemes: Record<
  BannerVisualVariant,
  {
    bgGradient: string
    accentGlow: string
    eyebrowStyle: string
    ctaStyle: string
    stripeColor: string
    badgeBg: string
  }
> = {
  hack4hire: {
    bgGradient: "from-[#0b1318] via-[#0e161d] to-[#0a0f14]",
    accentGlow: "bg-primary/20",
    eyebrowStyle: "text-primary bg-primary/10 border-primary/30",
    ctaStyle:
      "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_24px_rgba(45,212,191,0.28)]",
    stripeColor: "bg-primary/30",
    badgeBg: "border-primary/35 bg-primary/10 text-primary",
  },
  "gdg-solution": {
    bgGradient: "from-[#0b121c] via-[#0d1624] to-[#0a0f17]",
    accentGlow: "bg-sky-400/20",
    eyebrowStyle: "text-sky-300 bg-sky-400/10 border-sky-400/30",
    ctaStyle:
      "bg-gradient-to-r from-teal-400 to-sky-400 text-slate-950 hover:opacity-95 shadow-[0_0_24px_rgba(56,189,248,0.25)]",
    stripeColor: "bg-sky-400/25",
    badgeBg: "border-sky-400/35 bg-sky-400/10 text-sky-300",
  },
  "gdg-agent": {
    bgGradient: "from-[#10101c] via-[#131426] to-[#0b0c14]",
    accentGlow: "bg-indigo-400/20",
    eyebrowStyle: "text-indigo-300 bg-indigo-400/10 border-indigo-400/30",
    ctaStyle:
      "bg-gradient-to-r from-primary to-indigo-400 text-slate-950 hover:opacity-95 shadow-[0_0_24px_rgba(129,140,248,0.25)]",
    stripeColor: "bg-indigo-400/25",
    badgeBg: "border-indigo-400/35 bg-indigo-400/10 text-indigo-300",
  },
  kodikon: {
    bgGradient: "from-[#14110b] via-[#17130c] to-[#0d0d12]",
    accentGlow: "bg-amber-400/20",
    eyebrowStyle: "text-amber-300 bg-amber-400/10 border-amber-400/30",
    ctaStyle:
      "bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 hover:opacity-95 shadow-[0_0_24px_rgba(251,191,36,0.24)]",
    stripeColor: "bg-amber-400/25",
    badgeBg: "border-amber-400/35 bg-amber-400/10 text-amber-300",
  },
  patent: {
    bgGradient: "from-[#091514] via-[#0d1c1a] to-[#090e12]",
    accentGlow: "bg-emerald-400/20",
    eyebrowStyle: "text-emerald-300 bg-emerald-400/10 border-emerald-400/30",
    ctaStyle:
      "bg-gradient-to-r from-emerald-400 to-teal-300 text-slate-950 hover:opacity-95 shadow-[0_0_24px_rgba(52,211,153,0.25)]",
    stripeColor: "bg-emerald-400/25",
    badgeBg: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
  },
  "ieee-paper": {
    bgGradient: "from-[#0b1220] via-[#0f192d] to-[#0a0f18]",
    accentGlow: "bg-cyan-400/20",
    eyebrowStyle: "text-cyan-300 bg-cyan-400/10 border-cyan-400/30",
    ctaStyle:
      "bg-gradient-to-r from-cyan-400 to-blue-400 text-slate-950 hover:opacity-95 shadow-[0_0_24px_rgba(34,211,238,0.25)]",
    stripeColor: "bg-cyan-400/25",
    badgeBg: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
  },
}

function SlideVisualPanel({ slide }: { slide: BannerSlideItem }) {
  const theme = slideThemes[slide.visualVariant]

  const renderIcon = () => {
    switch (slide.visualVariant) {
      case "hack4hire":
        return <Trophy className="w-8 h-8 text-primary" />
      case "gdg-solution":
        return <Layers className="w-8 h-8 text-sky-300" />
      case "gdg-agent":
        return <Bot className="w-8 h-8 text-indigo-300" />
      case "kodikon":
        return <Award className="w-8 h-8 text-amber-300" />
      case "patent":
        return <ScrollText className="w-8 h-8 text-emerald-300" />
      case "ieee-paper":
        return <BookOpenCheck className="w-8 h-8 text-cyan-300" />
    }
  }

  return (
    <div className="hidden lg:flex items-center justify-center relative w-[300px] xl:w-[340px] shrink-0">
      {/* Diagonal geometric ribbons behind card */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden rounded-xl">
        <div
          className={`w-16 h-64 -rotate-12 ${theme.stripeColor} blur-[1px] opacity-40 translate-x-6`}
        />
        <div className="w-4 h-64 -rotate-12 bg-white/10 opacity-40 -translate-x-8" />
      </div>

      {/* Framed showcase visual card */}
      <div className="relative z-10 w-full rounded-xl border border-white/10 bg-black/55 backdrop-blur-md p-5 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${theme.badgeBg}`}
          >
            <Sparkles className="w-3 h-3" />
            {slide.badgeText}
          </span>
          <span className="text-xs font-mono text-muted-foreground">
            #{slide.slideNumber}
          </span>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            {renderIcon()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Highlight
            </p>
            <p className="text-sm font-semibold text-foreground truncate">
              {slide.metricHighlight}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 truncate">
            {slide.showLocationPin && (
              <MapPin className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
            )}
            <span className="truncate">{slide.footerLabel}</span>
          </span>
          <span className="font-mono text-[11px] text-white/70 shrink-0 ml-2">
            {slide.statusTag ?? "VERIFIED"}
          </span>
        </div>
      </div>
    </div>
  )
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    transition: {
      duration: 0.28,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
}

interface BannerSlideshowProps {
  slides: BannerSlideItem[]
  ariaLabel: string
  className?: string
}

export function BannerSlideshow({
  slides,
  ariaLabel,
  className = "mb-14",
}: BannerSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isHovered, setIsHovered] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const totalSlides = slides.length
  const currentSlide = slides[currentIndex]
  const theme = slideThemes[currentSlide.visualVariant]

  const goToSlide = useCallback(
    (nextIndex: number, explicitDirection?: number) => {
      const normalized = (nextIndex + totalSlides) % totalSlides
      if (normalized === currentIndex) return
      const dir =
        explicitDirection !== undefined
          ? explicitDirection
          : normalized > currentIndex
            ? 1
            : -1
      setDirection(dir)
      setCurrentIndex(normalized)
    },
    [currentIndex, totalSlides]
  )

  const goPrev = useCallback(() => {
    goToSlide(currentIndex - 1, -1)
  }, [currentIndex, goToSlide])

  const goNext = useCallback(() => {
    goToSlide(currentIndex + 1, 1)
  }, [currentIndex, goToSlide])

  // Auto-advance slideshow; pause while mouse is hovering over the banner
  useEffect(() => {
    if (isHovered || totalSlides <= 1) return
    const timer = window.setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % totalSlides)
    }, AUTOPLAY_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [isHovered, totalSlides])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      goNext()
    }
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    touchStartX.current = null
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) goPrev()
      else goNext()
    }
  }

  return (
    <section
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`group relative rounded-2xl border border-border overflow-hidden bg-card shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${className}`}
    >
      <div
        className={`relative bg-gradient-to-r ${theme.bgGradient} transition-colors duration-700`}
      >
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Ambient glow */}
        <div
          className={`absolute -top-24 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-50 pointer-events-none transition-colors duration-700 ${theme.accentGlow}`}
        />

        {/* Slide viewport */}
        <div className="relative min-h-[270px] sm:min-h-[250px] px-6 sm:px-12 lg:px-14 pt-8 pb-14 flex items-center">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={currentSlide.slug}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
            >
              {/* Left Banner Content */}
              <div className="flex-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider uppercase border ${theme.eyebrowStyle}`}
                  >
                    {currentSlide.eyebrow}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-extrabold tracking-tight text-foreground leading-tight mb-1.5">
                  {currentSlide.title}
                </h2>

                <p className="text-sm sm:text-base font-medium text-primary/90 mb-2.5">
                  {currentSlide.subtitle}
                </p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5 max-w-xl line-clamp-2 sm:line-clamp-none">
                  {currentSlide.bannerDescription}
                </p>

                <div className="flex items-center gap-4">
                  <Link
                    href={currentSlide.href}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${theme.ctaStyle}`}
                  >
                    {currentSlide.ctaLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Visual Card */}
              <SlideVisualPanel slide={currentSlide} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Arrow — hidden by default, shown only when mouse hovers over the section */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className={`absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-background/80 backdrop-blur-md border border-white/15 text-foreground shadow-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 cursor-pointer ${
            isHovered
              ? "opacity-100 translate-x-0 pointer-events-auto"
              : "opacity-0 -translate-x-1 pointer-events-none"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow — hidden by default, shown only when mouse hovers over the section */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className={`absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-background/80 backdrop-blur-md border border-white/15 text-foreground shadow-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 cursor-pointer ${
            isHovered
              ? "opacity-100 translate-x-0 pointer-events-auto"
              : "opacity-0 translate-x-1 pointer-events-none"
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Pagination Dots — always visible to indicate slide count and active position */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5"
          role="tablist"
          aria-label="Slide indicators"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex
            return (
              <button
                key={slide.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                onClick={() => goToSlide(idx)}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] scale-110"
                    : "bg-white/30 hover:bg-white/60"
                }`}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
