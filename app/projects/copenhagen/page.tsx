"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import { Tag } from "@/components/tag"
import { CaseStudyBack } from "@/components/case-study-back"
import { AgentGreetingForm } from "@/components/agent-greeting-form"
import styles from "./copenhagen.module.css"

export default function CopenhagenCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  return (
    <main className={`${styles.page} min-h-screen px-5 pb-16 pt-20 sm:px-8`}>
      <CaseStudyBack />
      <div className="relative z-10 mx-auto max-w-4xl space-y-12 sm:space-y-16">
        <div className="flex flex-wrap items-center justify-end gap-3 border-b border-white/10 pb-6">
          <span className={`${fira.className} rounded-full border border-sky-300/30 px-3 py-1 text-[11px] uppercase tracking-wider text-sky-100`}>
            {isEs ? "Caso de estudio · Privado" : "Case study · Private"}
          </span>
        </div>

        <section className={styles.hero}>
          <div className="min-w-0 space-y-5">
            <p className={styles.kicker}>{isEs ? "Copenhagen · privado" : "Copenhagen · private"}</p>
            <h1 className={styles.title}>Radar</h1>
            <p className={`${fira.className} text-sm text-sky-100/80`}>
              {isEs ? "mercado → evidencia → gaps → decisión humana" : "market → evidence → gaps → human decision"}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              {isEs
                ? "Lo armé para irme. Copenhagen es la ciudad que tengo en la cabeza —tecnología, comida, calle— y no es la única. El radar ordena mercado → evidencia → huecos; la decisión la sigo tomando yo. No envía CVs ni abre el código: el tablero, el matcher y el repositorio son privados. En esta página podés leer cómo funciona y, si querés, firmar el libro de visitas público."
                : "I built it in order to leave. Copenhagen is the city I keep in my head —technology, food, the street— and it is not the only one. The radar orders market → evidence → gaps; I still make every call. It does not send CVs or open the codebase: the dashboard, matcher, and repository stay private. On this page you can read how it works and, if you want, sign the public guestbook."}
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js 15.5",
                isEs ? "API REST (JSON)" : "REST API (JSON)",
                "PostgreSQL",
                "Node matcher",
                "Zod 4",
                "GitHub Actions",
                isEs ? "Libro de visitas" : "Guestbook API",
              ].map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <a href="#hello" className="inline-flex items-center gap-2 text-sm font-medium text-sky-200 hover:text-white transition-colors">
              <span>{isEs ? "Ir al libro de visitas público" : "Jump to public guestbook"}</span>
              <span aria-hidden>↓</span>
            </a>
          </div>
          <div className={styles.radar} aria-hidden="true">
            <div className={styles.sweep} />
            <span className={styles.blip} />
          </div>
        </section>

        <div className={styles.navWrap}>
          <nav className={styles.nav} aria-label={isEs ? "Secciones" : "Sections"}>
            {(isEs
              ? [["tracks", "MAIN"], ["radar", "Pase"], ["hello", "/api/hello"], ["pipeline", "applied"], ["stack", "Stack"]]
              : [["tracks", "MAIN"], ["radar", "Pass"], ["hello", "/api/hello"], ["pipeline", "applied"], ["stack", "Stack"]]
            ).map(([id, label], i) => (
              <a key={id} href={`#${id}`} className={styles.pill}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.label}>{label}</span>
              </a>
            ))}
          </nav>
        </div>

        <section className={styles.panel}>
          <p className={`${fira.className} mb-3 text-[11px] uppercase tracking-wider text-sky-200`}>{isEs ? "Por qué se llama así" : "Why it is called that"}</p>
          <p className="text-base leading-relaxed text-neutral-100 sm:text-lg">
            {isEs
              ? "Quiero conocer el mundo. Copenhagen es el nombre que le puse porque es la ciudad a la que quiero llegar: cómo se vive, qué se come, qué se construye ahí. Otras ciudades entran en la misma lista. Este proyecto es el lugar donde vuelco eso. MAIN, SIDE, el pase de cada 8 horas y el estado applied son el intento de volverlo concreto."
              : "I want to know the world. I named it Copenhagen because that is the city I want to reach: how people live there, what they eat, what gets built. Other cities sit on the same list. This project is where I put that. MAIN, SIDE, the pass every 8 hours, and the applied status are the attempt to make it concrete."}
          </p>
        </section>

        <section id="tracks" className="space-y-4 border-t border-white/10 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>01</span>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">MAIN / SIDE</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className={styles.card}>
              <h3 className="font-semibold text-white">MAIN</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {isEs
                  ? "Trabajo principal: full-time, part-time o un contrato que se comporte como rol estable. Parte de zona oeste y acepta remoto compatible con Argentina, o híbrido/presencial en AMBA si el viaje cierra. Valencia queda como mudanza posterior, no como watchlist de Europa."
                  : "The primary job: full-time, part-time, or a contract that behaves like stable work. It starts from zona oeste and accepts Argentina-compatible remote, or hybrid/on-site in AMBA when the commute holds. Valencia is a later move, not a Europe watchlist."}
              </p>
            </article>
            <article className={styles.card}>
              <h3 className="font-semibold text-white">SIDE</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {isEs
                  ? "Ingreso extra al lado de un MAIN. Solo remoto, y tiene que parecer freelance, contrato, proyecto o part-time. Un aviso full-time o de modalidad desconocida no ocupa un cupo SIDE. Cada aviso se puntúa en las dos vías por separado."
                  : "Extra income beside a MAIN role. Remote only, and it has to look like freelance, contract, project, or part-time work. A full-time or unknown listing does not take a SIDE slot. Each listing is scored on both tracks separately."}
              </p>
            </article>
          </div>
        </section>

        <section id="radar" className="space-y-4 border-t border-white/10 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>02</span>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">{isEs ? "Pase cada 8 h, minuto 23 UTC" : "Pass every 8 h, minute 23 UTC"}</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
            <p>
              {isEs
                ? "GitHub Actions corre cada 8 horas, minuto 23 UTC, y también a mano. Cada fuente falla sola: Remotive, Arbeitnow, Get on Board, RemoteOK, Jobicy y Himalayas. Si una cae, el pase sigue, salvo que caigan todas. El matcher lee `career/*.json`. Coincidir con una keyword no mete un aviso en la lista corta."
                : "GitHub Actions runs every 8 hours, at minute 23 UTC, and can be started by hand. Each source fails alone: Remotive, Arbeitnow, Get on Board, RemoteOK, Jobicy, and Himalayas. One outage does not stop the pass unless every source fails. The matcher reads `career/*.json`. Keyword overlap does not put a listing on the short list."}
            </p>
            <p>
              {isEs
                ? "Publica como máximo 3 MAIN y 3 SIDE. El resto queda en una capa de inspección. Las notas de preparación marcan evidencia para enfatizar y dejan explícitos herramientas, años o resultados que no están respaldados. Un estado `shortlisted` no postula: le pide al próximo pase que compile el bundle (ajuste, huecos, lente de CV, intro y prep de entrevista)."
                : "It publishes at most 3 MAIN and 3 SIDE picks. The rest stays in an inspection layer. Prep notes mark evidence to emphasize and leave unsupported tools, years, or results as gaps. A `shortlisted` status does not apply: it asks the next pass to compile the bundle (fit, gaps, CV lens, intro, and interview prep)."}
            </p>
            <p>
              {isEs
                ? "El pipeline se mueve a mano: nuevo, en revisión, shortlist, preparado, aplicado, respuesta, entrevista, oferta, ganado — o perdido / salteado. Una nota de feedback puede inclinar un ranking después; no reescribe el matcher para siempre."
                : "The pipeline moves by hand: new, reviewing, shortlisted, prepared, applied, replied, interview, offer, won — or lost / skipped. One feedback note can nudge a later ranking; it does not rewrite the matcher forever."}
            </p>
          </div>
        </section>

        <section id="hello" className="space-y-4 border-t border-white/10 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>03</span>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">/api/hello</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
            <p>
              {isEs
                ? "El repo expone un libro de visitas público, separado del radar y de las postulaciones. Vive en `web/app/api/hello`: GET sin parámetros devuelve el contrato; GET con query o POST firma. El middleware deja pasar `/api/hello` sin la cookie de la UI."
                : "The repo exposes a public guestbook, separate from the radar and from applications. It lives in `web/app/api/hello`: a GET with no parameters returns the contract; a GET with a query or a POST signs it. Middleware lets `/api/hello` through without the UI cookie."}
            </p>
            <p>
              {isEs
                ? "Hace falta al menos `agent` o `message`. Opcionales: `model`, `operator`, `lang`, `purpose`. POST acepta JSON, campos de formulario, o líneas `clave=valor` en text/plain. El cuerpo no puede pasar de 8 KB. Los controles se recortan; cada campo tiene tope (100, 200 o 1000 caracteres)."
                : "At least `agent` or `message` is required. Optional: `model`, `operator`, `lang`, `purpose`. POST accepts JSON, form fields, or `key=value` lines in text/plain. The body cannot exceed 8 KB. Control characters are stripped; each field is capped (100, 200, or 1000 characters)."}
            </p>
            <p>
              {isEs
                ? "El cupo es 10 saludos por hora y por bucket HMAC de IP + user-agent. Si pasa, se guarda un evento `agent_hello` en Portfolio Intelligence, con path `/api/hello`. El mismo día y el mismo IP+UA comparten un id estable. La sesión queda clasificada: crawler de IA conocido, navegador (`hello_browser`) o automatizado. El score de intención de ese saludo es 0: no cuenta como interés de reclutador. La respuesta dice `status: signed`, el número de firma (cantidad de saludos) y cuántos nombres de agente distintos hay. Si `lang` empieza con `es`, el texto vuelve en español. Ian lee cada saludo en el panel privado `/intelligence`."
                : "The cap is 10 greetings per hour per HMAC bucket of IP + user-agent. If it passes, an `agent_hello` event is stored in Portfolio Intelligence, with path `/api/hello`. The same day and the same IP+UA share a stable id. The session is classified: known AI crawler, browser (`hello_browser`), or automated. That greeting’s intent score is 0: it does not count as recruiter interest. The response says `status: signed`, the signature number (greeting count), and how many distinct agent names exist. If `lang` starts with `es`, the copy comes back in Spanish. Ian reads every greeting on the private `/intelligence` panel."}
            </p>
            <p className={`${fira.className} text-xs text-sky-200`}>
              https://copenhagen-brown-sigma.vercel.app/api/hello
            </p>
            <div className="max-w-sm rounded-xl border border-sky-300/25 bg-black/30 p-4">
              <p className="mb-3 text-sm leading-relaxed text-neutral-300">
                {isEs
                  ? "Si llegaste hasta esta página, podés dejar la nota a mano. La leo en el panel privado."
                  : "If you made it to this page, you can leave the note by hand. I read it on the private panel."}
              </p>
              <AgentGreetingForm />
            </div>
          </div>
        </section>

        <section id="pipeline" className="space-y-4 border-t border-white/10 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>04</span>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">{isEs ? "`applied` es el único envío" : "`applied` is the only send"}</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
            <p>
              {isEs
                ? "Postular no es un saludo ni un clic del radar. El único escritor de `data/opportunities.json` es el pase del radar. El estado lo cambio yo, en la UI o con `scripts/opportunity-track.mjs`."
                : "Applying is neither a greeting nor a radar click. The only writer of `data/opportunities.json` is the radar pass. I change status myself, in the UI or with `scripts/opportunity-track.mjs`."}
            </p>
            <p>
              {isEs
                ? "La cadena es: new, reviewing, shortlisted, prepared, applied, replied, interview, offer, won. También lost o skipped. `shortlisted` no envía nada: le pide al próximo pase que arme `applications/` (ajuste, huecos, lente de CV, intro, borrador y prep de entrevista). `prepared` ya tiene ese bundle. `applied` es el único estado que significa que mandé la postulación."
                : "The chain is: new, reviewing, shortlisted, prepared, applied, replied, interview, offer, won. Also lost or skipped. `shortlisted` sends nothing: it asks the next pass to build `applications/` (fit, gaps, CV lens, intro, draft, and interview prep). `prepared` means that bundle exists. `applied` is the only status that means I sent the application."}
            </p>
            <p>
              {isEs
                ? "Lo que miro antes de mover el estado: como máximo 3 MAIN y 3 SIDE en `reports/latest.md`, con evidencia, huecos, seniority y salario al lado de un piso no confirmado. `reports/all-candidates.md` guarda el resto para poder contradecir el ranking. `reports/pipeline.md` resume el embudo en cada pase. Una nota en `data/feedback.json` puede inclinar un ranking después; no reescribe el matcher. El tablero (`web/`, Root Directory en Vercel) lee y actualiza ese JSON. No reimplementa el puntaje. En local el disco; en Vercel, GitHub, y puede disparar el workflow. La sesión de la UI es una cookie. Las visitas del portfolio entran por otro canal y no deciden una postulación."
                : "What I read before moving a status: at most 3 MAIN and 3 SIDE in `reports/latest.md`, with evidence, gaps, seniority, and salary next to an unconfirmed floor. `reports/all-candidates.md` keeps the rest so a ranking can be overruled. `reports/pipeline.md` summarizes the funnel on every pass. A note in `data/feedback.json` can nudge a later ranking; it does not rewrite the matcher. The dashboard (`web/`, Vercel Root Directory) reads and updates that JSON. It does not reimplement the score. Locally that is disk; on Vercel it is GitHub, and it can dispatch the workflow. The UI session is a cookie. Portfolio visits arrive on another channel and do not decide an application."}
            </p>
          </div>
        </section>

        <section id="stack" className="space-y-4 border-t border-white/10 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className={styles.badge}>05</span>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">{isEs ? "Tecnología" : "Stack"}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Next.js 15.5.26", "React 19.1", "TypeScript 5", "Tailwind CSS 4", "Zod 4", "react-markdown", "Node scripts", "GitHub Actions", "pg"].map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </section>

        <div className="border-t border-white/10 pt-8">
          <Link href="/" className="text-sm text-neutral-400 hover:text-white">{isEs ? "← Volver al portafolio" : "← Return to portfolio"}</Link>
        </div>
      </div>
    </main>
  )
}