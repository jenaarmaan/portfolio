export interface AchievementMetaItem {
  label: string
  value: string
}

export interface AchievementEvidenceItem {
  title: string
  description: string
}

export interface ArenaAchievement {
  slug: string
  slideNumber: string
  eyebrow: string
  title: string
  subtitle: string
  bannerDescription: string
  ctaLabel: string
  visualVariant: "hack4hire" | "gdg-solution" | "gdg-agent" | "kodikon"
  badgeText: string
  metricHighlight: string
  detailedTitle: string
  detailedSummary: string
  metadata: AchievementMetaItem[]
  evidence: AchievementEvidenceItem[]
  highlights: string[]
}

export const arenaAchievements: ArenaAchievement[] = [
  {
    slug: "hack4hire-2026",
    slideNumber: "01",
    eyebrow: "NATIONAL LEVEL · 1ST PLACE",
    title: "HACK4HIRE 2026",
    subtitle: "24-Hour National Level Hackathon Winner",
    bannerDescription:
      "Secured 1st Place at HACK4HIRE 2026, a 24-hour national-level hackathon organized by MIT, Mysore in industry collaboration with Excelsoft Technologies.",
    ctaLabel: "EXPLORE THE WIN",
    visualVariant: "hack4hire",
    badgeText: "1ST PLACE WINNER",
    metricHighlight: "24h National Sprint",
    detailedTitle: "HACK4HIRE 2026 — 1st Place Winner",
    detailedSummary:
      "Secured 1st Place at HACK4HIRE 2026, a 24-hour national-level hackathon organized by MIT, Mysore in industry collaboration with Excelsoft Technologies, competing through innovation, problem-solving, and technology-driven development.",
    metadata: [
      { label: "Event", value: "HACK4HIRE 2026" },
      { label: "Recognition", value: "1st Place / Winner" },
      {
        label: "Organizer",
        value: "MIT, Mysore (in industry collaboration with Excelsoft Technologies)",
      },
      { label: "Competition", value: "24-hour National Level Hackathon" },
    ],
    evidence: [
      {
        title: "Official Winner Announcement",
        description: "Official announcement confirming 1st Place victory at HACK4HIRE 2026.",
      },
      {
        title: "Winner Certificate",
        description:
          "Official recognition certificate awarded by MIT, Mysore and Excelsoft Technologies.",
      },
      {
        title: "Team Photograph",
        description: "Winning moment and team photograph from the national-level finale.",
      },
      {
        title: "Project Demonstration",
        description: "Live working prototype and final pitch presented to the judging panel.",
      },
    ],
    highlights: [
      "Engineered a complete end-to-end solution within an intensive 24-hour national sprint.",
      "Evaluated on technical execution, real-world applicability, and innovative problem-solving.",
      "Outperformed competing teams from across the country to claim 1st Place overall.",
    ],
  },
  {
    slug: "gdg-build-with-ai",
    slideNumber: "02",
    eyebrow: "TOP 105 TEAMS · INDIA",
    title: "TOP 105 TEAMS ACROSS INDIA.",
    subtitle: "Google GDG Build with AI Solution Challenge",
    bannerDescription:
      "Recognized among the Top 105 teams across India in the Google GDG Build with AI Solution Challenge for developing an innovative, AI-powered solution.",
    ctaLabel: "EXPLORE THE PROJECT",
    visualVariant: "gdg-solution",
    badgeText: "TOP 105 NATIONWIDE",
    metricHighlight: "3,700+ Submissions",
    detailedTitle: "Google GDG Build with AI Solution Challenge",
    detailedSummary:
      "Recognized among the Top 105 teams across India out of 3,700+ submissions in the Google GDG Build with AI Solution Challenge for building the Unified E-Waste Management Platform (UEMP).",
    metadata: [
      { label: "Event", value: "Google GDG Build with AI Solution Challenge" },
      { label: "Recognition", value: "Top 105 Teams Across India" },
      { label: "Category", value: "AI Innovation / Solution Development" },
      { label: "Featured Solution", value: "Unified E-Waste Management Platform (UEMP)" },
    ],
    evidence: [
      {
        title: "Selection Announcement",
        description: "Official GDG Build with AI shortlist announcement for the Top 105 teams across India.",
      },
      {
        title: "Official Leaderboard",
        description: "National leaderboard placement among 3,700+ participating teams.",
      },
      {
        title: "Certificate",
        description: "Official recognition certificate for Top 105 finalist standing.",
      },
      {
        title: "Submission Link",
        description: "Submitted AI architecture powered by Google Cloud, Vertex AI, and Gemini AI.",
      },
    ],
    highlights: [
      "Built UEMP using QR-based lifecycle tracking and AI-powered e-waste classification.",
      "Connected manufacturers, consumers, recyclers, and regulators in one transparent ecosystem.",
      "Selected in the top ~3% of submissions across India for scalable social and environmental impact.",
    ],
  },
  {
    slug: "gdg-ai-agent-builder-2026",
    slideNumber: "03",
    eyebrow: "TOP 100 SUBMISSIONS",
    title: "BUILDING THE NEXT GENERATION OF AI AGENTS.",
    subtitle: "GDG AI Agent Builder Series 2026",
    bannerDescription:
      "Selected among the Top 100 submissions in the HiDevs × AI House AI Agent Builder Series 2026, recognizing innovation and practical AI agent development.",
    ctaLabel: "VIEW THE AI AGENT",
    visualVariant: "gdg-agent",
    badgeText: "TOP 100 SUBMISSIONS",
    metricHighlight: "Bengaluru · Aug 8, 2026",
    detailedTitle: "GDG AI Agent Builder Series 2026",
    detailedSummary:
      "Selected among the Top 100 submissions in the HiDevs × AI House AI Agent Builder Series 2026, recognizing innovation, architecture quality, and practical AI agent development.",
    metadata: [
      { label: "Program", value: "HiDevs × AI House AI Agent Builder Series 2026" },
      { label: "Recognition", value: "Top 100 Submissions" },
      { label: "Domain", value: "Agentic AI, AI Automation, Intelligent Agents" },
      { label: "Additional Milestone", value: "Final Hackathon in Bengaluru on 8 August 2026" },
    ],
    evidence: [
      {
        title: "Top 100 Announcement",
        description: "Official selection notice recognizing the submission among the Top 100 entries.",
      },
      {
        title: "Event Certificate",
        description: "Official program credential from the HiDevs × AI House AI Agent Builder Series 2026.",
      },
      {
        title: "Agent Demonstration",
        description: "Interactive agent workflow showcasing autonomous tool-use and task orchestration.",
      },
      {
        title: "Final Hackathon Participation Proof",
        description: "Qualification and participation milestone for the Final Hackathon in Bengaluru (8 August 2026).",
      },
    ],
    highlights: [
      "Designed an autonomous agentic workflow focused on real-world reliability and automation.",
      "Recognized for practical AI agent engineering in the HiDevs × AI House builder cohort.",
      "Qualified for the in-person Final Hackathon milestone in Bengaluru on 8 August 2026.",
    ],
  },
  {
    slug: "kodikon-4",
    slideNumber: "04",
    eyebrow: "NATIONAL HACKATHON · RUNNER-UP",
    title: "KODIKON 4.0",
    subtitle: "National Level Hackathon Recognition",
    bannerDescription:
      "Recognized among the winning teams at KodiKon 4.0, demonstrating innovation, technical execution, and collaborative problem-solving.",
    ctaLabel: "VIEW THE ACHIEVEMENT",
    visualVariant: "kodikon",
    badgeText: "1ST RUNNER-UP",
    metricHighlight: "2nd Place Overall",
    detailedTitle: "KodiKon 4.0 National Hackathon — 1st Runner-Up",
    detailedSummary:
      "Secured the 1st Runner-Up (2nd Place) position at KodiKon 4.0 National Hackathon hosted at PES University, Bangalore, building the PII Detection & Redaction Tool during an intense 24-hour engineering sprint.",
    metadata: [
      { label: "Event", value: "KodiKon 4.0 National Hackathon" },
      { label: "Recognition", value: "1st Runner-up (2nd Place)" },
      { label: "Venue", value: "PES University, Bangalore" },
      {
        label: "Project Built",
        value: "PII Detection & Redaction Tool — Privacy-Preserving PDF Redaction",
      },
    ],
    evidence: [
      {
        title: "Official Results",
        description: "Final standings confirming 1st Runner-Up placement at KodiKon 4.0.",
      },
      {
        title: "Award Certificate",
        description: "Official winner/runner-up certificate awarded by PES University.",
      },
      {
        title: "Team Photograph",
        description: "Team podium photograph from the KodiKon 4.0 closing ceremony.",
      },
      {
        title: "Project Details",
        description:
          "Technical breakdown and architecture of the PII Detection & Redaction Tool built during the 24-hour sprint.",
      },
    ],
    highlights: [
      "Built the PII Detection & Redaction Tool end-to-end under strict 24-hour national hackathon time constraints.",
      "Balanced rapid NLP privacy engineering with clean product UX and live judge demonstrations.",
      "Awarded 1st Runner-Up against competitive engineering teams from across India.",
    ],
  },
]

export function getArenaAchievementBySlug(slug: string): ArenaAchievement | undefined {
  return arenaAchievements.find((item) => item.slug === slug)
}
