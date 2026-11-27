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
    <main className="min-h-screen bg-background text-white px-6 py-16">
      <article className="mx-auto flex max-w-4xl flex-col gap-6">
        <Link href="/#activities" className="text-sm text-white/70 hover:text-white w-fit">
          ← Portfolio
        </Link>
        <header className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-wide text-violet-300">Certificate</p>
          <h1 className="text-2xl font-medium sm:text-3xl">{certificate.title}</h1>
          {certificate.titleEs !== certificate.title && (
            <p className="text-white/70">{certificate.titleEs}</p>
          )}
          <p className="text-sm text-white/60">
            {certificate.issuer} · {certificate.date}
          </p>
        </header>
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate from ${certificate.issuer}`}
          className="w-full rounded-xl border border-white/10 bg-white object-contain"
        />
      </article>
    </main>
  )
}
