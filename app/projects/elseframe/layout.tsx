import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Elseframe Comics Case Study | Ian Pontorno",
  description:
    "Elseframe is a cinematic comic reader and authoring platform: panel camera, Bézier dialogue, progressive lore, and a zero-cost asset CDN.",
  alternates: { canonical: "/projects/elseframe" },
  openGraph: {
    title: "Elseframe Comics — Case Study",
    description:
      "Software built around how a page is read: character before plot, a cinematic reader, and a lore hub that unlocks as you finish chapters.",
    url: "/projects/elseframe",
    type: "article",
  },
}

export default function ElseframeCaseStudyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}