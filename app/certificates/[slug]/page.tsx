import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { certificateBySlug, certificates } from "@/data/certificates"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return certificates.map((certificate) => ({ slug: certificate.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const certificate = certificateBySlug(slug)
  if (!certificate) return {}

  return {
    title: `${certificate.title} | Ian Pontorno`,
    description: `${certificate.title} certificate from ${certificate.issuer}, ${certificate.date}.`,
    alternates: { canonical: `/certificates/${certificate.slug}` },
    openGraph: {
      title: certificate.title,
      description: `${certificate.issuer} · ${certificate.date}`,
      url: `/certificates/${certificate.slug}`,
      images: [certificate.image],
    },
  }
}

export default async function CertificatePage({ params }: Props) {
  const { slug } = await params
  const certificate = certificateBySlug(slug)
  if (!certificate) notFound()

  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground">
      <article className="mx-auto flex max-w-4xl flex-col gap-6">
        <Link
          href="/#activities"
          className="w-fit text-sm text-muted-foreground transition-colors hover:text-electric dark:hover:text-white"
        >
          ← Portfolio
        </Link>
        <header className="flex flex-col gap-2">
          <p className="text-xs font-medium uppercase tracking-wide text-violet-700 dark:text-violet-300">
            Certificate
          </p>
          <h1 className="text-2xl font-medium text-foreground sm:text-3xl">{certificate.title}</h1>
          {certificate.titleEs !== certificate.title && (
            <p className="text-muted-foreground">{certificate.titleEs}</p>
          )}
          <p className="text-sm text-muted-foreground">
            {certificate.issuer} · {certificate.date}
          </p>
        </header>
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate from ${certificate.issuer}`}
          className="w-full rounded-xl border border-border bg-white object-contain shadow-sm dark:border-white/10 dark:shadow-none"
        />
      </article>
    </main>
  )
}