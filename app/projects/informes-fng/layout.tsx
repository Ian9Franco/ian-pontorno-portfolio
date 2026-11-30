import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Informes FNG Case Study | Ian Pontorno",
  description:
    "A personal operations log for Meta Ads, Google Ads, and organic Meta work: one review per service and day, incident episodes, and A4 reports.",
  alternates: { canonical: "/projects/informes-fng" },
  openGraph: {
    title: "Informes FNG — Case Study",
    description:
      "How paid-media reviews become a printable report without turning a browser session into a claimed change.",
    url: "/projects/informes-fng",
    type: "article",
  },
}

export default function InformesCaseStudyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}