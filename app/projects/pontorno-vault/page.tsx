"use client"

import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { Tag } from "@/components/tag"
import liveStyles from "@/components/live-demo-button.module.css"

export default function PontornoVaultPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  return (
    <main className="min-h-screen overflow-x-clip bg-[#0c0a09] px-5 pb-16 pt-20 text-stone-200 [overflow-wrap:anywhere] sm:px-8">
      <div className="mx-auto max-w-3xl space-y-10">
        <Link href="/" className="text-sm text-stone-400 hover:text-white">
          {isEs ? "← Ian Pontorno / Portafolio" : "← Ian Pontorno / Portfolio"}
        </Link>
        <header className="flex flex-wrap items-end justify-between gap-6 border-b border-amber-700/40 pb-8">
          <div className="space-y-3">
            <p className={`${fira.className} text-[11px] uppercase tracking-[0.2em] text-amber-300`}>
              {isEs ? "En proceso · seguridad" : "In progress · security"}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Pontorno Vault</h1>
            <p className="max-w-xl text-base leading-relaxed text-stone-300">
              {isEs
                ? "Una bóveda personal y familiar. Google responde quién sos. Un secreto distinto, solo en el navegador, responde si este dispositivo puede abrir las credenciales. El repo todavía no cierra recuperación ni el intercambio de claves entre personas."
                : "A personal and family vault. Google answers who you are. A different secret, only in the browser, answers whether this device can open the credentials. The repo has not finished recovery or person-to-person key exchange."}
            </p>
          </div>
          <Image src="/images/projects/pontorno-vault.png" alt="Pontorno Vault" width={88} height={88} className="h-20 w-20 rounded-xl" />
        </header>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-amber-100">{isEs ? "Dos preguntas, dos secretos" : "Two questions, two secrets"}</h2>
          <p className="text-sm leading-relaxed text-stone-300">
            {isEs
              ? "Auth de Google y Supabase decide qué filas podés leer. El secreto de la bóveda no se reutiliza como contraseña de esa cuenta. Argon2id (64 MiB, 3 iteraciones, paralelismo 4) deriva una KEK en el cliente. Esa KEK abre una UserMasterKey al azar. Cada bóveda tiene su VaultKey. Las credenciales van en AES-256-GCM, nonce de 96 bits. Los registros nuevos usan crypto v2 con AAD para no mezclar protocolos. Las claves de runtime se cargan como no extraíbles cuando el flujo lo permite."
              : "Google and Supabase Auth decide which rows you may read. The vault secret is not reused as that account’s password. Argon2id (64 MiB, 3 iterations, parallelism 4) derives a KEK in the client. That KEK unwraps a random UserMasterKey. Each vault has its own VaultKey. Credentials sit in AES-256-GCM with 96-bit nonces. New records use crypto v2 with AAD so protocols cannot be swapped. Runtime keys load as non-extractable when the flow allows it."}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-amber-100">{isEs ? "Qué debería mostrar una filtración" : "What a leak should show"}</h2>
          <p className="text-sm leading-relaxed text-stone-300">
            {isEs
              ? "Un volcado de la base puede mostrar ids, fechas, ciphertext, sales, nonces y claves envueltas. No debería alcanzar para leer una contraseña sin el secreto de la bóveda o un cliente ya comprometido. RLS ata perfiles, metadata cripto, familias, membresías, bóvedas y credenciales a `auth.uid()`. Crear una bóveda pasa por un RPC que deriva el dueño de la sesión, no de un id que mande el cliente. El CSP usa nonce por request y `strict-dynamic`. Argon2 corre en WebAssembly sin abrir `unsafe-eval` general. Los dominios descifrados no se piden a un servicio de favicons."
              : "A database dump may show ids, timestamps, ciphertext, salts, nonces, and wrapped keys. It should not be enough to read a password without the vault secret or an already compromised client. RLS binds profiles, crypto metadata, families, memberships, vaults, and credentials to `auth.uid()`. Creating a vault goes through an RPC that derives the owner from the session, not from an id the client sends. CSP uses a per-request nonce and `strict-dynamic`. Argon2 runs as WebAssembly without opening general `unsafe-eval`. Decrypted domains are not sent to a favicon service."}
          </p>
        </section>

        <section className="space-y-3 rounded-lg border border-amber-800/50 bg-amber-950/30 p-4">
          <h2 className="text-lg font-medium text-amber-100">{isEs ? "El techo" : "The ceiling"}</h2>
          <p className="text-sm leading-relaxed text-stone-300">
            {isEs
              ? "Cero conocimiento acá significa que el servidor no tiene el plaintext. No significa que la página desbloqueada sea inmune. XSS, una extensión, malware o un bundle comprometido pueden leer el secreto después de descifrarlo. El auto-lock borra referencias en memoria; JavaScript no garantiza borrar la RAM. Recuperación criptográfica y rotación al sacar a un miembro no están terminadas y no se presentan como listas. Las cuentas viejas todavía pueden usar el acceso legado solo para migrar a Google."
              : "Zero-knowledge here means the server does not hold plaintext. It does not mean an unlocked page is immune. XSS, an extension, malware, or a compromised bundle can read a secret after decryption. Auto-lock drops in-memory references; JavaScript cannot guarantee RAM erasure. Cryptographic recovery and key rotation when a member is removed are not finished and are not presented as done. Older accounts can still use the legacy sign-in only to migrate to Google."}
          </p>
        </section>

        <div className="flex flex-wrap gap-2">
          {["Next.js 16.3", "React 19", "Argon2id", "AES-256-GCM", "Supabase RLS", "Web Crypto"].map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <a href="https://github.com/Ian9Franco/Pontorno-vault" target="_blank" rel="noopener noreferrer" className={liveStyles.githubButton}>
          <Image src="/icons/readme.png" alt="" width={14} height={14} className={liveStyles.githubIcon} />
          <span>GitHub</span>
        </a>
      </div>
    </main>
  )
}