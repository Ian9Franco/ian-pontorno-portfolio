"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Download } from "lucide-react"
import { motion } from "framer-motion"
import { useLanguage } from "@/components/language-context"
import { fira } from "@/lib/utils"
import styles from "./mim-case-study.module.css"
import liveStyles from "@/components/live-demo-button.module.css"
import { Tag } from "@/components/tag"
import animation from "@/components/mim-animation.module.css"

export default function MimCaseStudyPage() {
  const { language } = useLanguage()
  const isEs = language === "es"

  const domainEngines = [
    {
      id: "core",
      name: "MIM Core — Runtime Abstraction",
      badge: "FS · Logger · Settings",
      glowColor: "rgba(148, 163, 184, 0.35)",
      borderColor: "hover:border-slate-400/40",
      description: isEs
        ? "Capa compartida de filesystem, logger tipado y settings. Ningún motor de dominio importa UI: Core y el bus de eventos (`MimEventMap`) son el contrato común. Las fronteras de importación se verifican en CI con un linter AST."
        : "Shared filesystem, typed logger, and settings layer. Domain engines never import UI: Core and the typed event bus (`MimEventMap`) are the common contract. Import boundaries are enforced in CI with an AST linter.",
      highlights: isEs
        ? ["Cero ciclos entre motores", "lint:architecture en CI", "Aislamiento de fallos en observadores"]
        : ["No circular engine imports", "lint:architecture in CI", "Fault-isolated event observers"],
    },
    {
      id: "modpack",
      name: "Modpack Engine — Manifests & Build",
      badge: "Resolvers · Licenses · Loaders",
      glowColor: "rgba(56, 189, 248, 0.35)",
      borderColor: "hover:border-sky-500/40",
      description: isEs
        ? "Empaqueta modpacks (ZIP AllUser / AllHost), resuelve dependencias entre Forge, Fabric, NeoForge y Quilt, y audita licencias (ARR vs MIT/LGPL, incluyendo `quilt.mod.json`). Ataca el problema real de loaders incompatibles y assets que se desactivan en silencio."
        : "Builds modpacks (AllUser / AllHost ZIP), resolves dependencies across Forge, Fabric, NeoForge, and Quilt, and audits licenses (ARR vs MIT/LGPL, including `quilt.mod.json`). Targets real loader incompatibilities and silently disabled assets.",
      highlights: isEs
        ? ["Manifiestos multi-loader", "Auditoría de licencias", "Builder con reglas de resource packs"]
        : ["Multi-loader manifests", "License auditing", "Resource-pack compatibility rules"],
    },
    {
      id: "sage",
      name: "SAGE — Crash Intelligence",
      badge: "Deterministic Diagnostics + AI Explanation",
      glowColor: "rgba(99, 102, 241, 0.4)",
      borderColor: "hover:border-indigo-500/40",
      description: isEs
        ? "Pipeline determinista: parsea crash.log, clasifica 8 categorías (Mixin, conflictos de versión, OOM…), correlaciona frames con mods y puntúa evidencia. El LLM (`SageExplainer` / MIM-Bot) solo traduce el JSON ya verificado. La IA explica evidencia; no la inventa."
        : "Deterministic pipeline: parses crash.log, classifies 8 failure categories (Mixin, version conflict, OOM…), correlates frames to mods, and scores evidence. The LLM (`SageExplainer` / MIM-Bot) only translates an already-verified JSON report. AI explains evidence; it does not invent it.",
      highlights: isEs
        ? ["~0.018 ms media · 0.062 ms máx (sage-eval.md)", "100% Macro F1 · puerta 125 sintéticos", "84% Top-1 histórico (informativo)"]
        : ["~0.018 ms mean · 0.062 ms max (sage-eval.md)", "100% Macro F1 · 125-case synthetic gate", "84% historical Top-1 (informative)"],
    },
    {
      id: "aduana",
      name: "Aduana — Content-Addressed Storage",
      badge: "I/O & CAS Architecture",
      glowColor: "rgba(16, 185, 129, 0.35)",
      borderColor: "hover:border-emerald-500/40",
      description: isEs
        ? "Identidad criptográfica SHA-512 ≻ SHA-1. El mismo JAR servido por Modrinth y CurseForge con distinto nombre se desduplica; el mismo nombre con distinto hash nunca se colapsa. Caché indexada por mtime + size: ~7.7×–8.5× en benchmarks documentados (aduana.md / README)."
        : "Cryptographic identity SHA-512 ≻ SHA-1. The same JAR served by Modrinth and CurseForge under different names is deduplicated; matching names with different hashes never collapse. Cache keyed on mtime + size: ~7.7×–8.5× in documented benchmarks (aduana.md / README).",
      highlights: isEs
        ? ["SHA-1 2.083 MB/s · SHA-512 940 MB/s", "Hit rate de caché 99.4%", "Fast-path O(1) por nombre + hash"]
        : ["SHA-1 2,083 MB/s · SHA-512 940 MB/s", "99.4% cache hit rate", "O(1) name + hash fast-path"],
    },
    {
      id: "fomo",
      name: "FOMO Cloud — Distributed Synchronization",
      badge: "Distributed Systems & Realtime",
      glowColor: "rgba(139, 92, 246, 0.35)",
      borderColor: "hover:border-purple-500/40",
      description: isEs
        ? "Offline-first entre Desktop y MIM Hub (PWA). Mutaciones optimistas < 8 ms en IndexedDB, cola FIFO, LWW con desempate UUID, rollback si RLS rechaza, y claves de idempotencia. PostgreSQL con políticas reales `auth.uid()` — no placeholders."
        : "Offline-first between Desktop and MIM Hub (PWA). Optimistic mutations < 8 ms in IndexedDB, FIFO replay, LWW with UUID tie-break, rollback if RLS rejects, and idempotency keys. PostgreSQL policies use real `auth.uid()` — not placeholders.",
      highlights: isEs
        ? ["42 ms broadcast WebSocket", "< 8 ms UI optimista", "Replay de 50 mutaciones en 180 ms"]
        : ["42 ms WebSocket broadcast", "< 8 ms optimistic UI", "50-mutation replay in 180 ms"],
    },
    {
      id: "security",
      name: "Security Engine — Static JVM Analysis",
      badge: "Application Security & Sandboxing",
      glowColor: "rgba(244, 63, 94, 0.35)",
      borderColor: "hover:border-rose-500/40",
      description: isEs
        ? "Inspección estática de bytecode (sin ejecutar JARs): ProcessBuilder, droppers de consola, JNI, reflexión y sockets. 19 IOCs reales (Fracturiser, Necro RAT) con hash dual SHA-1/SHA-256. Electron con `sandbox`, `contextIsolation` y `nodeIntegration: false`."
        : "Static bytecode inspection (JARs are never executed): ProcessBuilder, console droppers, JNI, reflection, and sockets. 19 real IOCs (Fracturiser, Necro RAT) with dual SHA-1/SHA-256 hashing. Electron runs with `sandbox`, `contextIsolation`, and `nodeIntegration: false`.",
      highlights: isEs
        ? ["19 firmas de malware reales", "Threat score 0–100 con evidencia", "Sin ejecución de bytecode"]
        : ["19 real malware signatures", "0–100 threat score with evidence", "No bytecode execution"],
    },
    {
      id: "nbt",
      name: "NBT Rescue — Binary Data Recovery",
      badge: "Binary Storage & Atomic Swaps",
      glowColor: "rgba(245, 158, 11, 0.35)",
      borderColor: "hover:border-amber-500/40",
      description: isEs
        ? "Protocolo NBT v19133 con invariante de cero pérdida: el original nunca se sobreescribe sin backup `.mim_bak` en disco. Gzip RFC 1952, buffer `.tmp` y rename atómico. 12/12 tests de integración."
        : "NBT v19133 protocol with a zero-data-loss invariant: the original is never overwritten without a `.mim_bak` snapshot on disk. Gzip RFC 1952, `.tmp` buffer, and atomic rename. 12/12 integration tests.",
      highlights: isEs
        ? ["Invariante zero-data-loss", "12/12 tests de integración", "Backup obligatorio antes de mutar"]
        : ["Zero-data-loss invariant", "12/12 integration tests", "Mandatory pre-mutation backup"],
    },
  ]

  const benchmarks = [
    {
      value: "100%",
      label: "Macro F1-Score",
      detail: isEs
        ? "Puerta SAGE-03 · corpus de regresión sintético"
        : "SAGE-03 gate · synthetic regression corpus",
      progress: 100,
    },
    {
      value: "84%",
      label: isEs ? "Causa Raíz Top-1" : "Top-1 Culprit",
      detail: isEs ? "Atribución estricta de causa raíz" : "Strict root-cause attribution",
      progress: 84,
    },
    {
      value: "8×–8.5×",
      label: isEs ? "Aceleración de Caché" : "Warm-Cache Speedup",
      detail: isEs ? "Escalado Aduana 1k a 25k mods" : "Aduana 1k to 25k scaling",
      progress: 92,
    },
    {
      value: "42 ms",
      label: isEs ? "Broadcast en Tiempo Real" : "Realtime Broadcast",
      detail: isEs ? "Supabase WebSocket Pub/Sub" : "Supabase WebSocket pub/sub",
      progress: 88,
    },
    {
      value: "< 8 ms",
      label: isEs ? "Mutación UI Optimista" : "Optimistic UI Mutation",
      detail: "React 19 + IndexedDB pipeline",
      progress: 96,
    },
    {
      value: "0.018 ms",
      label: isEs ? "Latencia Media Local SAGE" : "SAGE Mean Local Latency",
      detail: isEs ? "max 0.062 ms · docs/engines/sage-eval.md" : "max 0.062 ms · docs/engines/sage-eval.md",
      progress: 98,
    },
  ]

  const architectureDecisions = [
    {
      id: "adr-001",
      title: "ADR-001 · Deterministic diagnosis vs LLM",
      rationale: isEs
        ? "SAGE clasifica crashes con heurísticas locales; el LLM solo explica JSON verificado (ADR-001)."
        : "SAGE classifies crashes with local heuristics; the LLM only explains verified JSON (ADR-001).",
    },
    {
      id: "adr-002",
      title: "ADR-002 · Content-addressed caching",
      rationale: isEs
        ? "Aduana usa SHA-512 como identidad primaria para deduplicar sin colapsar nombres distintos (ADR-002)."
        : "Aduana uses SHA-512 as primary identity to dedupe without collapsing different names (ADR-002).",
    },
    {
      id: "adr-003",
      title: "ADR-003 · Offline-first synchronization",
      rationale: isEs
        ? "FOMO persiste en IndexedDB, replay FIFO y LWW antes de reconciliar con PostgreSQL + RLS (ADR-003)."
        : "FOMO persists in IndexedDB, FIFO replay, and LWW before reconciling with PostgreSQL + RLS (ADR-003).",
    },
    {
      id: "adr-006",
      title: "ADR-006 · Typed event bus",
      rationale: isEs
        ? "Motores publican por `MimEventMap`; fronteras de importación verificadas con `lint:architecture` (ADR-006)."
        : "Engines publish through `MimEventMap`; import boundaries checked with `lint:architecture` (ADR-006).",
    },
    {
      id: "adr-007",
      title: "ADR-007 · MIM-Bot model gateway",
      rationale: isEs
        ? "BYOK Gemini/OpenRouter con ruteo por intención y fallback local en cuota (ADR-007)."
        : "BYOK Gemini/OpenRouter with intent routing and local fallback on quota errors (ADR-007).",
    },
    {
      id: "adr-008",
      title: "ADR-008 · Server Manager surface",
      rationale: isEs
        ? "Server Manager vive en Desktop `/servers`; diagnóstico SFTP/RCON sin prometer hosting completo (ADR-008)."
        : "Server Manager lives on Desktop `/servers`; SFTP/RCON diagnostics without promising full hosting (ADR-008).",
    },
  ]

  return (
    <main className={`${styles.page} min-h-screen text-neutral-200 pt-20 pb-16 px-5 sm:px-8 selection:bg-indigo-500/30 selection:text-indigo-200`}>
      <div className={styles.gridBackground} aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12 sm:space-y-16">
        
        {/* Navigation / Back link */}
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
          >
            <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
            <span>{isEs ? "Ian Pontorno / Portafolio" : "Ian Pontorno / Portfolio"}</span>
          </Link>
          <div className="flex max-w-full flex-wrap items-center gap-3">
            <span className={`${fira.className} max-w-full text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 shadow-sm flex items-center gap-2`}>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              <span>{isEs ? "Caso de estudio · Flagship actual" : "Case study · Current flagship"}</span>
            </span>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.section
          className={styles.hero}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="space-y-6 min-w-0">
            <div>
              <p className={`${fira.className} text-xs uppercase tracking-[0.2em] text-indigo-400 font-semibold mb-3`}>
                Minecraft Intelligent Manager
              </p>
              <div>
                <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight">
                  MIM<span className="text-indigo-400">.</span>
                </h1>
                <p className={`${fira.className} text-sm sm:text-base text-indigo-300 font-medium tracking-tight mt-3`}>
                  {isEs
                    ? "Plataforma modular de ingeniería de sistemas · Desktop + Cloud"
                    : "Modular systems engineering platform · Desktop + Cloud"}
                </p>
              </div>
            </div>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              {isEs
                ? "Arquitectura de modpacks, diagnóstico determinista de crashes, análisis estático de bytecode JVM y recuperación binaria NBT — siete motores desacoplados sobre un bus de eventos tipado, con Desktop Electron y MIM Hub (PWA) en Vercel."
                : "Modpack architecture, deterministic crash diagnosis, static JVM bytecode analysis, and NBT binary recovery — seven decoupled engines on a typed event bus, spanning an Electron desktop app and MIM Hub (PWA) on Vercel."}
            </p>

            {/* Discipline Badges with Interactive Hover */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "Systems Engineering",
                "Applied AI",
                "Distributed Systems",
                "Security",
                "Binary Safe Recovery",
              ].map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            {/* Hero Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://mim-hub.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={liveStyles.liveButton}
              >
                <span>{isEs ? "MIM Hub (Live PWA)" : "MIM Hub (Live PWA)"}</span>
                <span className={liveStyles.arrow}>↗</span>
              </a>

              <a href="/api/download/mim" className={liveStyles.downloadButton}>
                <Download className={`w-3.5 h-3.5 ${liveStyles.downloadIcon}`} aria-hidden="true" />
                <span>{isEs ? "Descargar Windows" : "Download for Windows"}</span>
              </a>

              <a
                href="https://github.com/Ian9Franco/MIM"
                target="_blank"
                rel="noopener noreferrer"
                className={liveStyles.githubButton}
              >
                <Image
                  src="/icons/readme.png"
                  alt="GitHub"
                  width={14}
                  height={14}
                  className={liveStyles.githubIcon}
                />
                <span>{isEs ? "Repositorio GitHub" : "GitHub Repository"}</span>
              </a>
            </div>
          </div>

          {/* Interactive Mascot Stage */}
          <div className={styles.mascotStage}>
            <div className={styles.mascotHaloOuter} aria-hidden="true" />
            <div className={styles.mascotHalo} aria-hidden="true" />
            <div className={animation.slime}>
              <Image
                src="/images/projects/mim.png"
                alt="MIM Logo"
                width={160}
                height={160}
                priority
                className="object-contain rounded-3xl drop-shadow-[0_15px_25px_rgba(79,70,229,0.4)]"
              />
            </div>
          </div>
        </motion.section>

        {/* Floating Quick Navigation */}
        <div className={styles.stickyNavContainer}>
          <nav
            aria-label={isEs ? "Secciones del caso de estudio" : "Case study sections"}
            className={styles.stickyNav}
          >
            {[
              ["challenge", isEs ? "Desafío" : "Challenge"],
              ["engines", isEs ? "Motores" : "Engines"],
              ["architecture", isEs ? "Arquitectura" : "Architecture"],
              ["benchmarks", "Benchmarks"],
              ["product", isEs ? "Producto" : "Product"],
              ["stack", "Stack"],
            ].map(([id, label], index) => {
              const number = String(index + 1).padStart(2, "0")
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={styles.navPill}
                  aria-label={`${number} ${label}`}
                >
                  <span className={styles.navNumber}>{number}</span>
                  <span className={styles.navLabel}>{label}</span>
                </a>
              )
            })}
          </nav>
        </div>

        {/* Lead Quote Callout */}
        <motion.section
          className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-neutral-900/50 to-neutral-950 border border-indigo-500/25 shadow-xl relative overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          <p className={`${fira.className} text-[11px] uppercase tracking-wider text-indigo-400 font-medium relative z-10 mb-3`}>
            {isEs ? "Filosofía del proyecto" : "Project philosophy"}
          </p>
          <p className="text-base sm:text-lg text-neutral-200 leading-relaxed italic font-normal relative z-10">
            {isEs
              ? "“Construir una nave espacial para ir a comprar pan es ridículo si tu meta es el pan. Pero si tu meta era aprender a construir una nave espacial, el valor residió en todo lo que tuviste que romper, aprender y conectar para que esa nave vuele.”"
              : "“Building a spaceship to go buy bread is ridiculous if your goal was just the bread. But if your goal was to learn how to build a spaceship, the true value lies in everything you had to break, learn, and connect to make that spaceship fly.”"}
          </p>
        </motion.section>

        {/* Role & Status Overview */}
        <motion.section
          className="grid sm:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="sm:col-span-2 p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.16] transition-colors">
            <p className={`${fira.className} text-[11px] uppercase tracking-wider text-indigo-400 font-medium`}>
              {isEs ? "Mi rol y alcance" : "My role & scope"}
            </p>
            <p className="text-sm text-neutral-300 leading-relaxed mt-2.5">
              {isEs
                ? "Único desarrollador activo: monorepo npm con 8 ADRs, `lint:architecture` / `lint:api-guard` en CI y suites headless. Diseño Desktop (Electron 42) y Hub (Next.js 16 en `apps/hub`), motores de dominio, gateway MIM-Bot (Gemini / OpenRouter) y políticas RLS documentadas en PostgreSQL."
                : "Sole active developer: npm monorepo with 8 ADRs, `lint:architecture` / `lint:api-guard` in CI, and headless test suites. I own Desktop (Electron 42) and Hub (Next.js 16 in `apps/hub`), the domain engines, MIM-Bot’s gateway (Gemini / OpenRouter), and documented PostgreSQL RLS policies."}
            </p>
          </div>
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.16] transition-colors flex flex-col justify-between">
            <div>
              <p className={`${fira.className} text-[11px] uppercase tracking-wider text-indigo-400 font-medium`}>
                {isEs ? "Estado" : "Status"}
              </p>
              <div className="flex items-center gap-2 mt-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-sm text-white font-medium">
                  {isEs ? "Beta activa · v13.0.9" : "Active beta · v13.0.9"}
                </p>
              </div>
            </div>
            <a
              href="https://github.com/Ian9Franco/MIM/commits/main/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-indigo-300 hover:text-indigo-200 mt-4 transition-colors font-medium"
            >
              <span>{isEs ? "Ver historial de commits" : "View commit history"}</span>
              <span>↗</span>
            </a>
          </div>
        </motion.section>

        {/* Section 1: The Engineering Challenge */}
        <motion.section
          id="challenge"
          className="space-y-5 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className={`${fira.className} text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/25`}>
              01
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              {isEs ? "El Desafío de Ingeniería" : "The Engineering Challenge"}
            </h2>
          </div>
          <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
            <p>
              {isEs
                ? "Un usuario que instala modpacks a mano enfrenta cuatro problemas concretos: el mismo JAR llega de Modrinth y CurseForge con distinto nombre; Minecraft no dice qué mod crasheó, solo un stacktrace JVM; los `.dat` de jugador se corrompen; y Forge / Fabric / NeoForge / Quilt no comparten las mismas reglas. MIM ataca cada uno con un motor, no con un chat genérico."
                : "Someone installing modpacks by hand hits four concrete problems: the same JAR arrives from Modrinth and CurseForge under different names; Minecraft never says which mod crashed, only a raw JVM stacktrace; player `.dat` files corrupt; and Forge / Fabric / NeoForge / Quilt do not share compatibility rules. MIM attacks each with a dedicated engine — not a generic chatbot."}
            </p>
            <p>
              {isEs
                ? "Por eso hay siete motores de dominio comunicados solo por eventos tipados. Server Manager (SFTP, logs remotos, RCON) está en desarrollo en Desktop `/servers`: útil en diagnóstico, todavía no cierra el alcance completo de hosting."
                : "That is why there are seven domain engines that communicate only through typed events. Server Manager (SFTP, remote logs, RCON) is in progress on Desktop `/servers`: useful for diagnosis, not yet a complete hosting product."}
            </p>
          </div>
        </motion.section>

        {/* Section 2: Decoupled Domain Engines */}
        <motion.section
          id="engines"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="space-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className={`${fira.className} text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/25`}>
                02
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                {isEs ? "Motores de Dominio Desacoplados" : "Decoupled Domain Engines"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {isEs
                ? "Siete subsistemas independientes con contratos deterministas y un bus tipado:"
                : "Seven independent subsystems, each with a deterministic contract and a typed bus:"}
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5">
            {domainEngines.map((engine, index) => (
              <motion.div
                key={engine.id}
                className={`${styles.engineCard} ${engine.borderColor}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div
                  className={styles.engineGlow}
                  style={{ backgroundColor: engine.glowColor }}
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
                      <span className="text-indigo-400 text-sm font-mono">✦</span>
                      <span>{engine.name}</span>
                    </h3>
                    <span className={`${fira.className} text-[11px] text-indigo-300 bg-indigo-500/15 px-2.5 py-0.5 rounded-full border border-indigo-500/25`}>
                      {engine.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {engine.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {engine.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className={`${fira.className} text-[10px] font-medium text-neutral-300 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08]`}
                      >
                        ✓ {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-5 sm:p-6 rounded-xl bg-indigo-950/30 border border-indigo-500/20">
            <p className={`${fira.className} text-[11px] uppercase tracking-wider text-indigo-400 font-medium mb-2`}>
              {isEs ? "Invariante de SAGE" : "SAGE invariant"}
            </p>
            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed italic">
              {isEs
                ? "“La IA debe explicar la evidencia, no manufacturarla.”"
                : "“AI must explain evidence, not manufacture it.”"}
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mt-2">
              {isEs
                ? "SAGE corre heurísticas locales en ~0.018 ms de media (máx. 0.062 ms según sage-eval.md). El LLM solo traduce un reporte JSON ya verificado: si el modelo falla, el veredicto técnico sigue disponible."
                : "SAGE runs local heuristics at ~0.018 ms mean latency (0.062 ms max per sage-eval.md). The LLM only translates an already-verified JSON report: if the model fails, the technical verdict is still there."}
            </p>
          </div>
        </motion.section>

        {/* Section 3: Architecture & Event-Driven Topology */}
        <motion.section
          id="architecture"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="space-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className={`${fira.className} text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/25`}>
                03
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                {isEs ? "Arquitectura Orientada a Eventos" : "Event-Driven System Architecture"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {isEs
                ? "Aislamiento total de fallos a través del contrato reactivo MimEventMap:"
                : "Total fault isolation through the typed reactive MimEventMap contract:"}
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-neutral-950/80 border border-white/[0.08] space-y-6">
            {/* Visual 3-Tier Architecture Flow */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-center">
              <div className={styles.archBox}>
                <p className={`${fira.className} text-[11px] text-indigo-400 font-mono uppercase tracking-wider font-semibold`}>
                  1. Presentation Layer
                </p>
                <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                  Electron 42 (sandbox) · Next.js 16 App Router · MIM Hub PWA
                </p>
              </div>

              <div className={styles.archBus}>
                <p className={`${fira.className} text-[11px] text-indigo-300 font-mono uppercase tracking-wider font-semibold`}>
                  2. Reactive Typed Event Bus
                </p>
                <p className="text-xs text-indigo-200 mt-1.5 leading-relaxed">
                  MimEventMap Contract · Fault-Isolated Observers
                </p>
              </div>

              <div className={styles.archBox}>
                <p className={`${fira.className} text-[11px] text-indigo-400 font-mono uppercase tracking-wider font-semibold`}>
                  3. Tiered Persistence
                </p>
                <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                  IndexedDB SmartCache · CAS Storage · PostgreSQL (RLS)
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {isEs
                ? "Los siete motores se comunican solo por eventos (`MimEventMap`). Ninguno importa a otro: si NBT Rescue ve un archivo dañado o Aduana un hash inesperado, el fallo queda aislado. Hub endurece el perímetro con middleware (HSTS, CSP) y `withApiGuard` (rate limit + Zod) en las rutas públicas. Desktop persiste claves BYOK con Electron `safeStorage`."
                : "All seven engines communicate only through events (`MimEventMap`). None import another: if NBT Rescue sees a damaged file or Aduana an unexpected hash, the failure stays isolated. Hub hardens the perimeter with middleware (HSTS, CSP) and `withApiGuard` (rate limit + Zod) on public routes. Desktop persists BYOK keys with Electron `safeStorage`."}
            </p>

            {/* Repo-aligned topology (mirrors README structure) */}
            <div className={styles.archFlow} aria-label={isEs ? "Diagrama de capas" : "Layer diagram"}>
              <div className={styles.archFlowRow}>
                <motion.div className={styles.archFlowNode} whileHover={{ scale: 1.02 }}>
                  <p className={styles.archFlowTitle}>apps/desktop</p>
                  <p className={styles.archFlowSub}>Electron 42 · sandbox</p>
                </motion.div>
                <motion.div className={styles.archFlowNode} whileHover={{ scale: 1.02 }}>
                  <p className={styles.archFlowTitle}>apps/hub</p>
                  <p className={styles.archFlowSub}>Next.js 16 PWA · Vercel</p>
                </motion.div>
              </div>
              <div className={styles.archFlowArrow} aria-hidden="true">↓</div>
              <motion.div className={`${styles.archBus} ${styles.archFlowBus}`} whileHover={{ scale: 1.01 }}>
                <p className={`${fira.className} text-[11px] text-indigo-200 font-mono uppercase tracking-wider font-semibold`}>
                  lib/events · MimEventMap + eventBus
                </p>
                <p className="text-xs text-indigo-100/90 mt-1.5 leading-relaxed">
                  {isEs
                    ? "Contrato tipado (`lib/events/map.ts`) + observadores aislados"
                    : "Typed contract (`lib/events/map.ts`) + fault-isolated observers"}
                </p>
              </motion.div>
              <div className={styles.archFlowArrow} aria-hidden="true">↓</div>
              <div className={styles.archFlowEngineGrid}>
                {["SAGE", "Aduana", "FOMO", "Security", "NBT", "Modpack", "Core"].map((name) => (
                  <span key={name} className={styles.archFlowChip}>
                    {name}
                  </span>
                ))}
              </div>
              <div className={styles.archFlowArrow} aria-hidden="true">↓</div>
              <div className={styles.archFlowRow}>
                <span className={styles.archFlowChipWide}>IndexedDB · SmartCache</span>
                <span className={styles.archFlowChipWide}>CAS · lib/fomo/aduana</span>
                <span className={styles.archFlowChipWide}>PostgreSQL · RLS</span>
              </div>
            </div>

            <details className={styles.mermaidDetails}>
              <summary className={styles.mermaidSummary}>
                {isEs ? "Fuente Mermaid (equivalente al repo)" : "Mermaid source (repo-equivalent)"}
              </summary>
              <pre className={styles.mermaidPre}>{`flowchart TB
  subgraph clients["Presentation"]
    DT["apps/desktop · Electron"]
    HUB["apps/hub · Next.js PWA"]
  end
  BUS["lib/events · MimEventMap / eventBus"]
  subgraph engines["Domain engines"]
    SAGE["SAGE"]
    ADU["Aduana CAS"]
    FOMO["FOMO sync"]
    SEC["Security bytecode"]
    NBT["NBT Rescue"]
    MP["Modpack"]
    CORE["MIM Core"]
  end
  subgraph persist["Persistence"]
    IDB["IndexedDB"]
    CAS["Content-addressed store"]
    PG["PostgreSQL + RLS"]
  end
  DT --> BUS
  HUB --> BUS
  BUS --> engines
  engines --> persist`}</pre>
            </details>

            <div className="space-y-3 pt-2">
              <p className={`${fira.className} text-[11px] uppercase tracking-wider text-indigo-400 font-medium`}>
                {isEs ? "Decisiones técnicas (ADRs)" : "Technical decisions (ADRs)"}
              </p>
              <ul className="space-y-2.5">
                {architectureDecisions.map((item) => (
                  <li
                    key={item.id}
                    className="text-xs sm:text-sm text-neutral-300 leading-relaxed p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                  >
                    <p className="font-medium text-white text-sm">{item.title}</p>
                    <p className="text-neutral-400 mt-1">{item.rationale}</p>
                  </li>
                ))}
              </ul>
              <a
                href="https://github.com/Ian9Franco/MIM/tree/main/docs/adr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-indigo-300 hover:text-indigo-200 transition-colors font-medium"
              >
                <span>{isEs ? "Ver los 8 ADR en GitHub" : "Read all 8 ADRs on GitHub"}</span>
                <span>↗</span>
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <motion.div
                className={styles.codeExample}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className={styles.codeExampleLabel}>lib/events/map.ts</p>
                <pre className={styles.codeExamplePre}>{`import type { MimEventMap as CoreMimEventMap } from "./taxonomy";
import type { ServerEventMap } from "./server";

export type MimEventMap = CoreMimEventMap & ServerEventMap;`}</pre>
                <p className="text-[11px] text-neutral-500 mt-2 leading-snug">
                  {isEs
                    ? "El bus unifica taxonomía core + eventos de servidor sin un solo archivo monolítico."
                    : "The bus composes core taxonomy + server events without a monolithic map file."}
                </p>
              </motion.div>
              <motion.div
                className={styles.codeExample}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
              >
                <p className={styles.codeExampleLabel}>Hub API guard pattern</p>
                <pre className={styles.codeExamplePre}>{`// lib/apiGuard.ts — Zod + sliding-window rate limit
export interface ApiGuardConfig {
  rateLimit?: { windowMs?: number; maxRequests?: number };
  querySchema?: z.ZodTypeAny;
  bodySchema?: z.ZodTypeAny;
}`}</pre>
                <p className="text-[11px] text-neutral-500 mt-2 leading-snug">
                  {isEs
                    ? "CI falla rutas públicas sin `withApiGuard` (`lint:api-guard`)."
                    : "CI fails public routes missing `withApiGuard` (`lint:api-guard`)."}
                </p>
              </motion.div>
            </div>

            <div
              id="limitations"
              className="p-5 sm:p-6 rounded-xl border border-amber-500/25 bg-amber-950/20 space-y-3"
            >
              <p className={`${fira.className} text-[11px] uppercase tracking-wider text-amber-300/90 font-medium`}>
                {isEs ? "Limitaciones y próximos pasos" : "Limitations & next steps"}
              </p>
              <ul className="text-xs sm:text-sm text-neutral-300 space-y-2 list-disc pl-4 leading-relaxed">
                <li>
                  {isEs
                    ? "SAGE: 100% Macro F1 aplica al corpus de regresión sintético (`crash-corpus-regression.json`); el holdout real en `crash-corpus.json` es mínimo (1 caso en sage-eval.md) — no prueba generalización amplia."
                    : "SAGE: 100% Macro F1 applies to the synthetic regression corpus (`crash-corpus-regression.json`); the real holdout in `crash-corpus.json` is tiny (1 case in sage-eval.md) — not broad generalization proof."}
                </li>
                <li>
                  {isEs
                    ? "Server Manager: SFTP, logs remotos y RCON en Desktop; hosting externo y deploy de mods de cliente siguen abiertos (ADR-008 / README)."
                    : "Server Manager: SFTP, remote logs, and RCON on Desktop; external hosting and client-mod deploy remain open (ADR-008 / README)."}
                </li>
                <li>
                  {isEs
                    ? "Beta activa: un solo desarrollador; cobertura y benchmarks citados provienen de scripts y docs del repo, no de métricas de usuarios en producción."
                    : "Active beta: solo developer; cited coverage and benchmarks come from repo scripts and docs, not production user metrics."}
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Section 4: Empirical Measured Benchmarks */}
        <motion.section
          id="benchmarks"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="space-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className={`${fira.className} text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/25`}>
                04
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                {isEs ? "Rendimiento Medido y Benchmarks" : "Empirical Measured Benchmarks"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {isEs
                ? "Métricas auditables y reproducibles validadas en suites de pruebas headless:"
                : "Auditable and reproducible metrics validated across headless test suites:"}
            </p>
          </div>

          <div className="grid grid-cols-1 min-[460px]:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {benchmarks.map((item, idx) => (
              <motion.div
                key={item.label}
                className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-indigo-500/30 transition-all flex flex-col justify-between"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                viewport={{ once: true }}
              >
                <div>
                  <p className={`${fira.className} text-2xl sm:text-3xl font-bold text-white tracking-tight`}>
                    {item.value}
                  </p>
                  <p className="text-xs font-medium text-neutral-300 mt-1">
                    {item.label}
                  </p>
                  <p className={`${fira.className} text-[10px] text-indigo-400/90 mt-0.5 leading-snug`}>
                    {item.detail}
                  </p>
                </div>

                <div className={styles.benchmarkBarBg}>
                  <div
                    className={styles.benchmarkBarFill}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-neutral-400 italic max-w-3xl">
              {isEs
                ? "* SAGE F1 según puerta SAGE-03 sobre corpus de regresión sintético (ver sage-eval.md). Otras métricas desde README / scripts de benchmark. Cobertura V8 ~91% en badge CI. Logs no canónicos → UNKNOWN_RUNTIME."
                : "* SAGE F1 per SAGE-03 gate on the synthetic regression corpus (see sage-eval.md). Other metrics from README / benchmark scripts. V8 coverage ~91% per CI badge. Non-canonical logs → UNKNOWN_RUNTIME."}
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-medium">
              <a
                href="https://github.com/Ian9Franco/MIM/blob/main/docs/engines/sage-eval.md"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-300 hover:text-indigo-200 transition-colors inline-flex items-center gap-1"
              >
                <span>{isEs ? "Metodología de SAGE" : "SAGE methodology"}</span>
                <span>↗</span>
              </a>
              <a
                href="https://github.com/Ian9Franco/MIM/blob/main/scripts/benchmarks/aduana-benchmark.ts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-300 hover:text-indigo-200 transition-colors inline-flex items-center gap-1"
              >
                <span>{isEs ? "Script de benchmark de Aduana" : "Aduana benchmark script"}</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </motion.section>

        {/* Section 5: Product Features */}
        <motion.section
          id="product"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="space-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className={`${fira.className} text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/25`}>
                05
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                {isEs ? "Capacidades de Producto y UX" : "Product Features & User Experience"}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-neutral-300">
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.14] transition-colors">
              <p className="font-semibold text-white">Dual-Source Catalog Discovery</p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {isEs
                  ? "Búsqueda unificada en Modrinth y CurseForge, normalización de IDs y resolución de dependencias. Fuente por defecto: ambas."
                  : "Unified search across Modrinth and CurseForge, identifier normalization, and dependency resolution. Default source: both."}
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.14] transition-colors">
              <p className="font-semibold text-white">MIM-Bot · Model Gateway</p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {isEs
                  ? "BYOK Gemini + OpenRouter, ruteo por intención (texto vs multimodal), modos bully/standard, grounding con etiquetas de evidencia y fallback heurístico local si hay cuota 429."
                  : "BYOK Gemini + OpenRouter, intent routing (text vs multimodal), bully/standard modes, evidence-tagged grounding, and a local heuristic fallback on 429 quota errors."}
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.14] transition-colors">
              <p className="font-semibold text-white">API Guard · Defense in Depth</p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {isEs
                  ? "`withApiGuard` obligatorio: rate limit sliding-window + Zod. CI falla si una ruta crítica queda desprotegida (`lint:api-guard`)."
                  : "Mandatory `withApiGuard`: sliding-window rate limits + Zod. CI fails if a critical route ships unprotected (`lint:api-guard`)."}
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.14] transition-colors">
              <p className="font-semibold text-white">Server Manager · In progress</p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {isEs
                  ? "Pantalla Desktop `/servers`: auditoría SFTP, diagnóstico SAGE de logs remotos, properties/backups/RCON. Sincronización multiplayer en modo diagnóstico — hosting y deploy de mods de cliente siguen pendientes."
                  : "Desktop `/servers` screen: SFTP audit, SAGE on remote logs, properties/backups/RCON. Multiplayer sync is diagnostic-only — external hosting and client-mod deploy remain open."}
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.14] transition-colors">
              <p className="font-semibold text-white">JVM Tuning & License Audit</p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {isEs
                  ? "Presets de argumentos JVM (ZGC, Shenandoah, G1) y auditoría de redistribución de mods, incluyendo manifiestos Quilt."
                  : "JVM argument presets (ZGC, Shenandoah, G1) and mod redistribution auditing, including Quilt manifests."}
              </p>
            </div>
            <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.14] transition-colors">
              <p className="font-semibold text-white">Hub PWA · MIM Hub</p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {isEs
                  ? "Next.js 16 independiente en Vercel (`apps/hub`): catálogo, comunidad, explain/translate y perímetro Edge. La carpeta `web/` ya no existe."
                  : "Standalone Next.js 16 app on Vercel (`apps/hub`): catalog, community, explain/translate, and Edge perimeter. The old `web/` tree is gone."}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Section 6: Full Tech Stack */}
        <motion.section
          id="stack"
          className="space-y-6 border-t border-white/[0.08] pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="space-y-1">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className={`${fira.className} text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/25`}>
                06
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                {isEs ? "Stack Tecnológico Completo" : "Full Technology Stack"}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              "Next.js 16 (App Router)",
              "React 19",
              "TypeScript 5",
              "Electron 42",
              "PostgreSQL + RLS",
              "Supabase Realtime",
              "IndexedDB (SmartCache)",
              "Zod + withApiGuard",
              "Gemini / OpenRouter",
              "Node.js 20+",
              "Framer Motion",
              "Tailwind CSS v4",
              "Turbopack",
            ].map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </motion.section>

        {/* Bottom Navigation & CTAs */}
        <motion.div
          className="border-t border-white/[0.08] pt-10 flex flex-wrap items-center justify-between gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
          >
            <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
            <span>{isEs ? "Volver al Portafolio" : "Return to Portfolio"}</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://mim-hub.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={liveStyles.liveButton}
            >
              <span>{isEs ? "Abrir MIM Hub" : "Open MIM Hub"}</span>
              <span className={liveStyles.arrow}>↗</span>
            </a>
            <a
              href="https://github.com/Ian9Franco/MIM"
              target="_blank"
              rel="noopener noreferrer"
              className={liveStyles.githubButton}
            >
              <Image
                src="/icons/readme.png"
                alt="GitHub"
                width={14}
                height={14}
                className={liveStyles.githubIcon}
              />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

      </div>
    </main>
  )
}
