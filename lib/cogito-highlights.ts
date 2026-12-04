export interface CogitoMetaItem {
  label: string
  value: string
}

export interface CogitoEvidenceItem {
  title: string
  description: string
}

export interface CogitoHighlight {
  slug: string
  slideNumber: string
  eyebrow: string
  title: string
  subtitle: string
  bannerDescription: string
  ctaLabel: string
  visualVariant: "patent" | "ieee-paper"
  badgeText: string
  metricHighlight: string
  footerLabel: string
  statusTag: string
  detailedTitle: string
  detailedSummary: string
  documentLink?: {
    label: string
    href: string
  }
  metadata: CogitoMetaItem[]
  evidence: CogitoEvidenceItem[]
  highlights: string[]
}

export const cogitoHighlights: CogitoHighlight[] = [
  {
    slug: "uemp-patent",
    slideNumber: "01",
    eyebrow: "INTELLECTUAL PROPERTY · PUBLISHED",
    title: "INNOVATION THAT MATTERS.",
    subtitle:
      "Published Patent Application – AI-Powered Unified Platform for Sustainable E-Waste Management (UEMP)",
    bannerDescription:
      "Developed an AI-powered sustainable e-waste management platform designed to address electronic waste through technology-driven lifecycle tracking, collection, and sustainability solutions.",
    ctaLabel: "DISCOVER THE INNOVATION",
    visualVariant: "patent",
    badgeText: "PUBLISHED PATENT APP",
    metricHighlight: "Indian Patent Act, 1970",
    footerLabel: "Complete Specification (Form 2)",
    statusTag: "Patent Published",
    detailedTitle:
      "AI-Powered Unified Platform for Sustainable E-Waste Management",
    detailedSummary:
      "Published patent application (Complete Specification, Form 2 under The Patent Act, 1970 & The Patents Rules, 2003) for the Unified E-Waste Management Platform (UEMP) — a unified digital infrastructure connecting manufacturers, consumers, recyclers, and government authorities via QR-based optical tagging, cloud lifecycle traceability, and Gemini AI analytics. Note: This record is a published patent application and is not a granted patent.",
    documentLink: {
      label: "View Patent Specification Document",
      href: "https://drive.google.com/file/d/1p2Odjm3JEyGAP4rp8W_n6McJhJKBPLAD/view?usp=sharing",
    },
    metadata: [
      {
        label: "Exact Title",
        value: "AI-Powered Unified Platform for Sustainable E-Waste Management",
      },
      {
        label: "Project",
        value: "Unified E-Waste Management Platform (UEMP)",
      },
      {
        label: "Publication Status",
        value: "Published Patent Application (Indian Patent Act, 1970 — Not Yet Granted)",
      },
      {
        label: "Specification Date",
        value: "18 October 2025 (Form 2 Complete Specification)",
      },
      {
        label: "Applicants",
        value:
          "Dr. A D Srinivasan (Director - Dept. of R&D, VVIET Mysuru), Prof. Rumana Anjum (Assistant Professor, Dept. of CSE, VVIET Mysuru)",
      },
      {
        label: "Inventors",
        value:
          "Harihar Jeevan, Arya H R, Armaan Samir Jena, Parinith R, Prof. Rumana Anjum, Dr. Madhu B K (Dept. of CSE, VVIET Mysuru)",
      },
      {
        label: "Domain",
        value: "Sustainable Technology, E-Waste Management, AI",
      },
      {
        label: "Focus",
        value: "Technology-enabled sustainable electronic waste management.",
      },
    ],
    evidence: [
      {
        title: "Patent Publication Certificate",
        description:
          "Official publication certificate confirming publication under The Patent Act, 1970.",
      },
      {
        title: "Official Publication Record",
        description:
          "Complete Specification (Form 2) record dated 18 October 2025 covering claims 1–9 and system drawings.",
      },
      {
        title: "Application / Publication Number",
        description:
          "Official Indian Patent Office application and publication registry reference for UEMP.",
      },
    ],
    highlights: [
      "Defines an end-to-end QR-code optical tagging and secret-key ownership registration flow from manufacturing to authorized recycling.",
      "Unifies four stakeholder groups—Manufacturers, Consumers, Recyclers, and Government Regulators—within one React/Next.js, ElectronJS, Firebase, and Node.js platform.",
      "Integrates a Gemini AI module for analytics, chatbot assistance, and automated extended producer responsibility (EPR) compliance reporting.",
    ],
  },
  {
    slug: "iconaecc-2026-paper",
    slideNumber: "02",
    eyebrow: "RESEARCH PAPER · ACCEPTED",
    title: "FROM RESEARCH TO IEEE TRACK.",
    subtitle:
      "Accepted at IConAECC 2026 — 2026 Indian Conference on Advances in Electrical, Computers, and Communications",
    bannerDescription:
      "Submission #1099 accepted for presentation at IConAECC 2026 (Draft Accepted, Nov 2026). Pending final camera-ready submission, registration, and presentation for IEEE Xplore consideration.",
    ctaLabel: "VIEW ACCEPTANCE DETAILS",
    visualVariant: "ieee-paper",
    badgeText: "DRAFT ACCEPTED",
    metricHighlight: "Submission #1099 · Nov 2026",
    footerLabel: "IConAECC 2026 (IEEE Track)",
    statusTag: "ACCEPTED · UNPUBLISHED",
    detailedTitle:
      "AI-Powered Unified Platform for Sustainable E-Waste Management (IConAECC 2026 Acceptance)",
    detailedSummary:
      "Accepted for presentation at the 2026 Indian Conference on Advances in Electrical, Computers, and Communications (IConAECC 2026). This paper is currently at the acceptance stage (not yet published); upon completing final LaTeX manuscript validation via IEEE PDF eXpress, copyright submission, registration, and presentation, it will be eligible for submission to IEEE for possible inclusion in IEEE Xplore.",
    metadata: [
      {
        label: "Paper Title",
        value: "AI-Powered Unified Platform for Sustainable E-Waste Management",
      },
      {
        label: "Conference",
        value:
          "IConAECC 2026 — 2026 Indian Conference on Advances in Electrical, Computers, and Communications",
      },
      {
        label: "Submission ID",
        value: "#1099",
      },
      {
        label: "Current Status",
        value: "Draft Accepted (Accepted for Presentation — Not Yet Published)",
      },
      {
        label: "Acceptance Date",
        value: "14 November 2026",
      },
      {
        label: "Judged By",
        value: "Program Chair Miss Junxia Song",
      },
      {
        label: "Publication Track",
        value:
          "Eligible for submission to IEEE for possible inclusion in IEEE Xplore after registration, copyright transfer, and presentation",
      },
      {
        label: "Manuscript Specs",
        value: "Final LaTeX source & PDF eXpress-validated PDF (6 pages standard; 8 pages max)",
      },
    ],
    evidence: [
      {
        title: "Official Acceptance Letter (IConAECC 2026)",
        description:
          "Conference notification confirming Submission #1099 moved from Draft Pending to Draft Accepted on 14 November 2026.",
      },
      {
        title: "IEEE PDF eXpress & Camera-Ready Pipeline",
        description:
          "Mandatory LaTeX source and IEEE PDF eXpress compliance verification prior to final proceedings submission.",
      },
      {
        title: "Registration & Copyright Requirement",
        description:
          "Author registration, IEEE Copyright submission, and conference presentation required for IEEE Xplore consideration.",
      },
    ],
    highlights: [
      "Peer-reviewed and accepted by IConAECC 2026 Program Chair Miss Junxia Song under Submission ID #1099.",
      "Explicitly in Accepted / Pre-Publication status—not yet published in IEEE Xplore.",
      "Advances the Unified E-Waste Management Platform (UEMP) research into formal IEEE-conference technical literature.",
    ],
  },
]

export function getCogitoHighlightBySlug(slug: string): CogitoHighlight | undefined {
  return cogitoHighlights.find((item) => item.slug === slug)
}
