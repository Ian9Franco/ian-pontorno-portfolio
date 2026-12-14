import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Companion Gest Case Study | Ian Pontorno",
  description:
    "White-label operations platform and PWA for marketing and web agencies: multi-flavor isolation, 3-view real-date planner, A4 PDF reports, 360° clients, Kanban, SOPs, and realtime team chat.",
  alternates: { canonical: "/projects/companion-gest" },
  openGraph: {
    title: "Companion Gest — Case Study",
    description:
      "How a single multi-flavor codebase serves isolated agency workspaces with real-time Supabase sync, SWR caching, and printable A4 client reports.",
    url: "/projects/companion-gest",
    type: "article",
  },
}

export default function CompanionGestCaseStudyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}
