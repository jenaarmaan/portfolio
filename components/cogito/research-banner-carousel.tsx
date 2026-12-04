"use client"

import { BannerSlideshow, type BannerSlideItem } from "@/components/banner-slideshow"
import { cogitoHighlights } from "@/lib/cogito-highlights"

const cogitoSlides: BannerSlideItem[] = cogitoHighlights.map((item) => ({
  slug: item.slug,
  href: `/cogito/${item.slug}`,
  slideNumber: item.slideNumber,
  eyebrow: item.eyebrow,
  title: item.title,
  subtitle: item.subtitle,
  bannerDescription: item.bannerDescription,
  ctaLabel: item.ctaLabel,
  visualVariant: item.visualVariant,
  badgeText: item.badgeText,
  metricHighlight: item.metricHighlight,
  footerLabel: item.footerLabel,
  statusTag: item.statusTag,
}))

export function ResearchBannerCarousel() {
  return (
    <BannerSlideshow
      slides={cogitoSlides}
      ariaLabel="Research & Patent Highlights Slideshow"
      className="mb-16"
    />
  )
}
