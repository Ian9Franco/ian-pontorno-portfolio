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
      title: isEs ? "Meta Ads: System User vs User Token y tandas de 10" : "Meta Ads: System User vs User Token & batch-of-10 control",
      text: isEs
        ? "Separé las credenciales por flavor mediante un mapa estricto (META_TOKEN_ENV_BY_FLAVOR, sin fallback cruzado) y tokens cifrados por agencia en flavor_meta_credentials. Donde hay System User Token (solo ads_read, sin vencimiento) corre un cron diario automático seguro; donde solo hay User Token personal (como Fanger) el cron queda bloqueado por código y solo permite tandas manuales de máximo 10 clientes con ciclo persistido en localStorage (recuerda faltantes y última tanda aunque pasen meses), selector supermanual de clientes y backfill opcional de 30 días (misma cantidad de requests que 7 días para comparativas semanales y mensuales)."
        : "I isolated Meta credentials per flavor via a strict map (META_TOKEN_ENV_BY_FLAVOR, zero cross-fallback) plus encrypted per-agency rows in flavor_meta_credentials. Workspaces with a System User Token (read-only ads_read, non-expiring) safely run a daily cron; workspaces relying on a personal User Token (like Fanger) block cron in code and only allow manual batches of up to 10 clients with a localStorage-persisted cycle (remembers pending accounts and last batch even months later), a manual client picker, and optional 30-day initial backfill (same request count as 7 days for weekly/monthly comparisons).",
    },
    {
      title: isEs ? "Tour guiado nativo (spotlight + cursor fantasma + typewriter)" : "Native guided tour (spotlight + ghost cursor + typewriter)",
      text: isEs
        ? "En vez de sumar librerías pesadas, armé un tour de 17 pasos con Framer Motion que navega por toda la app, enfoca cada sección con un spotlight animado, mueve un cursor secundario con ripple visual y escribe el texto progresivamente con negritas tipadas (sin dangerouslySetInnerHTML), respetando prefers-reduced-motion y con versión bottom-sheet en mobile."
        : "Instead of pulling in a heavy tour library, I built a 17-step walkthrough in Framer Motion that routes across the entire app, tracks targets with an animated spotlight, moves a secondary ghost cursor with click ripples, and streams typed bold highlights safely (no dangerouslySetInnerHTML)—fully respecting prefers-reduced-motion and adapting to a bottom-sheet on mobile.",
    },
    {
      title: isEs ? "Lo que todavía está pendiente (sin vender humo)" : "What’s still in progress (no fake claims)",
      text: isEs
        ? "La integración de Pinterest API v5 (OAuth 2.0, cifrado, sync paginado con bookmark, favoritos y UI Masonry) ya está hecha y probada con Vitest. Mientras Pinterest aprueba el Acceso Trial —que habilita client_secret y destraba el 401 code: 3 en producción—, sumé un flujo para pegar y rotar el token desde la propia interfaz sin redeployar Vercel cada día."
        : "The Pinterest API v5 integration (OAuth 2.0, encryption, cursor-paginated sync, favorites, and Masonry UI) is built and unit-tested with Vitest. While Pinterest reviews Trial Access (which unlocks client_secret and clears the 401 code: 3 on production), I added an in-UI encrypted token rotation flow so I don’t have to redeploy Vercel every day.",
    },
  ]

  const dailyFlow = [
    {
      section: isEs ? "Dashboard (/)" : "Dashboard (/)",
      text: isEs
        ? "Arrancás el día ahí: saludo según la hora, toggle entre Todo el equipo y Mis tareas, píldoras con los últimos 4 clientes visitados (con dropdown de solo-clic para no saltar por accidente), pulso de carga por integrante, mini-calendario real para sumar entregas rápido y la Dynamic Island flotando con agenda, presencia, Spotify e ícono animado del clima de Buenos Aires."
        : "Your day starts here: time-aware greeting, Team vs. My Tasks toggle, the 4 most recently visited clients (click-only dropdown so hovering never hijacks context), member workload dots, a real mini-calendar for quick entries, and the floating Dynamic Island with agenda, presence, Spotify, and an animated Buenos Aires weather icon.",
    },
    {
      section: isEs ? "Planificador (/planner)" : "Planner (/planner)",
      text: isEs
        ? "Tres vistas sobre el mismo calendario real: Agenda Visual (días 01–31), Semana Drag & Drop y Mes Drag & Drop. Cada pieza vive con plataforma, conteos PUB / DIS / VID, links de Drive y estado. A fin de mes generás el Informe Mensual en PDF A4 con la identidad del flavor y sin páginas en blanco."
        : "Three views anchored to the real calendar: Visual Agenda (days 01–31), Drag & Drop Week, and Drag & Drop Month. Each deliverable tracks platform, PUB / DIS / VID counts, Drive refs, and status. At month-end, the A4 PDF report prints with the active flavor branding and zero blank pages.",
    },
    {
      section: isEs ? "Clientes 360° (/clients/[id])" : "360° Clients (/clients/[id])",
      text: isEs
        ? "Entrás a una cuenta y en Resumen & Radar ves todo junto sin hacer scroll infinito: contactos copiables en un clic, protocolo, brief, estrategia, Instagram orgánico propio (con historias del día bajo demanda), y hasta 3 competidores en simultáneo. Al lado tenés Marketing & Ads (Meta Ads cacheado con gráficos área/línea), Sitio web (Tiendanube OAuth con tabla de ventas colapsable) e Historial Git que registra cada edición o cambio detectado."
        : "Open an account and Summary & Radar puts everything in view without endless scrolling: one-click copyable contacts, response protocol, brief, strategy, the client’s own Instagram (with on-demand daily Stories), and up to 3 competitors side by side. Beside it sit Marketing & Ads (cached Meta Ads with area/line charts), Website (Tiendanube OAuth with a collapsible sales table), and a Git-style diff history logging every edit and detected change.",
    },
    {
      section: isEs ? "Tareas (/tasks)" : "Tasks (/tasks)",
      text: isEs
        ? "Dos formas bien diferenciadas de trabajar: modo Tablero con tarjetas Liquid Glass 3D (hacés clic en cualquier lado para girarlas y ver detalles, hilo y adjuntos) y modo Lista tipo acordeón con hover luminoso EdgeLight y ordenamiento por cliente o antigüedad. Desde ahí vinculás archivos de Drive o Pines de Pinterest, tomás tareas sin asignar, dejás comentarios en tiempo real y ves quién leyó cada hilo."
        : "Two genuinely distinct workflows: Board mode with Liquid Glass 3D flip cards (click anywhere to flip for details, threads, and attachments) and List mode as an accordion with EdgeLight hover glow, sortable by client or recency. You can link Drive files or Pinterest Pins, claim unassigned work, comment in realtime, and see read receipts.",
    },
    {
      section: isEs ? "Recursos, Drive y Pinterest (/resources)" : "Resources, Drive & Pinterest (/resources)",
      text: isEs
        ? "Carpetas GlassFolder para links y SOPs, categorías editables y acceso directo a dos bibliotecas: Google Drive (con caché SWR instantáneo y ventanas flotantes de vista previa que siguen abiertas aunque cierres el panel) y Pinterest API v5 en grilla Masonry nativa con búsqueda, filtros por integrante/tablero/fecha y favoritos."
        : "GlassFolder cards for links and SOPs, editable categories, and direct access to two libraries: Google Drive (instant SWR cache plus persistent floating preview windows that stay open after closing the drawer) and Pinterest API v5 in a native Masonry grid with search, member/board/date filters, and favorites.",
    },
    {
      section: isEs ? "Chat integrado como eje de todo (/team)" : "Integrated chat as the hub (/team)",
      text: isEs
        ? "Todo lo que vive en la app se puede mandar directo al chat para conversarlo sin copiar links ni sacar capturas: tareas del tablero (Compartir en Equipo), publicaciones e historias de Instagram (con miniatura desde la credencial colgante), archivos y carpetas de Drive, y mensajes que se guardan como nota fija en la ficha del cliente. Funciona por canales generales, por cliente o DM, con respuestas citadas, @menciones, recibos de lectura, imágenes comprimidas a WebP y llamadas rápidas a Google Meet con notificación push y mail. Es más Slack que WhatsApp: chat web en tiempo real para equipo interno — la arquitectura completa está en la sección Chat integrado más abajo."
        : "Everything in the app can be sent straight into chat to discuss without screenshots or pasted links: board tasks (Share to Team), Instagram posts and stories (with thumbnail from the hanging badge), Drive files/folders, and messages that can be pinned directly back to a client’s dossier. Supports general, client, and DM channels with quoted replies, @mentions, read receipts, client-side WebP images, and quick Google Meet invites with push and email. It’s closer to Slack than WhatsApp—a realtime web team chat; see Integrated Chat below for the full architecture.",
    },
    {
      section: isEs ? "Bitácora y Comisiones (/bitacora · /commissions)" : "Activity Log & Commissions (/bitacora · /commissions)",
      text: isEs
        ? "En Bitácora cada integrante revisa su propio mes (y los admins comparan todo el equipo) con enlaces directos a cada pieza y exportación a PDF. En Comisiones se calculan automáticamente los honorarios a partir de los entregables PUB / DIS / VID cargados en el planificador."
        : "Activity Log lets each member review their month (while admins compare the whole team) with direct links to every piece and PDF export. Commissions automatically calculate payouts straight from the planner’s PUB / DIS / VID deliverables.",
    },
  ]

  const chatArchitecture = [
    {
      title: isEs ? "Slack en el navegador, no WhatsApp" : "Slack in the browser, not WhatsApp",
      text: isEs
        ? "Funciona como una app de chat web real en tiempo real, pensada para equipo interno: canales, DMs y contexto de clientes, sin pretender ser mensajería móvil E2EE ni app nativa con conexión permanente en segundo plano."
        : "It behaves like a genuine realtime web chat app built for internal teams—channels, DMs, and client context—without pretending to be mobile E2EE messaging or a native app with always-on background connections.",
    },
    {
      title: isEs ? "Dónde corre cada capa" : "Where each layer runs",
      text: isEs
        ? "Interfaz y lógica en Vercel (Next.js), navegador o PWA con Service Worker (sw.js) para notificaciones. Datos, tiempo real y archivos en Supabase: Postgres (chat_channels, team_messages, channel_reads, client_saved_messages), Storage privado chat-media-private con links firmados que vencen a los 15 minutos, y Web Push (push_subscriptions, push_dispatches)."
        : "UI and product logic on Vercel (Next.js), browser or PWA with a Service Worker (sw.js) for notifications. Data, realtime, and files on Supabase: Postgres (chat_channels, team_messages, channel_reads, client_saved_messages), private Storage chat-media-private with 15-minute signed URLs, and Web Push (push_subscriptions, push_dispatches).",
    },
    {
      title: isEs ? "Qué pasa cuando mandás un mensaje" : "What happens when you send a message",
      text: isEs
        ? "Se persiste en Postgres y al mismo tiempo se emite por WebSockets de Supabase Realtime (broadcast por agencia en team:<agencia> y por DM en dm:<canal>), así el resto lo ve al instante sin recargar. El mismo socket lleva presencia online / meeting con la pestaña abierta; channel_reads alimenta no leídos y recibos. Si la otra persona tiene la app cerrada pero activó push, entra Web Push."
        : "It lands in Postgres and is broadcast over Supabase Realtime WebSockets (agency channel team:<flavor> and DM channel dm:<channel>), so everyone sees it instantly without a refresh. The same socket tracks online / meeting presence while the tab is open; channel_reads powers unread state and read receipts. If the recipient closed the app but enabled push, Web Push fires.",
    },
    {
      title: isEs ? "Diferencias honestas vs WhatsApp" : "Honest gaps vs WhatsApp",
      text: isEs
        ? "Sin cifrado extremo a extremo: mensajes en Supabase protegidos por login y RLS por agencia, modelo Slack. Depende del navegador o PWA — en iPhone las push suelen requerir agregar a la pantalla de inicio. Alcance más liviano: texto, emojis, imágenes/GIFs, canales y notas en ficha de cliente; sin audios, llamadas ni cola offline si se corta internet."
        : "No end-to-end encryption—messages live in your Supabase project behind login and per-agency RLS, Slack-style. Browser/PWA dependent—on iPhone, push usually needs Add to Home Screen. Lighter scope: text, emojis, images/GIFs, channels, and client dossier notes; no voice notes, calls, or robust offline queue when connectivity drops.",
    },
  ]

  const uiCraftPoints = [
    {
      title: isEs ? "Credenciales colgantes con física de péndulo" : "Pendulum-physics hanging badges",
      text: isEs
        ? "No quería otro modal negro aburrido para ver posts e historias. Armé un visor con forma de credencial colgada del borde superior con dos cordones SVG dinámicos, gravedad, rebote y rotación calculados con motion values y requestAnimationFrame. Podés arrastrarla desde el cordón a cualquier punto del borde superior, navegar carruseles (con auto-avance cada 2 s, pausa manual y salto automático entre posts al llegar al borde), abrir 2 en simultáneo en desktop o 1 centrada y liviana en mobile, y compartir directo a una tarea, planificador o chat."
        : "I didn’t want another generic black lightbox for posts and stories. I built a hanging lanyard badge anchored to the top edge by two dynamic SVG cords, with gravity, bounce, and tilt driven by motion values and requestAnimationFrame. Drag it by the cord along the top edge, step through carousels (auto-advance every 2s, manual override, seamless jump to previous/next post at edges), open 2 side by side on desktop or 1 centered on mobile, and share straight into a task, planner entry, or chat.",
    },
    {
      title: isEs ? "Liquid Glass 3D, GlassFolder y EdgeLight" : "Liquid Glass 3D, GlassFolder & EdgeLight",
      text: isEs
        ? "Iteré decenas de veces las tarjetas hasta que cada vista se sienta táctil: en Tablero son flip-cards 3D de vidrio líquido sin botones extra para girar; en Lista son acordeones limpios sin left-borders pesados; y en Recursos y Dashboard las carpetas GlassFolder tienen hojas internas que se abren en abanico al pasar el cursor. El mismo borde luminoso reactivo (EdgeLight) y los dropdowns custom con contraste adaptado unifican toda la app sin depender de selects nativos rotos en modo oscuro."
        : "I iterated on the cards dozens of times until every view felt tactile: Board uses 3D Liquid Glass flip cards with no extra flip button; List uses clean accordions without heavy left borders; and Resources & Dashboard use GlassFolder cards whose inner sheets fan out on hover. A shared reactive EdgeLight glow and theme-aware custom dropdowns unify the whole app—ditching ugly native selects in dark mode.",
    },
    {
      title: isEs ? "Movimiento consistente y scroll propio" : "Consistent motion & custom momentum scroll",
      text: isEs
        ? "Cada drawer (Drive, Notificaciones, Historial) cierra igual de suave que abre. Las columnas de tareas comparten un hook reutilizable de scroll suave con inercia proporcional a la velocidad de la rueda. La sidebar tiene íconos rotativos desfasados en Recursos (carpeta, Pinterest, YouTube, Drive) y Clientes (equipo, Facebook, Tiendanube, Instagram) que la mantienen viva sin distraer, todo respetando prefers-reduced-motion."
        : "Every drawer (Drive, Notifications, History) animates out just as smoothly as it opens. Task columns share a reusable smooth wheel-scroll hook whose momentum scales with wheel velocity. The sidebar uses staggered rotating icons on Resources (folder, Pinterest, YouTube, Drive) and Clients (team, Facebook, Tiendanube, Instagram) to feel alive without distracting—all honoring prefers-reduced-motion.",
    },
    {
      title: isEs ? "3 horarios invertidos + 4 estaciones + clima real" : "3 inverted themes + 4 seasons + live weather",
      text: isEs
        ? "El modo Noche invierte la sidebar y la Dynamic Island a marfil sobre fondo borgoña oscuro. Eso me obligó a auditar contrastes uno por uno (desde el ícono de clima y las notificaciones hasta los switches y los botones). Encima corren las 4 estaciones de Argentina con acumulación abajo (nieve, hojas, pétalos y efecto de verano) y un overlay de lluvia exclusivo cuando llueve en Buenos Aires."
        : "Night mode inverts the sidebar and Dynamic Island to ivory against deep burgundy, forcing a painstaking contrast pass on every control (weather icon, notifications, switches, badges, dropdowns). Layered on top are Argentina’s 4 seasons with bottom accumulation plus a live rain overlay whenever it’s raining in Buenos Aires.",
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
                ["uso-diario", "Uso diario"],
                ["chat", "Chat integrado"],
                ["ui-ux", "Estética y motion"],
                ["free-tier", "Estrategia Free Tier"],
                ["decisiones", "Seguridad y técnica"],
                ["flavors", "Multi-flavor"],
                ["stack", "Stack real"],
              ]
            : [
                ["origen", "From FNGest"],
                ["uso-diario", "Daily Flow"],
                ["chat", "Integrated chat"],
                ["ui-ux", "UI/UX & Motion"],
                ["free-tier", "Free-tier Strategy"],
                ["decisiones", "Security & Tech"],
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

        <section id="uso-diario" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>02</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs
                ? "Cómo se usa la app en un día normal"
                : "What a normal day inside the app looks like"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4a4843] sm:text-base">
            {isEs
              ? "Más allá de la arquitectura, todo se pensó alrededor del flujo real de una agencia chica: entrar a ver qué vence hoy, abrir la ficha del cliente sin perder el hilo, mover tareas, revisar competencia y compartir referencias en segundos."
              : "Beyond architecture, everything was shaped around a small agency’s actual workday: check what’s due today, open a client dossier without losing context, move tasks, check competitors, and drop references in seconds."}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {dailyFlow.map((step) => (
              <article key={step.section} className={styles.card}>
                <h3 className="text-sm font-bold text-[#141413]">{step.section}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4a4843] sm:text-sm">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="chat" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>03</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs
                ? "Chat integrado: Slack en el navegador, no WhatsApp"
                : "Integrated chat: Slack in the browser, not WhatsApp"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4a4843] sm:text-base">
            {isEs
              ? "Reemplacé grupos de WhatsApp y links pegados por un eje de conversación conectado al resto del producto. La especificación técnica vive también en el repo (docs/CHAT-INTEGRADO.md)."
              : "I replaced WhatsApp groups and pasted links with a conversation hub wired into the rest of the product. The technical spec also lives in the repo (docs/CHAT-INTEGRADO.md)."}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {chatArchitecture.map((item) => (
              <article key={item.title} className={styles.card}>
                <h3 className="text-sm font-bold text-[#141413]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4a4843] sm:text-sm">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="ui-ux" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>04</span>
            <h2 className="text-xl font-bold text-[#141413] sm:text-2xl">
              {isEs
                ? "Estética, animaciones y obsesión por la UI/UX"
                : "Aesthetics, motion & relentless UI/UX iteration"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4a4843] sm:text-base">
            {isEs
              ? "No se trataba solo de cambiar colores por agencia. La interfaz pasó por cientos de iteraciones reales de uso: si un foco de input se recortaba, si un dropdown perdía contraste en modo Noche, si el scroll se sentía frenado o si un modal en mobile quedaba incómodo, se rehacía hasta que se sintiera natural. Cada animación cumple una función de feedback o jerarquía."
              : "This was never just about swapping brand colors per agency. The interface went through relentless real-world iteration: if an input focus ring clipped, a dropdown lost contrast in Night mode, wheel scrolling felt sluggish, or a mobile preview felt cramped, it got rebuilt until it felt effortless. Every animation earns its place through feedback or hierarchy."}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {uiCraftPoints.map((pt) => (
              <article key={pt.title} className={styles.card}>
                <h3 className="text-sm font-bold text-[#141413]">{pt.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4a4843] sm:text-sm">
                  {pt.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="free-tier" className="space-y-4 border-t border-[#e6e2d8] pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>05</span>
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
            <span className={styles.badge}>06</span>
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
            <span className={styles.badge}>07</span>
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
            <span className={styles.badge}>08</span>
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
              "Supabase Realtime (team:<flavor> + dm:<channel>)",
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
