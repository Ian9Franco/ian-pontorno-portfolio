"use client"

import Link from "next/link"
import Image from "next/image"
import { Download } from "lucide-react"
import { motion } from "framer-motion"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { Tag } from "@/components/tag"
import liveStyles from "@/components/live-demo-button.module.css"
import styles from "./companion-case-study.module.css"

export default function CompanionCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  const layers = [
    {
      id: "catalog",
      name: isEs ? "CatalogStore — SQLite y escaneo" : "CatalogStore — SQLite & scan",
      badge: isEs ? "Bibliotecas · Colecciones · Timeline" : "Libraries · Collections · Timeline",
      glowColor: "rgba(244, 241, 234, 0.35)",
      borderColor: "hover:border-stone-400/35",
      description: isEs
        ? "Un escaneo marca filas con `scan_id` y al terminar borra lo que no vio; si se cancela, no destruye nada. Una biblioteca a la vez: un rescan en medio espera al actual. El filtro de la grilla y el de los conteos no comparten criterio a propósito, para que al filtrar sigan visibles las otras opciones."
        : "A scan tags rows with `scan_id` and, when it finishes, removes what it did not see; cancel means no deletes. One library at a time: a mid-scan rescan waits for the current job. Grid filters and count filters deliberately disagree so other options stay visible while you narrow results.",
      highlights: isEs
        ? ["Timeline ignora filtro de fecha", "«Todo» excluye solo-colección", "Nada escribe en carpetas del usuario"]
        : ["Timeline ignores date filter", "“All” excludes collection-only files", "Never writes into user folders"],
    },
    {
      id: "media",
      name: isEs ? "Pipeline de medios — miniatura vs original" : "Media pipeline — thumbnail vs original",
      badge: "IShellItemImageFactory · HTTP ranges",
      glowColor: "rgba(16, 185, 129, 0.3)",
      borderColor: "hover:border-emerald-500/35",
      description: isEs
        ? "La grilla pide miniaturas al caché del shell de Windows (`ThumbnailService`). El visor abre el archivo original con otro request. Smart Scan mezclaba interfaz y Pillow en un hilo: la foto a tamaño real esperaba detrás de la grilla. Esa separación es el cambio de producto."
        : "The grid pulls thumbnails from the Windows shell cache (`ThumbnailService`). The viewer opens the original file on a separate request. Smart Scan mixed UI and Pillow on one thread: full-size photos waited behind the grid. That split is the product shift.",
      highlights: isEs
        ? ["Grilla virtualizada", "Visor con transform desde la tarjeta", "Miniatura no bloquea el original"]
        : ["Virtualized grid", "Viewer animates from the card", "Thumbnail never blocks the original"],
    },
    {
      id: "brand",
      name: isEs ? "BrandStore — un binario, muchas marcas" : "BrandStore — one binary, many brands",
      badge: isEs ? "companion · fanger · brands/" : "companion · fanger · brands/",
      glowColor: "rgba(120, 113, 108, 0.35)",
      borderColor: "hover:border-stone-500/35",
      description: isEs
        ? "El ejecutable se empaqueta una vez; `COMPANION_BRAND` elige carpeta en `brands/`. Sin `if (fanger)` en el núcleo: JSON, logos manual/cerebro e iconos `.ico` los sirve el API en `/brand/*`. Fanger es la misma app con otra identidad."
        : "The executable ships once; `COMPANION_BRAND` picks a folder under `brands/`. No `if (fanger)` in core code: JSON, manual/brain logos, and `.ico` files are served from `/brand/*`. Fanger is the same app with a different identity.",
      highlights: isEs
        ? ["Mismo ZIP, otra marca", "Icono de ventana por modo", "Front sin recompilar assets"]
        : ["Same ZIP, different brand", "Window icon per mode", "Front needs no asset rebuild"],
    },
    {
      id: "brain",
      name: isEs ? "Modo cerebro — búsqueda visual" : "Brain mode — visual search",
      badge: isEs ? "Embedding · ONNX · roadmap" : "Embedding · ONNX · roadmap",
      glowColor: "rgba(56, 189, 248, 0.25)",
      borderColor: "hover:border-sky-500/35",
      description: isEs
        ? "La búsqueda por significado se suma encima del explorador, no reemplaza filtros ni línea de tiempo. El tipo `Embedding` ya fija modelo, dimensiones y vector con validación estricta. Endpoints `/brain/*`, settings y DPAPI están; el índice persistente sobre toda la biblioteca y el embedder productivo siguen en la fase 3 de CAMINO."
        : "Meaning-based search sits on top of the explorer; it does not replace filters or the timeline. The `Embedding` type already pins model id, dimensions, and a strictly validated vector. `/brain/*` endpoints, settings, and DPAPI exist; the library-wide persistent index and production embedder remain phase 3 in CAMINO.",
      highlights: isEs
        ? ["Model id en cada vector", "Sin pisar índice viejo", "Activo cerebro limpia búsqueda textual"]
        : ["Model id on every vector", "No overwriting old indexes", "Brain on clears text search"],
    },
  ]

  const constraints = [
    {
      value: "127.0.0.1",
      label: isEs ? "Contrato HTTP" : "HTTP contract",
      detail: isEs ? "API y front en localhost; el Host carga WebView2" : "API and UI on localhost; Host loads WebView2",
    },
    {
      value: isEs ? "0 escrituras" : "0 writes",
      label: isEs ? "Carpetas del usuario" : "User folders",
      detail: isEs ? "`catalog.db` y thumbs en app data" : "`catalog.db` and thumbs in app data",
    },
    {
      value: "1×1",
      label: isEs ? "Escaneo en cola" : "Queued scans",
      detail: isEs ? "Una biblioteca activa por worker" : "One active library per worker",
    },
    {
      value: "MediaSource",
      label: isEs ? "Front desacoplado" : "Decoupled UI",
      detail: isEs ? "Grilla y visor no saben SQLite vs carpeta" : "Grid and viewer ignore SQLite vs folder",
    },
  ]

  return (
    <main
      className={`${styles.page} min-h-screen px-5 pb-16 pt-20 text-neutral-200 selection:bg-emerald-500/25 selection:text-emerald-100 sm:px-8`}
    >
      <div className={styles.gridBackground} aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl space-y-12 sm:space-y-16">
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
            <span>{isEs ? "Ian Pontorno / Portafolio" : "Ian Pontorno / Portfolio"}</span>
          </Link>
          <span
            className={`${fira.className} flex max-w-full items-center gap-2 rounded-full border border-[#f4f1ea]/20 bg-[#f4f1ea]/5 px-3 py-1 text-[11px] uppercase tracking-wider text-[#f4f1ea] shadow-sm`}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span>{isEs ? "Caso de estudio · Desktop local" : "Case study · Local desktop"}</span>
          </span>
        </motion.div>

        <motion.section
          className={styles.hero}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="min-w-0 space-y-6">
            <div>
              <p className={`${fira.className} mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f1ea]/90`}>
                Companion Explorer
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                Companion<span className="text-[#f4f1ea]">.</span>
              </h1>
              <p className={`${fira.className} mt-3 text-sm font-medium tracking-tight text-stone-300 sm:text-base`}>
                {isEs
                  ? "Explorador de medios locales · Next.js + .NET 9"
                  : "Local media explorer · Next.js + .NET 9"}
              </p>
            </div>

            <p className="text-base font-normal leading-relaxed text-neutral-300 sm:text-lg">
              {isEs
                ? "Antes de sumar IA, tiene que ganarle al Explorador de Windows en mirar, filtrar y abrir fotos, video y audio. El catálogo SQLite, las miniaturas del sistema y el visor a tamaño real ya están. El modo cerebro cambia marca y abre la capa de búsqueda visual; el índice completo todavía no."
                : "Before AI layers on top, it has to beat Windows Explorer at browsing, filtering, and opening photos, video, and audio. The SQLite catalog, system thumbnails, and full-size viewer are in place. Brain mode swaps branding and opens visual search; the full index is not."}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                isEs ? "Ingeniería de escritorio" : "Desktop engineering",
                "Local-first",
                isEs ? "Catálogo de medios" : "Media catalog",
                ".NET 9",
              ].map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="/api/download/companion-explorer" className={liveStyles.downloadButton}>
                <Download className={`h-3.5 w-3.5 ${liveStyles.downloadIcon}`} aria-hidden="true" />
                <span>{isEs ? "Descargar Windows" : "Download for Windows"}</span>
              </a>
              <a
                href="https://github.com/Ian9Franco/companion_explorer"
                target="_blank"
                rel="noopener noreferrer"
                className={liveStyles.githubButton}
              >
                <Image src="/icons/readme.png" alt="" width={14} height={14} className={liveStyles.githubIcon} />
                <span>{isEs ? "Repositorio GitHub" : "GitHub Repository"}</span>
              </a>
            </div>
          </div>

          <div className={styles.markStage}>
            <div className={styles.markHalo} aria-hidden="true" />
            <Image
              src="/images/projects/companion.png"
              alt="Companion Explorer"
              width={160}
              height={160}
              priority
              className="relative z-10 h-36 w-36 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
            />
          </div>
        </motion.section>

        <div className={styles.stickyNavContainer}>
          <nav
            aria-label={isEs ? "Secciones del caso de estudio" : "Case study sections"}
            className={styles.stickyNav}
          >
            {[
              ["challenge", isEs ? "Desafío" : "Challenge"],
              ["layers", isEs ? "Capas" : "Layers"],
              ["architecture", isEs ? "Arquitectura" : "Architecture"],
              ["brain", isEs ? "Cerebro" : "Brain"],
              ["stack", "Stack"],
            ].map(([id, label], index) => (
              <a key={id} href={`#${id}`} className={styles.navPill} aria-label={`${String(index + 1).padStart(2, "0")} ${label}`}>
                <span className={styles.navNumber}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.navLabel}>{label}</span>
              </a>
            ))}
          </nav>
        </div>

        <motion.section
          className="relative overflow-hidden rounded-2xl border border-[#f4f1ea]/20 bg-gradient-to-br from-stone-900/60 via-neutral-950/80 to-black p-6 shadow-xl sm:p-7"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <p className={`${fira.className} relative z-10 mb-3 text-[11px] font-medium uppercase tracking-wider text-[#f4f1ea]/90`}>
            {isEs ? "Filosofía del proyecto" : "Project philosophy"}
          </p>
          <p className="relative z-10 text-base font-normal leading-relaxed italic text-neutral-200 sm:text-lg">
            {isEs
              ? "“La búsqueda con IA se suma encima del explorador, cuando listar y ver ya se sienten mejor que abrir el Explorador. Este repo no continúa Smart Scan: lo usa como referencia de lo que no hay que repetir.”"
              : "“Search with AI layers on after browsing feels better than Windows Explorer. This repo does not continue Smart Scan: it keeps that project as a reference for what not to repeat.”"}
          </p>
        </motion.section>

        <motion.section
          className="grid gap-4 sm:grid-cols-3"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors hover:border-white/[0.16] sm:col-span-2">
            <p className={`${fira.className} text-[11px] font-medium uppercase tracking-wider text-[#f4f1ea]/85`}>
              {isEs ? "Mi rol y alcance" : "My role & scope"}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
              {isEs
                ? "Diseño y desarrollo del producto: interfaz Next.js, API .NET 9, catálogo SQLite, host WebView2, marcas en `brands/`, release portable para Windows y la capa cerebro en evolución. Un solo repositorio, sin bifurcar código por compañía."
                : "End-to-end product design: Next.js UI, .NET 9 API, SQLite catalog, WebView2 host, `brands/` flavors, portable Windows release, and the evolving brain layer. One repository, no per-company code forks."}
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors hover:border-white/[0.16]">
            <div>
              <p className={`${fira.className} text-[11px] font-medium uppercase tracking-wider text-[#f4f1ea]/85`}>
                {isEs ? "Estado" : "Status"}
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <p className="text-sm font-medium text-white">
                  {isEs ? "Fase 1–2 en producto · v0.1.6" : "Phases 1–2 shipped · v0.1.6"}
                </p>
              </div>
            </div>
            <a
              href="https://github.com/Ian9Franco/companion_explorer/commits/main/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#f4f1ea]/80 transition-colors hover:text-[#f4f1ea]"
            >
              <span>{isEs ? "Ver historial de commits" : "View commit history"}</span>
              <span>↗</span>
            </a>
          </div>
        </motion.section>

        <motion.section
          id="challenge"
          className="space-y-5 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className={styles.sectionBadge}>01</span>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {isEs ? "El desafío de ingeniería" : "The engineering challenge"}
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
            <p>
              {isEs
                ? "Quien guarda miles de fotos en disco no necesita otro visor lento: necesita ver la grilla al instante, filtrar por tipo y fecha, abrir el original sin esperar detrás de una cola de procesamiento, y saber que el programa no tocó sus carpetas. Smart Scan fallaba en el último punto de rendimiento percibido: un servidor de un hilo atendía UI y Pillow."
                : "Someone storing thousands of photos on disk does not need another slow viewer: they need an instant grid, filters by type and date, the original file without waiting behind a processing queue, and confidence the app never touched their folders. Smart Scan failed on perceived performance: one thread served both UI and Pillow."}
            </p>
            <p>
              {isEs
                ? "Companion separa presentación (Next.js), contrato HTTP (API en loopback) y trabajo de disco (.NET). La grilla solo pide filas visibles; el visor anima desde la tarjeta; el escaneo cataloga sin escribir en el árbol del usuario."
                : "Companion splits presentation (Next.js), HTTP contract (loopback API), and disk work (.NET). The grid only requests visible rows; the viewer animates from the card; scanning catalogs without writing into the user’s tree."}
            </p>
          </div>
        </motion.section>

        <motion.section
          id="layers"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="space-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className={styles.sectionBadge}>02</span>
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {isEs ? "Capas de dominio" : "Domain layers"}
              </h2>
            </div>
            <p className="mt-1 text-xs text-neutral-400 sm:text-sm">
              {isEs
                ? "Cuatro subsistemas con contratos claros entre UI y disco:"
                : "Four subsystems with clear contracts between UI and disk:"}
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5">
            {layers.map((layer, index) => (
              <motion.div
                key={layer.id}
                className={`${styles.layerCard} ${layer.borderColor}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className={styles.layerGlow} style={{ backgroundColor: layer.glowColor }} aria-hidden="true" />
                <div className="relative z-10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-base font-semibold text-white sm:text-lg">
                      <span className={`${fira.className} text-sm text-[#f4f1ea]`}>✦</span>
                      <span>{layer.name}</span>
                    </h3>
                    <span
                      className={`${fira.className} rounded-full border border-[#f4f1ea]/20 bg-[#f4f1ea]/10 px-2.5 py-0.5 text-[11px] text-stone-200`}
                    >
                      {layer.badge}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">{layer.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {layer.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className={`${fira.className} rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-neutral-300`}
                      >
                        ✓ {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="architecture"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className={styles.sectionBadge}>03</span>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {isEs ? "Arquitectura en tres piezas" : "Three-piece architecture"}
            </h2>
          </div>

          <div className="space-y-6 rounded-2xl border border-white/[0.08] bg-neutral-950/80 p-6 sm:p-7">
            <div className="grid grid-cols-1 gap-3.5 text-center sm:grid-cols-3">
              <div className={styles.archBox}>
                <p className={`${fira.className} text-[11px] font-semibold uppercase tracking-wider text-[#f4f1ea]/90`}>
                  {isEs ? "1. Presentación" : "1. Presentation"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                  {isEs ? "WebView2 · Next.js (dev) · export estático (ZIP)" : "WebView2 · Next.js (dev) · static export (ZIP)"}
                </p>
              </div>
              <div className={styles.archBus}>
                <p className={`${fira.className} text-[11px] font-semibold uppercase tracking-wider text-stone-200`}>
                  {isEs ? "2. Contrato HTTP" : "2. HTTP contract"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-300">
                  127.0.0.1:5080 · `MediaSource` · `/brand/*`
                </p>
              </div>
              <div className={styles.archBox}>
                <p className={`${fira.className} text-[11px] font-semibold uppercase tracking-wider text-[#f4f1ea]/90`}>
                  {isEs ? "3. Núcleo .NET" : "3. .NET core"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                  CatalogStore · ThumbnailService · BrainSearch
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">
              {isEs
                ? "El front no recorre el disco ni genera miniaturas. `page.tsx` concentra estado; `api.ts` traduce HTTP; el Host solo abre la ventana y reacciona a `brain-mode:on/off` para el icono de bandeja. Esa frontera evita volver al acoplamiento estilo Smart Scan."
                : "The front end never walks the disk or generates thumbnails. `page.tsx` holds UI state; `api.ts` speaks HTTP; the Host only opens the window and handles `brain-mode:on/off` for the tray icon. That boundary avoids Smart Scan–style coupling."}
            </p>
          </div>
        </motion.section>

        <motion.section
          id="brain"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="space-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className={styles.sectionBadge}>04</span>
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {isEs ? "Modo cerebro y reglas de operación" : "Brain mode & operating rules"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {constraints.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.14] sm:p-5"
              >
                <p className={`${fira.className} text-2xl font-bold tracking-tight text-white`}>{item.value}</p>
                <p className="mt-1 text-xs font-medium text-neutral-300">{item.label}</p>
                <p className={`${fira.className} mt-0.5 text-[10px] leading-snug text-stone-400`}>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-sky-500/20 bg-sky-950/20 p-5 sm:p-6">
            <p className={`${fira.className} mb-2 text-[11px] font-medium uppercase tracking-wider text-sky-300/90`}>
              {isEs ? "Invariante del cerebro" : "Brain invariant"}
            </p>
            <p className="text-sm italic leading-relaxed text-neutral-200 sm:text-base">
              {isEs
                ? "“Si el modelo cambia, no se escribe encima de un índice viejo.”"
                : "“If the model changes, it does not overwrite an old index.”"}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
              {isEs
                ? "Al activar cerebro, la UI cambia logo y favicon, persiste en `localStorage` y deja de mezclar búsqueda textual con semántica. El worker de embeddings y el índice sobre todos los medios siguen en roadmap — el explorador ya funciona sin ellos."
                : "Brain mode swaps logo and favicon, persists in `localStorage`, and stops mixing text search with semantic search. The embedding worker and full-library index remain on the roadmap — the explorer already works without them."}
            </p>
          </div>
        </motion.section>

        <motion.section
          id="stack"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className={styles.sectionBadge}>05</span>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {isEs ? "Stack tecnológico" : "Technology stack"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js (App Router)",
              "React",
              "TypeScript",
              "C# / .NET 9",
              "SQLite",
              "WebView2",
              "ONNX (roadmap)",
              "Windows shell thumbnails",
            ].map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </motion.section>

        <motion.div
          className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
            <span>{isEs ? "Volver al portafolio" : "Return to portfolio"}</span>
          </Link>
          <motion.div className="flex flex-wrap items-center gap-3">
            <a href="/api/download/companion-explorer" className={liveStyles.downloadButton}>
              <Download className={`h-3.5 w-3.5 ${liveStyles.downloadIcon}`} aria-hidden="true" />
              <span>{isEs ? "Descargar Windows" : "Download for Windows"}</span>
            </a>
            <a
              href="https://github.com/Ian9Franco/companion_explorer"
              target="_blank"
              rel="noopener noreferrer"
              className={liveStyles.githubButton}
            >
              <Image src="/icons/readme.png" alt="" width={14} height={14} className={liveStyles.githubIcon} />
              <span>GitHub</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
}