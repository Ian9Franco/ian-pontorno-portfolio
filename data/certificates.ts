export type Certificate = {
  slug: string
  title: string
  titleEs: string
  issuer: string
  date: string
  image: string
}

export const certificates: Certificate[] = [
  {
    slug: "javascript-development",
    title: "JavaScript Development",
    titleEs: "Desarrollo JavaScript",
    issuer: "Coderhouse",
    date: "2022",
    image: "/certificates/javascript-development-certificate.png",
  },
  {
    slug: "advanced-backend-development",
    title: "Advanced Backend Development",
    titleEs: "Desarrollo Backend Avanzado",
    issuer: "Coderhouse",
    date: "2024",
    image: "/certificates/advanced-backend-development-certificate.png",
  },
  {
    slug: "java-development",
    title: "Java Development",
    titleEs: "Desarrollo Java",
    issuer: "Coderhouse",
    date: "2024",
    image: "/certificates/java-development-certificate.png",
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    titleEs: "Data Analytics",
    issuer: "Coderhouse",
    date: "2024",
    image: "/certificates/data-analytics-certificate.png",
  },
  {
    slug: "web-development",
    title: "Web Development",
    titleEs: "Desarrollo Web",
    issuer: "Coderhouse",
    date: "2021",
    image: "/certificates/web-development-certificate.png",
  },
  {
    slug: "fundamentals-of-artificial-intelligence",
    title: "Fundamentals of Artificial Intelligence",
    titleEs: "Fundamentos de Inteligencia Artificial",
    issuer: "Coderhouse",
    date: "2023",
    image: "/certificates/fundamentals-of-artificial-intelligence-certificate.png",
  },
]

export function certificateBySlug(slug: string): Certificate | undefined {
  return certificates.find((certificate) => certificate.slug === slug)
}
