import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Companion Explorer Case Study | Ian Pontorno",
  description:
    "Companion Explorer is a Windows explorer for local photos, video, and audio. Next.js draws the interface. .NET 9 catalogs files and does not write into the user's folders.",
  alternates: { canonical: "/projects/companion-explorer" },
  openGraph: {
    title: "Companion Explorer — Case Study",
    description:
      "Local photos, video, and audio. SQLite catalog, system thumbnails, and the original file opened separately. Visual search is not in the product yet.",
    url: "/projects/companion-explorer",
    type: "article",
  },
}

export default function CompanionCaseStudyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}
