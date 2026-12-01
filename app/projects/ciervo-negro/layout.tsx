import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ciervo Negro Case Study | Ian Pontorno",
  description:
    "Freelance ecommerce design for a Tiendanube retro jersey store. One week: club-first navigation, Herencia drops, product hierarchy, and native checkout.",
  alternates: { canonical: "/projects/ciervo-negro" },
  openGraph: {
    title: "Ciervo Negro — Case Study",
    description:
      "Ecommerce UX and theme design on Tiendanube. Club-first catalog, Herencia drops, and product-page hierarchy for Argentine retro jerseys.",
    url: "/projects/ciervo-negro",
    type: "article",
  },
}

export default function CiervoNegroLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}