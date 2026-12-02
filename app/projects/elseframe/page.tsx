"use client"

import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { CaseStudyBack } from "@/components/case-study-back"
import styles from "./elseframe.module.css"

type CharacterSheet = {
  src: string
  label: string
  w: number
  h: number
  tall?: boolean
}

const covers = [
  { src: "/images/elseframe/cover-primer-vuelo.webp", label: "Primer Vuelo" },
  { src: "/images/elseframe/cover-distrito-nulo.webp", label: "Distrito Nulo" },
  { src: "/images/elseframe/cover-hush.webp", label: "Hush" },
  { src: "/images/elseframe/cover-beyonders.webp", label: "Beyonders" },
]

const cast = [
  {
    name: "Ian · Vesperwing",
    layout: "wide-text-rest" as const,
    sheets: [
      { src: "/images/elseframe/vesperwing/ian_sheet.webp", label: "Ian", w: 1536, h: 1024 },
      { src: "/images/elseframe/vesperwing/ian_gym_sheet.webp", label: "Ian · gym", w: 1448, h: 1086 },
      { src: "/images/elseframe/vesperwing/vesperwing_sheet.webp", label: "Vesperwing", w: 1491, h: 1055 },
    ],
    es: "El único que no muta. Uandi se puso delante en la fuga y se quedó con el golpe. Ian se nombra solo, como quien diseña un traje. “No necesito más poder. Necesito que la gente deje de tomar malas decisiones.” La ficha civil es campera negra, lentes y cargo. El gym es el cuerpo sin el traje. Vesperwing es el Mark que usa: negro, chevron verde, capucha y capa.",
    en: "The only one who does not mutate. Uandi stepped in front during the escape and took the hit. Ian names himself, the way he would design a suit. “I don't need more power. I need people to stop making bad decisions.” The civilian sheet is the black jacket, glasses, and cargos. The gym sheet is the body without the suit. Vesperwing is the Mark he wears: black, green chevron, hood, and cape.",
  },
  {
    name: "Sofi · Dusk",
    layout: "text-wides" as const,
    sheets: [
      { src: "/images/elseframe/dusk/sofi_sheet.webp", label: "Sofi", w: 1536, h: 1024 },
      { src: "/images/elseframe/dusk/dusk__sheet.webp", label: "Dusk", w: 1536, h: 1024 },
    ],
    es: "Es Dusk, no Hush. Es de la realidad a la que cayeron. Escucha a través de la pared: en la ficha civil el sonido le llega al oído y, cuando satura, se toma la cabeza. Lleva auriculares, bufanda y, en la variante de trabajo, katanas a la espalda. El traje Dusk cierra eso: capucha, máscara, dos espadas, y el pulso en el pecho.",
    en: "She is Dusk, not Hush. She is from the reality they fell into. She hears through the wall: on the civilian sheet the sound reaches her ear and, when it overloads, she holds her head. Headphones, a scarf, and, in the work variant, katanas on her back. The Dusk suit closes that: hood, mask, two swords, and the pulse in the chest.",
  },
  {
    name: "Jaz · Sigil",
    layout: "wide-text-rest" as const,
    sheets: [
      { src: "/images/elseframe/sigil/jaz_work_sheet.webp", label: "Jaz", w: 1536, h: 1024 },
      { src: "/images/elseframe/sigil/Sigil_sheet_.webp", label: "Sigil", w: 1448, h: 1086 },
    ],
    es: "En la calle es la de la carpeta, el café y el blazer. Arma la identidad falsa de Ian: cuentas, deudas, historial. Es quien descubre que Parker vendió lo que decía que le habían robado. Sigil es el otro cuerpo: runas doradas, capa de geometría y lentes ámbar. No muta por el accidente. Estudia el símbolo.",
    en: "On the street she is the one with the folder, the coffee, and the blazer. She builds Ian's false identity: accounts, debts, a history. She is the one who finds out Parker sold what he said had been stolen. Sigil is the other body: gold runes, a geometry cape, and amber lenses. She does not mutate from the accident. She studies the symbol.",
  },
  {
    name: "Mati · Farsight",
    layout: "wide-then-side" as const,
    sheets: [
      { src: "/images/elseframe/farsight/mati.webp", label: "Mati", w: 1448, h: 1086 },
      { src: "/images/elseframe/farsight/farsight_close_sheet.webp", label: "Farsight", w: 1024, h: 1536, tall: true },
    ],
    es: "El poder no viene de los Backrooms. El cuerpo es un nexo, y en este Mati sale por los ojos. El visor lo hizo Vesperwing para que esa presión tenga una válvula. Julián no usa el alias. Para él sigue siendo el Mati. En Morphos mete un cassette de verdad.",
    en: "The power does not come from the Backrooms. The body is a nexus, and in this Mati it leaves through the eyes. Vesperwing built the visor so that pressure has a valve. Julián does not use the alias. To him he is still Mati. On Morphos he puts in a real cassette.",
  },
  {
    name: "Julián · Bandit",
    layout: "wide-text-rest" as const,
    sheets: [
      { src: "/images/elseframe/bandit/julian_new_sheet.webp", label: "Julián", w: 1536, h: 1024 },
      { src: "/images/elseframe/bandit/Julian_chef_sheet.webp", label: "Julián · cocina", w: 1491, h: 1055 },
      { src: "/images/elseframe/bandit/bandit.webp", label: "Bandit", w: 1448, h: 1086 },
    ],
    es: "El nombre sale de una mesa, no del poder. Ian, después de un plan absurdo: “Él es literalmente un wildcard.” Hay ficha de calle y ficha de cocina, porque en Dumbo alguien tiene que hacer el guiso. Bandit es el traje. El glitch es cian y magenta. En el piloto no lo controla: el primer desfase es pánico en un callejón.",
    en: "The name comes from a table, not from the power. Ian, after an absurd plan: “He is literally a wildcard.” There is a street sheet and a kitchen sheet, because in Dumbo someone has to cook the stew. Bandit is the suit. The glitch is cyan and magenta. In the pilot he does not control it: the first phase-shift is panic in an alley.",
  },
  {
    name: "Uandi · Aegis",
    layout: "side-then-wide" as const,
    sheets: [
      { src: "/images/elseframe/aegis/Uandi-style-sheet.webp", label: "Uandi", w: 1122, h: 1402, tall: true },
      { src: "/images/elseframe/aegis/aegis.webp", label: "Aegis", w: 1448, h: 1086 },
    ],
    es: "No acumula el golpe: se enoja. La rabia sube la fuerza y cierra la herida. En Dumbo dobla un cuchillo de cocina sin querer. Alguien dice que es un escudo. Después: “No es un escudo. Es una maldita Aegis.” A los demás les dice Bub.",
    en: "He does not store the hit: he gets angry. The anger raises the strength and closes the wound. In Dumbo he bends a kitchen knife without meaning to. Someone says he is a shield. Later: “He isn't a shield. He's a goddamn Aegis.” He calls the others Bub.",
  },
]

export default function ElseframeCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  const pieces = [
    {
      name: "CinematicReader",
      badge: "focusY · zoomRects",
      text: isEs
        ? "CinematicReader no trata la página como un PDF. Cada parada lee panel.focusY (0–1) y zoomRects; si no hay lista, cae al zoomRect legado. posY del globo, si falta, es focusY × 100. Pinch en el teléfono, rueda en escritorio. ThoughtBubble, susurro, grito, neón y SFX son tipos de globo, no un tema visual."
        : "CinematicReader does not treat the page as a PDF. Each stop reads panel.focusY (0–1) and zoomRects; if the list is missing it falls back to the legacy zoomRect. A balloon posY, when absent, is focusY × 100. Pinch on a phone, wheel on desktop. ThoughtBubble, whisper, shout, neon, and SFX are balloon types, not a visual theme.",
    },
    {
      name: "useDialogueEditor",
      badge: "posY · tail · Bézier",
      text: isEs
        ? "Los globos se guardan en porcentajes del panel, no en píxeles, para que el CDN no mueva la geometría. La cola sale de tailY hacia quien habla, como Bézier. Arrastrar una parada reescribe zoomRects y borra zoomRect. El mismo lienzo de ReaderCanvas lee y edita."
        : "Balloons are stored as percentages of the panel, not pixels, so a CDN cannot shift the geometry. The tail leaves tailY toward the speaker, as a Bézier. Dragging a stop rewrites zoomRects and clears zoomRect. The same ReaderCanvas reads and edits.",
    },
    {
      name: "unlockRules.ts",
      badge: "localStorage",
      text: isEs
        ? "Dossiers, blueprints y la línea de tiempo no están abiertos de entrada. UNLOCK_RULES en lib/characterData/unlockRules.ts mira capítulos leídos. El progreso vive en localStorage. El lore entra cuando la regla del capítulo lo dice."
        : "Dossiers, blueprints, and the timeline are not open up front. UNLOCK_RULES in lib/characterData/unlockRules.ts watches finished chapters. Progress lives in localStorage. Lore enters when that chapter rule says so.",
    },
    {
      name: "readerUtils",
      badge: "NEXT_PUBLIC_ASSETS_BASE_URL",
      text: isEs
        ? "Si NEXT_PUBLIC_ASSETS_BASE_URL está puesto, la página sale de ElseframeComics-assets-v1 vía jsDelivr. El repo de la app guarda el lector, el editor y las guías. Las páginas publicadas viven en el otro. Sharp y ffmpeg comprimen antes de subir. El editor sigue en 0–100."
        : "When NEXT_PUBLIC_ASSETS_BASE_URL is set, the page comes from ElseframeComics-assets-v1 through jsDelivr. The app repo keeps the reader, the editor, and the guides. The published pages live in the other one. Sharp and ffmpeg compress before upload. The editor still speaks 0–100.",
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
                ? "Elseframe es el cómic. Los Pibes salen rotos de los Backrooms y cada saga les cobra el cuerpo: Distrito Nulo en una Nueva York gris, Primer Vuelo en las carreras de Tokio, Beyonders cuando Morphos despega y Ian llega tarde al techo. Está publicado para leerse. Esta página es el escritorio: sagas, fichas, la mesa de guion y el lector."
                : "Elseframe is the comic. Los Pibes come out of the Backrooms already broken, and each saga charges them in the body: Distrito Nulo in a gray New York, Primer Vuelo in the Tokyo races, Beyonders when Morphos lifts off and Ian reaches the roof too late. It is published to be read. This page is the desk: sagas, sheets, the writing table, and the reader."}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="https://elseframe-comics.vercel.app/" target="_blank" rel="noopener noreferrer" className={styles.readButton}>
                <span>{isEs ? "Leer" : "Read"}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/Ian9Franco/ElseframeComics" target="_blank" rel="noopener noreferrer" className={styles.repoButton}>
                GitHub
              </a>
              <a href="https://github.com/Ian9Franco/ElseframeComics-assets-v1" target="_blank" rel="noopener noreferrer" className={styles.repoButton}>
                Assets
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
            {(isEs
              ? [["sagas", "Sagas"], ["desk", "Mesa"], ["craft", "Constructo"], ["pieces", "Lector"], ["sheets", "Pibes"]]
              : [["sagas", "Sagas"], ["desk", "Desk"], ["craft", "Construct"], ["pieces", "Reader"], ["sheets", "Cast"]]
            ).map(([id, label], i) => (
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

        <section id="sagas" className="space-y-4">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120c]">
            {isEs ? "Tres sagas, en orden" : "Three sagas, in order"}
          </h2>
          <div className="grid gap-3">
            <article className={styles.card}>
              <h3 className="font-extrabold uppercase text-[#1a120c]">Distrito Nulo</h3>
              <p className={`${styles.muted} mt-2 text-sm leading-relaxed sm:text-base`}>
                {isEs
                  ? "Sofi se va a Tokio. Ian, Uandi y Julián vuelven a una Nueva York gris, a la base de Dumbo, a una heladera vacía y a un partido. Un cable de grúa cede. Uandi se mete debajo de las vigas y el metal se dobla en los antebrazos. Julián gana una partida en Hell's Kitchen y, en el callejón, el puñetazo del otro le atraviesa un eco cian y magenta. En la cocina, el guiso hierve hasta que Uandi suelta la olla. Ian sigue humano: sensores, GhostLens, y un tubo con remanente del universo 5458. El tono es el costo de guardar energía que no es de este cuerpo."
                  : "Sofi leaves for Tokyo. Ian, Uandi, and Julián come back to a gray New York, the Dumbo base, an empty fridge, and a match on TV. A crane cable snaps. Uandi steps under the beams and the metal bends around his forearms. Julián wins a hand in Hell's Kitchen and, in the alley, the other man's punch passes through a cyan and magenta echo. In the kitchen the stew boils until Uandi drops the pot. Ian is still human: sensors, GhostLens, and a vial of what remains of universe 5458. The tone is the cost of holding energy that does not belong to this body."}
              </p>
            </article>
            <article className={styles.card}>
              <h3 className="font-extrabold uppercase text-[#1a120c]">Primer Vuelo</h3>
              <p className={`${styles.muted} mt-2 text-sm leading-relaxed sm:text-base`}>
                {isEs
                  ? "Casi dos años después. Ian es ingeniero de Norman Parker y cree que el laboratorio protege a los demás. Reconoce piezas suyas en autos de carreras clandestinas de Tokio. Viaja como un técnico endeudado. Jaz le arma la identidad falsa: cuentas, deudas, historial. En el circuito están Brooke, BYTE, Daichi y Ren. El GT-R plateado gana por centímetros y vuelve destrozado. Brooke tenía guardado un Skyline R34 azul. Sofi, ya como Dusk, lo intercepta con la katana: un nombre falso no esconde un rostro. Jaz descubre que Parker no sufrió un robo. Vendió la tecnología. Ian los había anotado como piloto, taller, proveedor y vehículo."
                  : "Almost two years later. Ian is Norman Parker's engineer and believes the lab protects the others. He recognizes his own parts in Tokyo street-race cars. He travels as a technician in debt. Jaz builds the false identity: accounts, debts, a history. On the circuit are Brooke, BYTE, Daichi, and Ren. The silver GT-R wins by centimeters and comes back wrecked. Brooke had kept a blue R34 Skyline aside. Sofi, already as Dusk, intercepts him with the katana: a false name does not hide a face. Jaz finds out Parker was not robbed. He sold the technology. Ian had filed them as driver, shop, supplier, and car."}
              </p>
            </article>
            <article className={styles.card}>
              <h3 className="font-extrabold uppercase text-[#1a120c]">Beyonders</h3>
              <p className={`${styles.muted} mt-2 text-sm leading-relaxed sm:text-base`}>
                {isEs
                  ? "Parker presenta los trajes de Bandit y Farsight, y Morphos como nave habitable. Mati deja las llaves. Julián se despide de Severine. La nave despega. Ian no atiende el teléfono. Cuando Vesperwing y Jaz llegan al techo, Morphos ya no está. Él baja a Parker Tower con un cable, no volando, y le pide a Jaz que no lo siga porque Parker la conoce. Adentro, Bandit y Farsight creen que pilotan. La IA corrige todo en silencio. Mati mete un cassette. Julián deja la foto de Severine en la consola. El capítulo, hoy, está cerrado hasta la página 10 del acto 2: señal perdida. Lo que sigue está escrito y todavía no está dibujado."
                  : "Parker presents the Bandit and Farsight suits, and Morphos as a ship you can live in. Mati leaves the keys. Julián says goodbye to Severine. The ship lifts off. Ian does not pick up. When Vesperwing and Jaz reach the roof, Morphos is already gone. He drops toward Parker Tower on a line, not flying, and tells Jaz not to follow because Parker knows her. Inside, Bandit and Farsight think they are flying. The AI corrects everything in silence. Mati puts a cassette in. Julián leaves Severine's photo on the console. The chapter, today, is locked through act 2 page 10: signal lost. What comes next is written and not drawn yet."}
              </p>
            </article>
          </div>
          <a href="https://elseframe-comics.vercel.app/" className={styles.readButton}>
            <span>{isEs ? "Leer las sagas" : "Read the sagas"}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section id="desk" className="space-y-3">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120c]">
            {isEs ? "La mesa de guion" : "The writing desk"}
          </h2>
          <p className={`${styles.muted} text-sm leading-relaxed sm:text-base`}>
            {isEs
              ? "La trama determina qué sucede. El personaje determina qué significa. La escena determina qué cambia. La página determina qué mostramos. La viñeta determina dónde mira el lector. Si una escena no cambia información, relación o decisión, sobra. El balance que uso como alarma, no como fórmula: 35% personaje, 25% conflicto, 20% trama, 10% mundo, 10% respiración. Veinte páginas de conspiración piden que alguien se coma una pizza."
              : "Plot determines what happens. Character determines what it means. The scene determines what changes. The page determines what we show. The panel determines where the reader looks. If a scene changes neither information, nor a relationship, nor a decision, it does not earn the page. The balance I use as an alarm, not a formula: 35% character, 25% conflict, 20% plot, 10% world, 10% breath. Twenty pages of conspiracy means someone has to eat a pizza."}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                ["Hickman", isEs ? "¿Qué cambió en el tablero y no vuelve atrás? Parker no pierde la tecnología: la vende. Morphos ya despegó." : "What changed on the board and does not come back? Parker does not lose the technology: he sells it. Morphos has already lifted off."],
                ["Moore", isEs ? "¿Qué rima con otra página, y qué poder se desarma? El portarretratos de Sofi se cae cuando Uandi empuja a Julián. La foto es el contrapunto del golpe." : "What rhymes with another page, and what power comes apart? Sofi's framed photo falls when Uandi shoves Julián. The photo is the counterpoint to the hit."],
                ["Gillen", isEs ? "¿Qué quiere uno del otro y no va a decir? Ian anota a Brooke, Daichi y Ren como recursos. Después ya no puede mirarlos así, y sigue sin contarles la verdad." : "What does one of them want from the other and will not say? Ian files Brooke, Daichi, and Ren as resources. Later he cannot look at them that way, and he still does not tell them the truth."],
                ["Fraction", isEs ? "La heladera vacía, la Corona, el cuchillo doblado, el cassette. Si no hay una molestia de cuerpo, la página es un informe." : "The empty fridge, the Corona, the bent knife, the cassette. If there is no bodily annoyance, the page is a report."],
                ["Whedon", isEs ? "En una mesa de tres a seis, nadie asiente en cadena. Julián mira el partido. Uandi cocina. Ian mide. Sofi ya se fue. Jaz arma papeles falsos desde otro cuarto." : "At a table of three to six, nobody nods down the line. Julián watches the match. Uandi cooks. Ian measures. Sofi has already left. Jaz builds false papers from another room."],
                ["Waid", isEs ? "¿Se entiende qué se pierde? El GT-R gana y vuelve hecho pedazos. Brooke sale ilesa por poco. La victoria no es el punto. El costo sí." : "Is it clear what gets lost? The GT-R wins and comes back in pieces. Brooke gets out unhurt by a little. The win is not the point. The cost is."],
              ] as const
            ).map(([name, line]) => (
              <article key={name} className={styles.card}>
                <h3 className="font-extrabold uppercase text-[#1a120c]">{name}</h3>
                <p className={`${styles.muted} mt-2 text-sm leading-relaxed`}>{line}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="craft" className="space-y-3">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120c]">
            {isEs ? "Constructo narrativo, prompt, render" : "Narrative construct, prompt, render"}
          </h2>
          <div className={`${styles.muted} space-y-3 text-sm leading-relaxed sm:text-base`}>
            <p>
              {isEs
                ? "Chat 1 no manda el guion al modelo de imagen. Cierra la secuencia y escribe el bloque CONSTRUCTO NARRATIVO: contexto inmediato, personajes y estado, función (información, relación o decisión), dueño emocional con estado inicial → final, herramienta autoral, beats, información retenida, continuidad crítica y diálogos para rotular. Si dos instrucciones chocan, gana este orden: la instrucción actual, el canon de la saga, el brief de la página, la guía, el default."
                : "Chat 1 does not send the script to the image model. It closes the sequence and writes the NARRATIVE CONSTRUCT block: immediate context, characters and state, function (information, relationship, or decision), emotional owner with initial → final state, authorial tool, beats, withheld information, critical continuity, and dialogue lines to letter. If two instructions collide, this order wins: the current instruction, saga canon, the page brief, the guide, the default."}
            </p>
            <p>
              {isEs
                ? "Chat 2 no arranca por el número de viñetas. Pregunta qué instantes se ven, quién posee la página y qué recurso lleva el cambio. Declara Base Render (bloque 76A) o Emphasis (bloque 76B). Base es el default: tinta negra de calibre variable, cel shading de 2 a 3 tonos, un highlight amplio por plano, acabado seco de imprenta. Emphasis conserva esa base y suma rim y bloom solo alrededor de una fuente emisiva real. Si la página no es inequívocamente un shock, Base. En duda, Base. El diálogo no describe lo que la viñeta ya muestra."
                : "Chat 2 does not start from the panel count. It asks which instants are shown, who owns the page, and which device carries the change. It declares Base Render (block 76A) or Emphasis (block 76B). Base is the default: variable-width black ink, 2-to-3-tone cel shading, one broad highlight per plane, dry print finish. Emphasis keeps that base and adds rim and bloom only around a real emissive source. If the page is not unequivocally a shock, Base. When in doubt, Base. Dialogue does not describe what the panel already shows."}
            </p>
            <p>
              {isEs
                ? "Chat 3 ejecuta el prompt cerrado. No reinterpreta la historia, no cambia el número ni el orden de viñetas, no sube el Render Mode para que se vea más épico. Si el prompt llega sin modo, aplica Base y avisa la omisión."
                : "Chat 3 executes the closed prompt. It does not reinterpret the story, change the panel count or reading order, or raise the Render Mode so it looks more epic. If the prompt arrives without a mode, it applies Base and flags the omission."}
            </p>
            <p>
              {isEs
                ? "Referencia dual. Grupo A, el sheet: identidad. Cara, proporciones, ropa, color local, props. Se descarta el acabado, la luz de estudio y la pose. Si el sheet es 3D, se redibuja en tinta 2D. Grupo B, style anchor: D0 cotidiano y micro-expresión, D1 escena coral, S5 masas de negro, A9 escorzo 2D (no el personaje de la muestra), C10 masas de color. Aporta peso de línea y cel shading. No aporta personajes ni composición. Lienzo de página, portada y contraportada: vertical, ~0.71 (1055×1491) o 2:3 (1024×1536), eje vertical entre 1500 y 1600 px. Sheet: 16:9, 4:3 o 1:1. Master en PNG. El negative va siempre: no 3D, no CGI, no globos, no texto. Excepciones: 76E, copy literal de contraportada; 76F, placa de locación, una sola vez. Hickman, Moore, Gillen, Fraction, Whedon y Waid entran en el campo 5 del constructo. No se copian al prompt visual."
                : "Dual reference. Group A, the sheet: identity. Face, proportions, clothes, local color, props. Finish, studio light, and pose are discarded. If the sheet is 3D, it is redrawn in 2D ink. Group B, style anchor: D0 everyday life and micro-expression, D1 ensemble scene, S5 black masses, A9 2D foreshortening (not the sample character), C10 color masses. It supplies line weight and cel shading. It does not supply characters or composition. Page, cover, and back-cover canvas: vertical, ~0.71 (1055×1491) or 2:3 (1024×1536), vertical axis between 1500 and 1600 px. Sheet: 16:9, 4:3, or 1:1. Master as PNG. The negative always goes in: no 3D, no CGI, no balloons, no text. Exceptions: 76E, literal back-cover copy; 76F, a location card, once. Hickman, Moore, Gillen, Fraction, Whedon, and Waid go in field 5 of the construct. They are not copied into the visual prompt."}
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

        <section id="sheets" className="space-y-5">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#1a120c]">
              {isEs ? "Los Pibes — Grupo A" : "Los Pibes — Group A"}
            </h2>
            <p className={`${styles.muted} text-sm leading-relaxed sm:text-base`}>
              {isEs
                ? "Cada bloque es una persona. La ficha de calle fija cara, ropa y color. La ficha del alias fija el traje. Ninguna fija la tinta: si el acabado parece 3D, la página lo redibuja. Ian es Vesperwing. Sofi es Dusk. Jaz es Sigil. Mati es Farsight. Julián es Bandit. Uandi es Aegis."
                : "Each block is one person. The street sheet locks face, clothes, and color. The alias sheet locks the suit. Neither locks the ink: if the finish looks 3D, the page redraws it. Ian is Vesperwing. Sofi is Dusk. Jaz is Sigil. Mati is Farsight. Julián is Bandit. Uandi is Aegis."}
            </p>
          </div>
          <div className={styles.castStage}>
          {cast.map((person) => (
            <article key={person.name} className={styles.castBlock}>
              <h3 className={styles.castName}>{person.name}</h3>
              <div className={styles.castBody}>
                <div className={styles.castRow}>
                  {person.sheets.map((sheet: CharacterSheet) => (
                    <figure key={sheet.src} className={`${styles.castSheet} ${sheet.tall ? styles.castTall : styles.castWide}`}>
                      <Image
                        src={sheet.src}
                        alt={`${person.name} — ${sheet.label}`}
                        width={sheet.w}
                        height={sheet.h}
                        sizes={sheet.tall ? "(max-width: 700px) 42vw, 10rem" : "(max-width: 700px) 50vw, 18rem"}
                      />
                      <figcaption>{sheet.label}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className={`${styles.muted} ${styles.castCopy} text-sm leading-relaxed`}>
                  {isEs ? person.es : person.en}
                </p>
              </div>
            </article>
          ))}
          </div>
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