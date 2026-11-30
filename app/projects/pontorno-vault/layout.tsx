import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Pontorno Vault Case Study | Ian Pontorno",
  description:
    "A personal vault in progress. Google answers who you are. A separate secret, derived with Argon2id in the browser, unwraps the keys that decrypt credentials.",
  alternates: { canonical: "/projects/pontorno-vault" },
  openGraph: {
    title: "Pontorno Vault — Case Study",
    description:
      "Envelope encryption for a family vault. A database leak should not reveal credential plaintext. Recovery and sharing are not finished.",
    url: "/projects/pontorno-vault",
    type: "article",
  },
}

export default function PontornoVaultLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}