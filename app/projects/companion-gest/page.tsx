"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { CaseStudyBack } from "@/components/case-study-back"
import styles from "./companion-gest.module.css"

export default function CompanionGestCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  const flavors = [
    {
      name: "Companion Base",
      swatch: "#141413",
      accent: "#FCE694",
      text: isEs
        ? "Motor editorial neutro sin branding de agencia. Define el layout Bento, la tipografía y las primitivas de interacción."
        : "Neutral editorial engine without agency branding. Defines the Bento layout, typography, and motion primitives.",
    },
    {
      name: "Palo Alto",
      swatch: "#4A1426",
      accent: "#EFE8D2",
      text: isEs
        ? "Paleta borgoña y crema adaptada a 3 horarios (Mañana, Tarde y Noche). Espacio productivo aislado para el equipo de la agencia."
        : "Burgundy and cream palette across three time-of-day themes (Morning, Afternoon, Night). Isolated workspace for the agency team.",
    },
    {
      name: "Fanger Design",
      swatch: "#0D0D0F",
      accent: "#FACC15",
      text: isEs
        ? "Monocromático con acentos amarillos, sidebar azul en la mañana y módulo exclusivo de Comisiones (PUB / DIS / VID + Adicionales)."
        : "Monochrome palette with yellow accents, morning blue sidebar, and an exclusive Commissions module (PUB / DIS / VID + Extras).",
    },
  ]

  const modules = [
    {
      name: isEs ? "Dashboard + Mini-planificador" : "Dashboard + Mini-planner",
      text: isEs
        ? "Saludo dinámico según la hora, foco por integrante o equipo completo, acceso directo a los 5 clientes con actividad más reciente y calendario real con alta rápida de eventos ligada al día seleccionado."
        : "Time-aware greeting, team vs. personal task toggle, quick filter for the 5 most recently active clients, and a real calendar where adding an event binds to the selected date.",
    },
    {
      name: isEs ? "Planificador en 3 vistas + PDF A4" : "3-View Planner + A4 PDF Reports",
      text: isEs
        ? "Agenda Visual (días 01–31), Semana Drag & Drop y Mes Drag & Drop posicionados en la fecha real. El generador de Informe Mensual PDF se monta por portal sobre document.body con @media print y @page A4 para evitar páginas en blanco, conservar los colores del flavor y sugerir el nombre «Cliente - Período - Agencia»."
        : "Visual Agenda (days 01–31), Drag & Drop Week, and Drag & Drop Month anchored on today's date. The Monthly PDF Report mounts via a document.body portal with @media print and @page A4 rules to eliminate blank pages, preserve flavor branding, and pre-fill “Client - Period - Agency”.",
    },
    {
      name: isEs ? "Clientes 360°, Kanban y SOPs" : "360° Clients, Kanban & SOPs",
      text: isEs
        ? "Fichas dedicadas por cuenta (/clients/[id]) con contactos, brief, estrategia, presupuestos, Ads, changelog web y solapas personalizadas; tablero Kanban de 7 estados con recibos de lectura e hilos; y Knowledge Base con categorías y rubros editables."
        : "Dedicated account dossiers (/clients/[id]) covering contacts, brief, strategy, budgets, Ads tracking, web changelog, and custom tabs; a 7-column Kanban board with read receipts and comment threads; plus a Knowledge Base with custom categories and industries.",
    },
    {
      name: isEs ? "Chat en tiempo real + Media WebP + Caché SWR" : "Realtime Chat + WebP Media + SWR Cache",
      text: isEs
        ? "Canales generales, por cliente y DMs con burbujas estilo WhatsApp / Instagram, respuestas citadas, @menciones, Giphy y subida/pegado de imágenes comprimidas en cliente a WebP (≤ 880px) en Supabase Storage. Al refrescar, la app hidrata al instante desde caché local por agencia y consulta solo el delta de mensajes nuevos."
        : "General, client, and DM channels with WhatsApp/Instagram-style bubbles, quoted replies, @mentions, Giphy search, and clipboard/file images compressed client-side to WebP (≤ 880px) in Supabase Storage. On reload, the app hydrates immediately from per-agency local cache and fetches only message deltas.",
    },
  ]

  return (
    <main className={`${styles.page} min-h-screen px-5 pb-16 pt-20 sm:px-8`}>
      <CaseStudyBack />
      <div className="relative z-10 mx-auto max-w-4xl space-y-12 sm:space-y-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e2d8] pb-4">
          <span className={styles.categoryBadge}>
            {isEs ? "Herramienta de trabajo" : "Work tool"}
          </span>
          <span className={`${fira.className} text-[11px] uppercase tracking-wider text-[#5c5a55]`}>
            {isEs ? "Multi-flavor · PWA · v0.4.0" : "Multi-flavor · PWA · v0.4.0"}
          </span>
        </div>

        <section className={styles.hero}>
          <div className="min-w-0 space-y-4">
            <p className={styles.kicker}>Companion Gest · {isEs ? "Sistema operativo de agencia" : "Agency Operations OS"}</p>
            <h1 className={styles.title}>Companion Gest</h1>
            <p className={styles.lede}>
              {isEs
                ? "Las agencias chicas suelen repartir su operación entre planillas, grupos de WhatsApp, carpetas sueltas y PDFs armados a mano. Companion Gest reúne planificación mensual, fichas de clientes 360°, tareas, SOPs, chat interno y reportes A4 en una sola PWA marca blanca capaz de aislar múltiples agencias sobre la misma base de código."
                : "Small agencies usually split daily operations across spreadsheets, WhatsApp threads, loose folders, and hand-built PDFs. Companion Gest unifies monthly planning, 360° client dossiers, Kanban tasks, SOPs, internal team chat, and printable A4 reports in one white-label PWA that isolates multiple agencies on a single codebase."}
            </p>
            <div className="flex flex-wrap gap-2">
              {["Next.js 16", "React 19", "TypeScript", "Supabase", "Framer Motion", "Tailwind CSS 4", "PWA"].map(
                (tag) => (
                  <span key={tag} className={styles.chip}>
                    {tag}
                  </span>
                ),
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://companion-gest-two.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveButton}
              >
                <span>{isEs ? "Visitar Web" : "Live Demo"}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://github.com/Ian9Franco/companion_gest"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.repoButton}
              >
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className={styles.markCard} aria-hidden="true">
            <Image
              src="/images/projects/companion-gest.svg"
              alt="Companion Gest"
              width={64}
              height={64}
              className="h-16 w-16 rounded-2xl object-cover"
            />
            <div className={styles.flavorDots}>
              <span className={styles.flavorDot} style={{ backgroundColor: "#141413" }} />
              <span className={styles.flavorDot} style={{ backgroundColor: "#4A1426" }} />
              <span className={styles.flavorDot} style={{ backgroundColor: "#FACC15" }} />
            </div>
            <span className={`${fira.className} text-[10px] uppercase tracking-wider text-[#5c5a55]`}>
              3 flavors
            </span>
          </div>
        </section>

        <nav className={styles.nav} aria-label={isEs ? "Secciones" : "Sections"}>
          {(isEs
            ? [
                ["flavors", "Multi-flavor"],
                ["modules", "Módulos"],
                ["sync", "Caché y Media"],
                ["stack", "Stack"],
              ]
            : [
                ["flavors", "Multi-flavor"],
                ["modules", "Modules"],
                ["sync", "Cache & Media"],
                ["stack", "Stack"],
              ]
          ).map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={styles.pill}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.label}>{label}</span>
            </a>
          ))}
        </nav>

        <section id="flavors" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>01</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs ? "Arquitectura Multi-Flavor con aislamiento real" : "Multi-Flavor architecture with strict isolation"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4a4843] sm:text-base">
            {isEs
              ? "La agencia se elige antes de iniciar sesión y queda cacheada localmente. Cada flavor activa su propia paleta de tokens CSS en 3 horarios, sus logos, sus feature flags y un particionamiento estricto por flavor_id en Supabase para que ninguna agencia comparta clientes, tareas ni conversaciones."
              : "The agency flavor is selected before login and cached locally. Each flavor activates its own CSS token palette across three time-of-day themes, brand marks, feature flags, and strict flavor_id partitioning in Supabase so agencies never share clients, tasks, or conversations."}
          </p>
          <div className={styles.flavorGrid}>
            {flavors.map((flavor) => (
              <article key={flavor.name} className={styles.card}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#141413]">{flavor.name}</h3>
                  <span className="inline-flex items-center gap-1">
                    <span className={styles.flavorDot} style={{ backgroundColor: flavor.swatch }} />
                    <span className={styles.flavorDot} style={{ backgroundColor: flavor.accent }} />
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5c5a55]">{flavor.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="modules" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>02</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs ? "Módulos operativos conectados" : "Connected operational modules"}
            </h2>
          </div>
          <div className="grid gap-4">
            {modules.map((mod) => (
              <article key={mod.name} className={styles.card}>
                <h3 className="text-sm font-bold text-[#141413]">{mod.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4843]">{mod.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="sync" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>03</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs ? "Optimización de Supabase Free Tier y experiencia fluida" : "Supabase Free Tier optimization & fluid UX"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4a4843] sm:text-base">
            {isEs
              ? "Para operar con decenas de clientes y chat activo sin disparar lecturas ni espacio en base de datos, las imágenes del chat se redimensionan y recomprimen a WebP en el navegador antes de subir al bucket chat-media (sin guardar base64 en PostgreSQL), los GIFs se referencian por URL desde Giphy, y la recarga de pestaña usa caché local stale-while-revalidate más sincronización incremental por timestamp con cooldown de visibilidad."
              : "To run dozens of active client accounts and team chat without blowing through database bandwidth or storage, chat images are resized and re-encoded to WebP in the browser before uploading to the chat-media bucket (never storing base64 in Postgres), GIFs are referenced by Giphy URL, and reloads hydrate via stale-while-revalidate local cache plus timestamp-based delta sync with a visibility cooldown."}
          </p>
        </section>

        <section id="stack" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>04</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs ? "Tecnología" : "Stack"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js 16.5 (App Router)",
              "React 19",
              "TypeScript 5",
              "Tailwind CSS 4",
              "Framer Motion 15",
              "Supabase Auth & RLS",
              "Supabase Realtime",
              "Supabase Storage (WebP)",
              "Service Worker / PWA",
              "Vercel",
            ].map((tech) => (
              <span key={tech} className={styles.chip}>
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e2d8] pt-8">
          <Link href="/" className={`${fira.className} text-xs uppercase tracking-wider text-[#4a1426]`}>
            {isEs ? "← Volver al portfolio" : "← Back to portfolio"}
          </Link>
          <a
            href="https://companion-gest-two.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${fira.className} text-xs uppercase tracking-wider text-[#141413] hover:underline`}
          >
            companion-gest-two.vercel.app ↗
          </a>
        </div>
      </div>
    </main>
  )
}
