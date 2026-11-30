import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Copenhagen Case Study | Ian Pontorno",
  description:
    "A private job-search workspace: an opportunity radar scores two tracks against a career model and prepares materials. Applying stays manual.",
  alternates: { canonical: "/projects/copenhagen" },
  openGraph: {
    title: "Copenhagen — Case Study",
    description:
      "The market comes first. Evidence and gaps stay visible. A short list never submits an application.",
    url: "/projects/copenhagen",
    type: "article",
  },
}

export default function CopenhagenCaseStudyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}