"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { CaseStudyBack } from "@/components/case-study-back"
import { CompanionGestLogo } from "@/components/companion-gest-logo"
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
        ? "La base neutra sin branding. De acá salen el layout, los tokens y las primitivas de interacción antes de pintar cualquier agencia encima."
        : "The neutral base with no agency branding. It holds the layout, tokens, and motion primitives before any agency theme is painted on top.",
    },
    {
      name: "Palo Alto",
      swatch: "#4A1426",
      accent: "#EFE8D2",
      text: isEs
        ? "Paleta borgoña y crema en 3 horarios (Mañana, Tarde y Noche). En modo Noche la Dynamic Island y la sidebar se invierten a marfil, lo que me obligó a cuidar el contraste en cada componente nuevo."
        : "Burgundy and cream across three time-of-day themes (Morning, Afternoon, Night). In Night mode the Dynamic Island and sidebar invert to ivory, forcing strict contrast discipline across every component.",
    },
    {
      name: "Fanger Design",
      swatch: "#0D0D0F",
      accent: "#FACC15",
      text: isEs
        ? "El flavor que nació del uso real en Fanger. Monocromático con acentos amarillos, sidebar azul de mañana y el módulo de Comisiones calculado desde el planificador (PUB / DIS / VID + Adicionales)."
        : "The flavor born out of daily work at Fanger. Monochrome with yellow accents, a morning blue sidebar, and a Commissions module computed directly from the planner (PUB / DIS / VID + Extras).",
    },
  ]

  const freeTierDecisions = [
    {
      title: isEs ? "Supabase Free Tier sin ahogar Postgres" : "Supabase Free Tier without choking Postgres",
      text: isEs
        ? "Las imágenes del chat se redimensionan y recomprimen a WebP (≤ 880px) en el navegador antes de subir al bucket privado chat-media-private: nunca guardo base64 en tablas. Al recargar, la app hidrata primero desde caché local (localStorage/sessionStorage) y trae solo el delta de mensajes nuevos."
        : "Chat images are resized and re-encoded to WebP (≤ 880px) in the browser before uploading to the private chat-media-private bucket—no base64 ever touches Postgres. On reload, the app hydrates from local cache first and fetches only message deltas.",
    },
    {
      title: isEs ? "Google Drive que no te frena con «Procesando…»" : "Google Drive without blocking the UI",
      text: isEs
        ? "Primero mostraba un spinner que bloqueaba todo el panel cada vez que reabría Drive. Lo cambié a stale-while-revalidate real: las carpetas cacheadas aparecen al instante, podés navegar y cerrar sin esperar, y la revalidación corre en segundo plano."
        : "Originally, reopening Drive disabled the whole panel under a blocking spinner. I switched it to true stale-while-revalidate: cached folders render instantly, stay interactive, and revalidate quietly in the background.",
    },
    {
      title: isEs ? "Tres proveedores de Instagram, tres cuotas independientes" : "Three Instagram providers, three separate quotas",
      text: isEs
        ? "No los puse a correr en paralelo porque eso quema cuota por triplicado. Armé un Provider Manager con una interfaz común, contadores mensuales, alerta al 80%, circuit breaker y deduplicación por platform_post_id. Cada proveedor cumple un rol claro: monitoreo de feeds de competencia, fallback si falla o se agota la cuota, y un cupo chico de 30 req/mes reservado solo para historias del día bajo demanda con cooldown de 12 h."
        : "Running them in parallel would burn quotas 3× faster. Instead, I built a Provider Manager behind a single interface with monthly usage counters, 80% alerts, circuit breakers, and platform_post_id deduplication. Each provider has one job: competitor feeds, fallback when quota/errors hit, and a tiny 30 req/mo pool reserved strictly for on-demand daily Stories with a 12-hour cooldown.",
    },
    {
      title: isEs ? "Clima de Buenos Aires sin geolocalización ni gasto extra" : "Buenos Aires weather with zero geolocation",
      text: isEs
        ? "Para los efectos estacionales y el ícono animado de la Dynamic Island, OpenWeather se consulta desde el servidor con caché de 20 minutos fijo en Buenos Aires. No le pido ubicación a nadie y las llamadas diarias son mínimas."
        : "For seasonal effects and the animated Dynamic Island weather icon, OpenWeather is fetched server-side with a 20-minute cache pinned to Buenos Aires. No browser geolocation prompts, negligible request count.",
    },
  ]

  const engineeringNotes = [
    {
      title: isEs ? "Seguridad de punta a punta: del login al cifrado de tokens" : "End-to-end security: from signup approval to token encryption",
      text: isEs
        ? "Nadie entra directo al workspace: al registrarse, la cuenta queda en /cuenta-pendiente y me llega un correo vía Resend con un enlace firmado (SIGNUP_APPROVAL_SECRET) para aprobar o rechazar el alta manualmente. Ya adentro, el login tiene rate limiting, la membresía se valida por agencia (user_flavors) con RLS por flavor_id, y el acceso a clientes es granular (se solicita por cuenta o plataforma). Las imágenes del chat van a un bucket privado (chat-media-private). Y en integraciones (Meta, Tiendanube, Google Drive y Pinterest) todo pasa por cookies HttpOnly cifradas para el state OAuth, intercambio exclusivo en backend, cifrado AES-256-GCM en reposo con AAD contextual (usuario + flavor) y tablas de tokens sin política SELECT para authenticated: solo service_role puede leerlas."
        : "Nobody walks straight into a workspace: new signups land on /cuenta-pendiente and trigger an email to me via Resend with a signed approval link (SIGNUP_APPROVAL_SECRET) so I approve or reject every account manually. Once in, login is rate-limited, membership is scoped per agency (user_flavors) with RLS on flavor_id, and client access is granular per account/platform. Chat images live in a private bucket (chat-media-private). Across integrations (Meta, Tiendanube, Google Drive, and Pinterest), OAuth state uses sealed HttpOnly cookies, code exchange runs strictly server-side, tokens are encrypted at rest with AES-256-GCM and contextual AAD (user + flavor), and token tables expose no SELECT RLS policy to authenticated users—only service_role can read them.",
    },
    {
      title: isEs ? "Pragmatismo antes que migraciones innecesarias" : "Pragmatism over unnecessary migrations",
      text: isEs
        ? "Cuando sumé soporte para carruseles de competencia, guardé las slides en el JSONB raw_metadata que ya existía en competitor_posts en vez de alterar la tabla. Cuando agregué vincular Pines de Pinterest a las tareas, reutilicé task.driveRefs con prefijo pin: y filtré en DriveLinks. Menos fricción en DB, sincronización en tiempo real gratis."
        : "When adding carousel support for competitor posts, I stored slide URLs inside the existing raw_metadata JSONB column instead of migrating the schema. For linking Pinterest Pins to tasks, I reused task.driveRefs with a pin: prefix and filtered inside DriveLinks—zero extra migrations and instant realtime sync.",
    },
    {
      title: isEs ? "Motion e interfaz sin sumar librerías pesadas" : "Motion & UI without dependency bloat",
      text: isEs
        ? "La biblioteca de Pinterest usa Masonry con CSS columns nativo (sin librerías de layout). El visor de Instagram es una credencial colgante con física de péndulo armada con motion values y requestAnimationFrame: en desktop soporta 2 abiertas a la vez y en mobile baja a 1 centrada para no tapar la pantalla. Todos los efectos respetan prefers-reduced-motion."
        : "The Pinterest library uses native CSS columns for Masonry (zero layout library). The Instagram preview is a hanging badge with pendulum physics built on motion values and requestAnimationFrame—two simultaneous cards on desktop, dropping to one centered card on mobile. Everything respects prefers-reduced-motion.",
    },
    {
      title: isEs ? "Lo que todavía está pendiente (sin vender humo)" : "What’s still in progress (no fake claims)",
      text: isEs
        ? "La integración de Pinterest API v5 (OAuth 2.0, cifrado, sync paginado con bookmark, favoritos y UI Masonry) ya está hecha y probada con Vitest. Mientras Pinterest aprueba el Acceso Trial —que habilita client_secret y destraba el 401 code: 3 en producción—, sumé un flujo para pegar y rotar el token desde la propia interfaz sin redeployar Vercel cada día."
        : "The Pinterest API v5 integration (OAuth 2.0, encryption, cursor-paginated sync, favorites, and Masonry UI) is built and unit-tested with Vitest. While Pinterest reviews Trial Access (which unlocks client_secret and clears the 401 code: 3 on production), I added an in-UI encrypted token rotation flow so I don’t have to redeploy Vercel every day.",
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
            {isEs ? "Multi-flavor · PWA · v0.5.67" : "Multi-flavor · PWA · v0.5.67"}
          </span>
        </div>

        <section className={styles.hero}>
          <div className="min-w-0 space-y-4">
            <p className={styles.kicker}>
              Companion Gest · {isEs ? "Notas de arquitectura" : "Engineering Notes"}
            </p>
            <h1 className={styles.title}>Companion Gest</h1>
            <p className={styles.lede}>
              {isEs
                ? "Trabajo todos los días en Fanger Design con paid media, automatización y producción. Ahí convivimos con FNGest —y con todo lo que se siente incómodo cuando una agencia crece: cambiar entre planillas, grupos de WhatsApp, links sueltos de Drive, PDFs hechos a mano y cuentas de Meta/Instagram abiertas en diez pestañas. Companion Gest nació de esa fricción real: agarré todo lo que aprendí usando FNGest y armé una herramienta propia para resolverlo en un solo lugar, multi-agencia y corriendo casi todo sobre capas gratuitas."
                : "I work every day at Fanger Design on paid media, automation, and production. Using FNGest daily made every bit of agency friction obvious: jumping between spreadsheets, WhatsApp threads, loose Drive links, hand-built PDFs, and ten open tabs for Meta, Tiendanube, and Instagram. Companion Gest came straight out of that experience—taking everything learned from FNGest and building a cleaner, faster, multi-agency system that runs mostly on free tiers."}
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js 16",
                "React 19",
                "TypeScript",
                "Supabase RLS",
                "OAuth 2.0",
                "AES-256-GCM",
                "Framer Motion",
                "Vitest",
                "PWA",
              ].map((tag) => (
                <span key={tag} className={styles.chip}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://companion-gest.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveButton}
              >
                <span>{isEs ? "Abrir App" : "Open App"}</span>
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
              <a
                href="https://companion-gest.vercel.app/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.repoButton}
              >
                <span>{isEs ? "Privacidad" : "Privacy"}</span>
              </a>
            </div>
          </div>

          <div className={styles.markCard} aria-hidden="true">
            <CompanionGestLogo
              alt="Companion Gest"
              className="h-16 w-16 rounded-2xl shadow-xs"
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
                ["origen", "De FNGest a esto"],
                ["free-tier", "Estrategia Free Tier"],
                ["decisiones", "Decisiones técnicas"],
                ["flavors", "Multi-flavor"],
                ["stack", "Stack real"],
              ]
            : [
                ["origen", "From FNGest"],
                ["free-tier", "Free-tier Strategy"],
                ["decisiones", "Tech Decisions"],
                ["flavors", "Multi-flavor"],
                ["stack", "Real Stack"],
              ]
          ).map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={styles.pill}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.label}>{label}</span>
            </a>
          ))}
        </nav>

        <section id="origen" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>01</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs
                ? "Por qué la armé después de vivir FNGest"
                : "Why I built it after using FNGest daily"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4a4843] sm:text-base">
            {isEs
              ? "FNGest nos sirvió, pero como usuario intensivo terminás viendo rápido dónde se pierde tiempo: tareas sin contexto de cliente, piezas planificadas lejos de los entregables reales, reportes que hay que rearmar cada mes y métricas de Meta, tienda e Instagram repartidas en distintas herramientas. En Companion Gest quise cerrar ese círculo: si un cliente tiene anuncios, tienda, feed orgánico, 3 competidores y un Drive, todo vive dentro de su misma ficha (/clients/[id]) en Resumen & Radar, con historial de cambios tipo Git y sin salir de la pantalla."
              : "FNGest did its job, but using it every day shows exactly where time leaks: tasks detached from client context, planner rows disconnected from real deliverables, monthly reports rebuilt by hand, and Meta, store, and Instagram numbers scattered across different tools. In Companion Gest I wanted one tight loop: if a client has ads, an online store, an organic feed, 3 competitors, and a Drive space, all of it lives inside the same dossier (/clients/[id]) under Summary & Radar, with a Git-style diff history."}
          </p>
        </section>

        <section id="free-tier" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>02</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs
                ? "Cómo sostengo tantas APIs bajo Free Tier"
                : "Running this many APIs on free tiers"}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {freeTierDecisions.map((item) => (
              <article key={item.title} className={styles.card}>
                <h3 className="text-sm font-bold text-[#141413]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4a4843] sm:text-sm">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="decisiones" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>03</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs
                ? "Decisiones técnicas, trade-offs y límites reales"
                : "Technical decisions, trade-offs & honest limits"}
            </h2>
          </div>
          <div className="grid gap-4">
            {engineeringNotes.map((note) => (
              <article key={note.title} className={styles.card}>
                <h3 className="text-sm font-bold text-[#141413]">{note.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4843]">{note.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="flavors" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>04</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs
                ? "Un solo repo, múltiples agencias (flavor_id + RLS)"
                : "One repo, multiple agencies (flavor_id + RLS)"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4a4843] sm:text-base">
            {isEs
              ? "En vez de clonar el proyecto para cada agencia y mantener tres ramas divergentes, cada agencia es un flavor con sus tokens CSS, logos y módulos opcionales. En Supabase todo se particiona por flavor_id y se valida con políticas RLS respaldadas por user_flavors, más pruebas en las capas críticas con Vitest."
              : "Instead of forking the repo per agency and maintaining three diverging codebases, each agency is a flavor with its own CSS tokens, marks, and feature flags. In Supabase everything is partitioned by flavor_id and enforced by RLS policies backed by user_flavors, with Vitest covering the critical backend layers."}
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

        <section id="stack" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>05</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs ? "Stack y cómo se usa cada pieza" : "Stack & where each piece earns its keep"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js 16.5 (App Router + API routes)",
              "React 19",
              "TypeScript 5",
              "Tailwind CSS 4",
              "Framer Motion (motion values + rAF physics)",
              "Supabase Auth & RLS (flavor_id)",
              "Supabase Realtime (delta chat)",
              "Supabase Storage (WebP client-side)",
              "Google Drive API (SWR cache)",
              "Meta Marketing API",
              "Tiendanube OAuth 2.0",
              "Pinterest API v5 (OAuth 2.0 + Masonry)",
              "OpenWeather API (20m server cache)",
              "AES-256-GCM (contextual AAD)",
              "Vitest",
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
            href="https://companion-gest.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${fira.className} text-xs uppercase tracking-wider text-[#141413] hover:underline`}
          >
            companion-gest.vercel.app ↗
          </a>
        </div>
      </div>
    </main>
  )
}
