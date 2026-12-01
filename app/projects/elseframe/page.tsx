"use client"

import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { CaseStudyBack } from "@/components/case-study-back"
import styles from "./elseframe.module.css"

const covers = [
  { src: "/images/elseframe/cover-primer-vuelo.webp", label: "Primer Vuelo" },
  { src: "/images/elseframe/cover-distrito-nulo.webp", label: "Distrito Nulo" },
  { src: "/images/elseframe/cover-hush.webp", label: "Hush" },
  { src: "/images/elseframe/cover-beyonders.webp", label: "Beyonders" },
]

const sheets = [
  { src: "/images/elseframe/sheet-vesperwing.webp", name: "Vesperwing" },
  { src: "/images/elseframe/sheet-aegis.webp", name: "Aegis" },
  { src: "/images/elseframe/sheet-volvo.webp", name: "Outrider" },
  { src: "/images/elseframe/sheet-julian.webp", name: "Bandit" },
  { src: "/images/elseframe/sheet-mati.webp", name: "Farsight" },
  { src: "/images/elseframe/sheet-sofi.webp", name: "Dusk" },
]

export default function ElseframeCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  const pieces = [
    {
      name: isEs ? "Lector cinemático" : "Cinematic reader",
      badge: "focusY · zoomRects",
      text: isEs
        ? "La página no se scrollea como un PDF. El lector salta entre viñetas con zoom, paneo y máscaras de spoiler. En el teléfono, pinch-to-zoom; en escritorio, la rueda. Bangers, Anime Ace y Orbitron, y los globos de pensamiento, susurro, grito, neón y SFX, son puesta en escena."
        : "A page is not scrolled like a PDF. The reader jumps between panels with zoom, pan, and spoiler masks. Pinch-to-zoom on a phone, the wheel on desktop. Bangers, Anime Ace, and Orbitron, plus thought, whisper, shout, neon, and SFX balloons, are staging.",
    },
    {
      name: isEs ? "Editor de diálogo y cámara" : "Dialogue and camera editor",
      badge: "Bézier · snap",
      text: isEs
        ? "Los globos se arrastran en porcentajes, así el CDN no rompe la geometría. La cola es una Bézier hacia quien habla. Las paradas de cámara se reordenan como rectángulos de zoom. El mismo lienzo lee y dirige."
        : "Balloons drag in percentages, so a CDN does not break the geometry. The tail is a Bézier toward the speaker. Camera stops reorder as zoom rectangles. The same canvas reads and directs.",
    },
    {
      name: isEs ? "Hub V.O.P.S." : "V.O.P.S. hub",
      badge: "unlockRules",
      text: isEs
        ? "Dossiers, blueprints y la línea de tiempo se abren al terminar capítulos. La regla está en unlockRules.ts y el progreso en localStorage. El lore aparece cuando la historia lo gana."
        : "Dossiers, blueprints, and the timeline open when chapters are finished. The rule is in unlockRules.ts and progress in localStorage. Lore appears when the story earns it.",
    },
    {
      name: isEs ? "Páginas fuera del bundle" : "Pages off the bundle",
      badge: "jsDelivr · Sharp",
      text: isEs
        ? "NEXT_PUBLIC_ASSETS_BASE_URL apunta a un repo de assets y jsDelivr. Sharp y ffmpeg comprimen antes de publicar. El editor sigue hablando en 0–100."
        : "NEXT_PUBLIC_ASSETS_BASE_URL points at an asset repo and jsDelivr. Sharp and ffmpeg compress before publish. The editor still speaks 0–100.",
    },
  ]

  return (
    <main className={`${styles.page} min-h-screen px-4 pb-16 pt-20 sm:px-8`}>
      <CaseStudyBack />
      <div className="relative z-10 mx-auto max-w-5xl space-y-10 sm:space-y-14">
        <div className="flex flex-wrap items-center justify-end gap-3">
          <span className={`${styles.badge} ${fira.className}`}>{isEs ? "Número 01 · Elseframe" : "Issue 01 · Elseframe"}</span>
        </div>

        <section className={styles.hero}>
          <div className="space-y-4">
            <p className={styles.kicker}>Elseframe Comics</p>
            <h1 className={styles.title}>ELSE<br />FRAME</h1>
            <p className={styles.lede}>
              {isEs
                ? "La trama decide qué pasa. El personaje, qué significa. La viñeta, dónde mira el lector. Estas portadas y estos sheets son el canon que el lector y el editor tienen que obedecer."
                : "Plot decides what happens. Character decides what it means. The panel decides where the reader looks. These covers and sheets are the canon the reader and the editor have to obey."}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://elseframe-comics.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.readButton}>
                <span>{isEs ? "Leer" : "Read"}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/Ian9Franco/ElseframeComics" target="_blank" rel="noopener noreferrer" className={styles.repoButton}>
                GitHub
              </a>
            </div>
          </div>
          <div className={styles.covers}>
            {covers.map((cover) => (
              <figure key={cover.src} className={styles.cover}>
                <Image src={cover.src} alt={cover.label} width={480} height={720} />
                <figcaption className={styles.coverLabel}>{cover.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className={styles.navWrap}>
          <nav className={styles.nav} aria-label={isEs ? "Secciones" : "Sections"}>
            {(isEs ? [["covers", "Portadas"], ["sheets", "Fichas"], ["craft", "Oficio"], ["pieces", "Piezas"]] : [["covers", "Covers"], ["sheets", "Sheets"], ["craft", "Craft"], ["pieces", "Pieces"]]).map(([id, label], i) => (
              <a key={id} href={`#${id}`} className={styles.pill}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.label}>{label}</span>
              </a>
            ))}
          </nav>
        </div>

        <section id="covers" className={styles.bubble}>
          <p className={`${fira.className} mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9f1239]`}>
            {isEs ? "Regla madre" : "Root rule"}
          </p>
          <p className="text-lg font-semibold leading-snug text-[#1a120c] sm:text-xl">
            {isEs
              ? "Antes de preguntar qué tiene que pasar, preguntar cómo lo vive cada personaje."
              : "Before asking what has to happen, ask how each character lives it."}
          </p>
        </section>

        <section id="sheets" className="space-y-3">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120c]">
            {isEs ? "Fichas del elenco" : "Cast sheets"}
          </h2>
          <div className={styles.sheets}>
            {sheets.map((sheet) => (
              <figure key={sheet.src} className={styles.sheet}>
                <Image src={sheet.src} alt={sheet.name} width={640} height={800} />
                <figcaption>{sheet.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="craft" className="space-y-3">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120c]">
            {isEs ? "Tres chats, un house style" : "Three chats, one house style"}
          </h2>
          <div className={`${styles.muted} space-y-3 text-sm leading-relaxed sm:text-base`}>
            <p>
              {isEs
                ? "El guion no entra directo al modelo de imagen. El chat de narrativa cierra la escena y entrega un constructo. El chat de prompts lo convierte en una página: cuántas viñetas, quién es el dueño emocional, qué recurso visual lleva el cambio, y si el render es Base o Emphasis. El chat de generación no reescribe la historia: entinta. Un sheet aporta identidad (cara, traje, color) y se descarta su acabado. Una página publicada aporta solo tinta, peso de línea y cel shading de dos o tres tonos. Si el sheet parece 3D, se redibuja."
                : "The script does not go straight into the image model. The narrative chat closes the scene and hands over a construct. The prompt chat turns it into a page: how many panels, who owns it emotionally, which visual device carries the change, and whether the render is Base or Emphasis. The generation chat does not rewrite the story: it inks. A sheet supplies identity (face, costume, color) and its finish is discarded. A published page supplies only ink, line weight, and two-to-three-tone cel shading. If the sheet looks 3D, it gets redrawn."}
            </p>
            <p>
              {isEs
                ? "Los autores de referencia son herramientas, no un disfraz. Hickman cuando el tablero tiene que cambiar de verdad. Moore cuando una escena tiene que rimar con otra y desmontar un poder. Gillen para lo que un personaje quiere y no dice. Fraction para el cansancio y el detalle mundano. Whedon para que un grupo de tres a seis no hable como un solo coro. Waid cuando el dilema moral tiene que sentirse. No se nombran en el prompt visual. El cómic es vertical por defecto, proporción de página americana, y el diálogo no describe lo que la viñeta ya muestra."
                : "The reference writers are tools, not a costume. Hickman when the board has to actually change. Moore when a scene has to rhyme with another and take a power apart. Gillen for what a character wants and will not say. Fraction for fatigue and the mundane detail. Whedon so a group of three to six does not speak as one chorus. Waid when the moral stake has to be felt. Their names stay out of the visual prompt. The comic is vertical by default, American page proportion, and dialogue does not describe what the panel already shows."}
            </p>
          </div>
        </section>

        <section id="pieces" className="grid gap-3 sm:grid-cols-2">
          {pieces.map((piece) => (
            <article key={piece.name} className={styles.card}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-extrabold uppercase text-[#1a120c]">{piece.name}</h3>
                <span className={`${fira.className} text-[11px] font-bold text-[#9f1239]`}>{piece.badge}</span>
              </div>
              <p className={`${styles.muted} mt-2 text-sm leading-relaxed`}>{piece.text}</p>
            </article>
          ))}
        </section>

        <p className={`${fira.className} text-xs font-bold uppercase tracking-wider text-[#4a372c]`}>
          Next.js 16.2 · React 19 · Three.js · Framer Motion · Sharp · Howler · Zod · OpenAI
        </p>

        <Link href="/" className="inline-block border-[3px] border-[#1a120c] bg-[#facc15] px-3 py-1.5 text-sm font-extrabold uppercase text-[#1a120c] shadow-[3px_3px_0_#1a120c]">
          {isEs ? "Volver" : "Back"}
        </Link>
      </div>
    </main>
  )
}