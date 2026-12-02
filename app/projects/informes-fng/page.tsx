"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { CaseStudyBack } from "@/components/case-study-back"
import styles from "./informes.module.css"

export default function InformesCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  const layers = [
    {
      name: "meta_ads · google_ads · meta_organic",
      text: isEs
        ? "Meta Ads se revisa de lunes a viernes. Google Ads apunta a 2–3 días, sin obligación diaria. Meta orgánico programa historias y feed para el finde, y revisar sin programar no cuenta como programación hecha. Revisión, borrador, archivo y pendientes son independientes por servicio. No existe una cuenta publicitaria inventada para lo orgánico."
        : "Meta Ads is reviewed Monday to Friday. Google Ads aims at 2–3 days, with no daily obligation. Organic Meta schedules stories and feed for the weekend, and a review without a schedule is not a finished schedule. Reviews, drafts, archive, and tasks are independent per service. There is no invented ad account for organic work.",
    },
    {
      name: "fng_records",
      text: isEs
        ? "`fng_records` guarda cliente, acción, revisión, tarea, cierre o settings: payload, versión, tombstone y fecha. Los lotes salen a los 350 ms, como máximo 150 filas, con `expectedVersion`. Realtime es un canal por usuario y se corta si la pestaña está oculta. `workspaces` queda como respaldo de snapshots; la app ya no los escribe. Los conflictos no se reintentan a ciegas."
        : "`fng_records` stores a client, action, review, task, closure, or settings: payload, version, tombstone, and date. Batches leave after 350 ms, at most 150 rows, with `expectedVersion`. Realtime is one channel per user and drops when the tab is hidden. `workspaces` remains a snapshot backup; the app no longer writes them. Conflicts are not retried blindly.",
    },
    {
      name: "src/incident-episodes.ts",
      text: isEs
        ? "Una revisión puede marcar sin presupuesto, error o pausa pedida por el cliente. Eso no archiva la cuenta y no se infiere del texto libre ni de Companion. El contrato de noviembre 2025 lee esas marcas como episodios: repetir la misma clase actualiza `last_seen_at` y no abre otro problema. El detalle del informe puede repetir el día; el resumen no lo cuenta como incidente nuevo."
        : "A review can mark no budget, an error, or a client-requested pause. That does not archive the account and is not inferred from free text or from Companion. The November 2025 contract reads those marks as episodes: repeating the same class updates `last_seen_at` and does not open another problem. The detailed report may repeat the day; the summary does not count it as a new incident.",
    },
    {
      name: isEs ? "Sesión observada ≠ cambio de anuncio" : "Observed session ≠ ad change",
      text: isEs
        ? "La extensión Chrome (MV3) inicia su propia sesión del mismo usuario. Manda sesiones de pestaña Ads o del calendario/compositor de Meta, deduplicadas, sin URL completa ni historial. Una sesión observada no es un cambio de anuncio. El catálogo de clientes solo se administra en Supabase."
        : "The Chrome extension (MV3) starts its own session for the same user. It sends Ads-tab or Meta composer sessions, deduplicated, without full URLs or history. An observed session is not an ad change. The client catalog is administered only in Supabase.",
    },
  ]

  return (
    <main className={`${styles.page} min-h-screen px-5 pb-16 pt-20 sm:px-8`}>
      <CaseStudyBack />
      <div className={`${styles.sheet} relative z-10 mx-auto max-w-4xl space-y-12 sm:space-y-16`}>
        <div className="flex flex-wrap items-center justify-end gap-3 border-b border-[#1e3a5f]/20 pb-4">
          <span className={`${fira.className} text-[11px] uppercase tracking-wider text-[#9f1239]`}>
            {isEs ? "Libreta · Operaciones" : "Ledger · Operations"}
          </span>
        </div>

        <section className={styles.hero}>
          <div className="min-w-0 space-y-4">
            <p className={styles.kicker}>Informes FNG · v0.2</p>
            <h1 className={styles.title}>{isEs ? "Bitácora." : "Ledger."}</h1>
            <p className={styles.lede}>
              {isEs
                ? "La salida del lunes es una planilla A4 vertical, clientes por lunes–sábado. Informes anota qué se revisó, en qué servicio y con qué incidencia, y arma el semanal o el mensual. El estado vive en PostgreSQL (Supabase): filas versionadas, lotes con `expectedVersion`, Realtime y RLS; la extensión Chrome manda sesiones por REST API. El lunes siguiente se calcula vacío: no borra historial ni pendientes. MVP personal."
                : "Monday’s output is a vertical A4 sheet, clients by Monday–Saturday. Informes records what was reviewed, on which service, and with which incident, then builds the weekly or monthly report. State lives in PostgreSQL (Supabase): versioned rows, batched writes with `expectedVersion`, Realtime, and RLS; the Chrome extension posts sessions over the REST API. The next Monday is computed empty: it does not erase history or open tasks. Personal MVP."}
            </p>
            <div className="flex flex-wrap gap-2">
              {["Next.js 15.5", "PostgreSQL", "Supabase", "RLS", "Realtime", "REST API", "pdf-lib"].map((tag) => (
                <span key={tag} className={styles.chip}>{tag}</span>
              ))}
            </div>
            <a href="https://github.com/Ian9Franco/INFORMES_FNG" target="_blank" rel="noopener noreferrer" className={styles.repoButton}>
              GitHub
            </a>
          </div>
          <div className={styles.stamp} aria-hidden="true">{isEs ? "A4" : "A4"}<br />{isEs ? "lunes" : "monday"}</div>
        </section>

        <div className={styles.navWrap}>
          <nav className={styles.nav} aria-label={isEs ? "Secciones" : "Sections"}>
            {(isEs
              ? [["job", "Jornada"], ["model", "fng_records"], ["report", "A4"], ["stack", "Stack"]]
              : [["job", "Day"], ["model", "fng_records"], ["report", "A4"], ["stack", "Stack"]]
            ).map(([id, label], i) => (
              <a key={id} href={`#${id}`} className={styles.pill}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.label}>{label}</span>
              </a>
            ))}
          </nav>
        </div>

        <section id="job" className="space-y-4 border-t border-[#1e3a5f]/20 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>01</span>
            <h2 className="text-xl font-semibold text-[#14233b] sm:text-2xl">{isEs ? "Mi jornada y la matriz LUN–SÁB" : "My Day and the MON–SAT matrix"}</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#44403a] sm:text-base">
            {isEs
              ? "Mi jornada muestra el avance del día, lo que falta y los pendientes abiertos. La semana es una matriz lunes–sábado por servicio: una revisión por cliente, fecha y servicio, con acciones, observaciones y borrador propios. El lunes siguiente se calcula vacío; el cierre de la semana anterior es manual. Los pendientes no nacen de una observación: solo de «Nuevo pendiente». Altas, bajas y cuentas se hacen en la base, no desde la pantalla."
              : "My Day shows today’s progress, what is left, and open tasks. The week is a Monday–Saturday matrix per service: one review per client, date, and service, with its own actions, notes, and draft. The next Monday is computed empty; closing last week is manual. Tasks are not born from a note: only from “New task”. Creates, deletes, and accounts happen in the database, not on the screen."}
          </p>
        </section>

        <section id="model" className="space-y-4 border-t border-[#1e3a5f]/20 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>02</span>
            <h2 className="text-xl font-semibold text-[#14233b] sm:text-2xl">{isEs ? "Servicios, filas, episodios" : "Services, rows, episodes"}</h2>
          </div>
          <div className="grid gap-4">
            {layers.map((layer) => (
              <article key={layer.name} className={styles.card}>
                <h3 className="font-semibold text-[#14233b]">{layer.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#44403a]">{layer.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="report" className="space-y-4 border-t border-[#1e3a5f]/20 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>03</span>
            <h2 className="text-xl font-semibold text-[#14233b] sm:text-2xl">{isEs ? "Simple / Detallado, @page A4" : "Simple / Detailed, @page A4"}</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#44403a] sm:text-base">
            {isEs
              ? "Simple cabe en una hoja. Detallado usa dos columnas y numera si hace falta. Ambos excluyen archivados y eliminados sin borrar historial. El PDF sale de `@media print` y `@page { size: A4 }`, más `pdf-lib` y PNG con `html-to-image`. No hay envío por correo ni PDF de servidor. Auth es magic link o contraseña, sesión en el cliente, RLS por `auth.uid()`. Las pruebas corren contra PGlite, no contra datos reales de clientes. Web Push todavía no se envía."
              : "Simple fits one sheet. Detailed uses two columns and numbers extra pages. Both skip archived and deleted work without deleting history. The PDF comes from `@media print` and `@page { size: A4 }`, plus `pdf-lib` and PNG via `html-to-image`. There is no email send and no server-side PDF. Auth is a magic link or a password, the session stays on the client, and RLS is `auth.uid()`. Tests run on PGlite, not on real client data. Web Push is not sent yet."}
          </p>
        </section>

        <section id="stack" className="space-y-4 border-t border-[#1e3a5f]/20 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>04</span>
            <h2 className="text-xl font-semibold text-[#14233b] sm:text-2xl">{isEs ? "Tecnología" : "Stack"}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Next.js 15.5", "PostgreSQL", "Supabase", "RLS", "Realtime", "TypeScript 5.8", "@supabase/supabase-js", "REST API", "pdf-lib", "PGlite (tests)"].map((tech) => (
              <span key={tech} className={styles.chip}>{tech}</span>
            ))}
          </div>
        </section>

        <div className="border-t border-[#1e3a5f]/20 pt-8">
          <Link href="/" className={`${fira.className} text-xs uppercase tracking-wider text-[#1e3a5f]`}>{isEs ? "← Volver" : "← Back"}</Link>
        </div>
      </div>
    </main>
  )
}