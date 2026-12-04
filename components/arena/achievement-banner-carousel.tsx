"use client"

import { BannerSlideshow, type BannerSlideItem } from "@/components/banner-slideshow"
import { arenaAchievements } from "@/lib/arena-achievements"

const arenaSlides: BannerSlideItem[] = arenaAchievements.map((item) => ({
  slug: item.slug,
  href: `/arena/${item.slug}`,
  slideNumber: item.slideNumber,
  eyebrow: item.eyebrow,
  title: item.title,
  subtitle: item.subtitle,
  bannerDescription: item.bannerDescription,
  ctaLabel: item.ctaLabel,
  visualVariant: item.visualVariant,
  badgeText: item.badgeText,
  metricHighlight: item.metricHighlight,
  footerLabel: item.metadata[0]?.value ?? item.title,
  statusTag: "VERIFIED",
  showLocationPin: item.visualVariant === "gdg-agent",
}))

export function AchievementBannerCarousel() {
  return (
    <BannerSlideshow
      slides={arenaSlides}
      ariaLabel="Featured Achievements Slideshow"
      className="mb-14"
    />
  )
}
