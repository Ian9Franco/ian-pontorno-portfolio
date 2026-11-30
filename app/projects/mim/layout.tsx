import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "MIM Case Study | Ian Pontorno",
  description:
    "MIM v13.0.9 — hybrid desktop and cloud systems platform: seven domain engines, deterministic crash diagnosis, content-addressed storage, static bytecode analysis, and offline-first sync.",
  alternates: {
    canonical: "/projects/mim",
  },
  openGraph: {
    title: "MIM — Engineering Case Study",
    description:
      "Active-beta systems platform (Electron + PWA): event-driven engines, measured benchmarks, ADRs, and honest solo-dev scope.",
    url: "/projects/mim",
    type: "article",
  },
}

export default function MimCaseStudyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}
