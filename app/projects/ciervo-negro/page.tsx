"use client"

import Image from "next/image"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { Tag } from "@/components/tag"
import liveStyles from "@/components/live-demo-button.module.css"
import { CaseStudyBack } from "@/components/case-study-back"
import styles from "./ciervo-negro.module.css"

const clubs = [
  "Boca",
  "River",
  "Independiente",
  "Racing",
  "San Lorenzo",
  "Vélez",
  "Huracán",
  "Argentinos",
  "Banfield",
  "Belgrano",
  "Chacarita",
  "Morón",
  "Estudiantes",
  "Gimnasia",
  "Lanús",
  "Newell's",
  "Central",
  "Temperley",
]

export default function CiervoNegroCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  return (
    <main className={`${styles.page} min-h-screen px-5 pb-16 pt-20 sm:px-8`}>
      <CaseStudyBack />
      <div className="relative z-10 mx-auto max-w-4xl space-y-12 sm:space-y-16">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-white/10 pb-8">
          <div className="min-w-0 space-y-4">
            <p className={styles.kicker}>
              {isEs ? "Freelance · 1 semana · Tiendanube" : "Freelance · 1 week · Tiendanube"}
            </p>
            <h1 className={styles.title}>Ciervo Negro</h1>
            <p className={styles.lede}>
              {isEs
                ? "Ecommerce de camisetas retro organizado por club. El brief priorizaba la identidad del hincha —equipo y edición— frente a un recorrido de catálogo genérico. En una semana definí la jerarquía de la home, la navegación por club, el bloque de drops Herencia y la ficha de producto apoyada en lo que Tiendanube ya ofrece: stock, cuotas y promos por cantidad, sin modificar el checkout nativo."
                : "Retro jersey ecommerce organized by club. The brief prioritized fan identity—team and edition—over a generic catalog path. In one week I shaped the home hierarchy, club navigation, Herencia drop block, and product page around what Tiendanube already provides: stock, installments, and quantity promos, leaving the native checkout unchanged."}
            </p>
            <div className="flex flex-wrap gap-2">
              {["Tiendanube", "Ecommerce UX", "Theme design", "Mobile-first"].map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <a
              href="https://www.ciervonegro.com.ar/"
              target="_blank"
              rel="noopener noreferrer"
              className={liveStyles.liveButton}
            >
              <span>{isEs ? "Tienda en vivo" : "Live store"}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <Image
            src="/images/projects/ciervo-negro.webp"
            alt="Ciervo Negro"
            width={120}
            height={120}
            className="h-24 w-24 rounded-lg border border-white/15 bg-black object-contain p-2"
          />
        </header>

        <div className={styles.navWrap}>
          <nav className={styles.nav} aria-label={isEs ? "Secciones" : "Sections"}>
            {(isEs
              ? [
                  ["brief", "Brief"],
                  ["clubs", "Clubes"],
                  ["drops", "Drops"],
                  ["product", "Ficha"],
                  ["scope", "Alcance"],
                ]
              : [
                  ["brief", "Brief"],
                  ["clubs", "Clubs"],
                  ["drops", "Drops"],
                  ["product", "PDP"],
                  ["scope", "Scope"],
                ]
            ).map(([id, label], i) => (
              <a key={id} href={`#${id}`} className={styles.pill}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.label}>{label}</span>
              </a>
            ))}
          </nav>
        </div>

        <section id="brief" className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>01</span>
            <h2 className="text-lg font-bold uppercase tracking-tight text-white">
              {isEs ? "Qué había que resolver" : "What had to be solved"}
            </h2>
          </div>
          <p className={`${styles.muted} text-sm leading-relaxed sm:text-base`}>
            {isEs
              ? "El catálogo abarca muchos clubes y talles, pero quien entra suele llegar con una intención clara: su equipo, una edición retro y su talle. La home no podía leerse como un grid neutro. Debía destacar el drop activo (Herencia), reforzar el eslogan de marca («Tus colores, todos los días») y conducir hacia el listado por club sin perder la sensación de colección limitada."
              : "The catalog spans many clubs and sizes, but visitors typically arrive with clear intent: their team, a retro edition, and their size. The home could not read as a neutral grid. It needed to highlight the active drop (Herencia), reinforce the brand line (“Your colors, every day”), and lead into the club list while keeping a limited-collection feel."}
          </p>
        </section>

        <section id="clubs" className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>02</span>
            <h2 className="text-lg font-bold uppercase tracking-tight text-white">
              {isEs ? "Comprá por club" : "Shop by club"}
            </h2>
          </div>
          <p className={`${styles.muted} text-sm leading-relaxed sm:text-base`}>
            {isEs
              ? "La entrada principal es una rejilla de clubes argentinos, visible de inmediato, no un menú lateral secundario. Cada chip abre la vitrina filtrada por equipo. En móvil los nombres se parten en dos líneas cuando hace falta. El recorrido apunta a un solo paso: elegir club y ver las camisetas correspondientes."
              : "The primary entry is a grid of Argentine clubs, immediately visible—not a secondary sidebar menu. Each chip opens the storefront filtered by team. On mobile, names wrap to two lines when needed. The path is one step: choose a club and see its jerseys."}
          </p>
          <div className={styles.clubGrid} aria-hidden="true">
            {clubs.map((club) => (
              <span key={club} className={styles.clubChip}>
                {club}
              </span>
            ))}
          </div>
        </section>

        <section id="drops" className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>03</span>
            <h2 className="text-lg font-bold uppercase tracking-tight text-white">
              {isEs ? "Drop Herencia" : "Herencia drop"}
            </h2>
          </div>
          <p className={`${styles.muted} text-sm leading-relaxed sm:text-base`}>
            {isEs
              ? "Herencia Retro funciona como bloque propio sobre el catálogo general. Los accesos «Ver Herencia» y «Drop Herencia» concentran la atención en la edición vigente cuando el negocio lo define; así el cliente puede destacar lanzamientos sin reordenar manualmente todo el inventario cada semana."
              : "Herencia Retro sits as its own block above the general catalog. The “View Herencia” and “Herencia drop” entry points focus attention on the current edition when the business chooses; the client can spotlight launches without manually reshuffling the full inventory each week."}
          </p>
          <article className={styles.card}>
            <h3 className={`${fira.className} text-xs font-bold uppercase tracking-wider text-[#facc15]`}>
              {isEs ? "Packaging con foto" : "Photo packaging"}
            </h3>
            <p className={`${styles.muted} mt-2 text-sm leading-relaxed`}>
              {isEs
                ? "La personalización de la caja no se configura en el checkout de Tiendanube. Una vez confirmada la compra, el cliente envía por correo la imagen y el número de pedido. En la tienda ese flujo postventa está explicado con el mismo nivel de detalle que el resto de la oferta, para alinear expectativas antes del pago."
                : "Box customization is not configured in Tiendanube’s checkout. After the order is confirmed, the customer emails their image and order number. The storefront explains that post-purchase flow with the same level of detail as the rest of the offer, so expectations are clear before payment."}
            </p>
          </article>
        </section>

        <section id="product" className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>04</span>
            <h2 className="text-lg font-bold uppercase tracking-tight text-white">
              {isEs ? "Ficha de producto" : "Product card"}
            </h2>
          </div>
          <p className={`${styles.muted} text-sm leading-relaxed sm:text-base`}>
            {isEs
              ? "Cada ficha muestra precio de referencia tachado, porcentaje de descuento, cuotas sin interés y envío gratis cuando la plataforma lo habilita. El selector de talle queda junto al CTA principal. Los avisos de última unidad y stock bajo provienen del inventario de Tiendanube; el diseño los sitúa en el recorrido visual previo a «Agregar al carrito»."
              : "Each product page shows strikethrough reference price, discount percentage, interest-free installments, and free shipping when the platform enables them. The size selector sits beside the primary CTA. Last-unit and low-stock notices come from Tiendanube inventory; the layout places them on the visual path before “Add to cart.”"}
          </p>
        </section>

        <section id="scope" className="space-y-3 border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>05</span>
            <h2 className="text-lg font-bold uppercase tracking-tight text-white">
              {isEs ? "Alcance y límites" : "Scope and limits"}
            </h2>
          </div>
          <p className={`${styles.muted} text-sm leading-relaxed sm:text-base`}>
            {isEs
              ? "Alcance del trabajo: diseño y maquetado en Tiendanube —tipografía, jerarquía, bloques de home, UX de colecciones y textos de apoyo (packaging, promociones). Checkout, pagos y logística permanecen en la implementación estándar del SaaS. Plazo de entrega: una semana. No hay repositorio público; la referencia operativa es la tienda en producción."
              : "Project scope: design and layout on Tiendanube—typography, hierarchy, home blocks, collection UX, and supporting copy (packaging, promotions). Checkout, payments, and logistics remain on the SaaS default implementation. Delivery timeline: one week. There is no public repository; the live store is the operational reference."}
          </p>
        </section>
      </div>
    </main>
  )
}