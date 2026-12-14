import type { MetadataRoute } from "next"
import { certificates } from "@/data/certificates"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/projects/mim", priority: 0.8 },
    { path: "/projects/companion-explorer", priority: 0.8 },
    { path: "/projects/companion-gest", priority: 0.8 },
    { path: "/projects/elseframe", priority: 0.8 },
    { path: "/projects/informes-fng", priority: 0.8 },
    { path: "/projects/copenhagen", priority: 0.7 },
    { path: "/projects/pontorno-vault", priority: 0.7 },
    { path: "/projects/ciervo-negro", priority: 0.7 },
    ...certificates.map((certificate) => ({
      path: `/certificates/${certificate.slug}`,
      priority: 0.5,
    })),
  ]

  return routes.map(({ path, priority }) => (
    {
      url: `https://ian-pontorno-portfolio.vercel.app${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority,
    }
  ))
}
