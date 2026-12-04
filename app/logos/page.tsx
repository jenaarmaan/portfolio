import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Logos | Discourse & Community",
  description: "Technical leadership, community initiatives, and engagement with the global developer ecosystem.",
}

const initiatives = [
  {
    role: "Undergraduate Research Fellow",
    organization: "GRAAM",
    period: "Apr 2026 - Present · 4 mos",
    description: "Engaging in empirical research and policy analysis to support community development and evidence-based advocacy at the Grassroots Research and Advocacy Movement.",
    highlights: [
      "Analyzing socio-economic datasets to evaluate grassroots community programs",
      "Contributing to research design, policy briefs, and advocacy frameworks",
      "Collaborating on field evaluation studies for public policy initiatives",
    ],
    logo: "GR",
  },
  {
    role: "Google Student Ambassador",
    organization: "Google",
    period: "Aug 2025 - Dec 2025",
    description: "Serving as a liaison between Google and the university community, fostering innovation and sharing the latest Google technologies with students.",
    highlights: [
      "Organized technical workshops on AI and Cloud technologies",
      "Mentored students on leveraging Google Developer tools",
      "Facilitated community growth through on-campus events",
    ],
    logo: "G",
  },
  {
    role: "GDGoC Core Member",
    organization: "Google Developers Group",
    period: "Oct 2024 - Aug 2025",
    description: "Actively involved in the Google Developer Groups ecosystem, contributing to the local tech community through knowledge sharing and event coordination.",
    highlights: [
      "Contributed to the organization of regional DevFests",
      "Collaborated with industry experts for technical seminars",
      "Supported local developers in mastering modern tech stacks",
    ],
    logo: "GDG",
  },
  {
    role: "GSSoC Campus Ambassador",
    organization: "GirlScript Summer of Code",
    period: "Jul 2025 - Aug 2025",
    description: "Advocating for open-source development and guiding aspiring developers through the GirlScript Summer of Code program.",
    highlights: [
      "Guided students in finding and contributing to open-source projects",
      "Conducted awareness sessions on the impact of open-source",
      "Supported the local developer community in GSSoC applications",
    ],
    logo: "GS",
  },
]

const events = [
  {
    name: "Vertex AI Workshop",
    date: "November 2025",
    type: "Workshop",
    location: "BGSIT, Mandya",
    description: "Conducted an interactive workshop on Vertex AI as Google Student Ambassadors. Guided students through hands-on learning, showing them how AI connects ideas to real-world innovation.",
  },
  {
    name: "Game-A-Thon Workshop",
    date: "November 2025",
    type: "Workshop",
    location: "P.E.S. College of Engineering, Mandya",
    description: "Led a hands-on game-building session as Google Student Ambassadors. Guided students through game development, combining AI, coding, and game design to build playable games within an hour.",
  },
  {
    name: "Storytelling through Image Generation",
    date: "November 2025",
    type: "Technical Session",
    location: "MyCEM, Mysuru",
    description: "Hosted a session on storytelling through image generation as Google Gemini Student Ambassadors, guiding students on leveraging generative AI tools to bring creative narratives to life through digital imagery.",
  },
]

export default function LogosPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">Logos</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Discourse & Community
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            A record of my technical leadership, community initiatives, and engagement
            with the global developer ecosystem. Beyond building systems, I am dedicated
            to fostering growth and sharing knowledge.
          </p>
        </div>

        {/* Initiatives & Leadership */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-primary" />
            Initiatives & Leadership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {initiatives.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col h-full"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold mb-5 text-sm">
                  {item.logo}
                </div>
                <h3 className="text-lg font-bold mb-1 leading-snug">{item.role}</h3>
                <p className="text-primary text-xs font-medium mb-4">{item.organization} · {item.period}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {item.description}
                </p>
                <ul className="space-y-2 mt-auto">
                  {item.highlights.map((highlight, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Events & Engagements */}
        <section>
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-primary" />
            Events & Engagements
          </h2>
          <div className="flex flex-col gap-4">
            {events.map((event, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-start gap-4 p-6 rounded-xl bg-card/50 border border-border hover:border-primary/40 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono text-primary">{event.date}</span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{event.type}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{event.name}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{event.location}</p>
                  <p className="text-sm text-muted-foreground/80 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
