"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import animation from "./mim-animation.module.css"
import liveStyles from "./live-demo-button.module.css"
import { useLanguage } from "./language-context"
import { dictionaries, Project } from "@/data/dictionaries"
import { Download } from "lucide-react"
import { Tag } from "./tag"
import { GitHubButtonIcon } from "./github-button-icon"
import { CompanionGestLogo } from "./companion-gest-logo"
import { fira } from "../lib/utils"

const primaryProjectIds = ["mim", "companion-explorer", "companion-gest", "elseframe"] as const

const caseStudyGridIds = ["informes-fng", "copenhagen", "pontorno-vault", "ciervo-negro"] as const

const featuredProjectIds = [...primaryProjectIds, ...caseStudyGridIds]

const categoryBadgeStyles: Record<NonNullable<Project["categoryTone"]>, string> = {
  commercial:
    "bg-emerald-500/12 text-emerald-700 border-emerald-600/25 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30",
  "work-tool":
    "bg-amber-500/12 text-amber-800 border-amber-600/25 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30",
}

const windowsDownloadIds = new Set(["mim", "companion-explorer"])

const projectColors: Record<string, string> = {
  mim: "#4F46E5",
  "companion-explorer": "#000000",
  "companion-gest": "#141413",
  "smart-scan": "#064E3B",
  "web-sling-optimizer": "#000000",
  "q-sale": "#831843",
  tormentica: "#3AB0FF",
  calculatorio: "#28A745",
  plotter: "#FFFFFF",
  "produ-estudio": "#FFFFFF",
  theboyz: "#1b4332",
  elseframe: "#1b4332",
  netherious: "#FF0000",
  "informes-fng": "#101a2e",
  copenhagen: "#0B1220",
  maestro: "#000000",
  "pontorno-vault": "#1c1410",
  "ciervo-negro": "#0c0b0a",
}

const projectIcons: Record<string, string> = {
  mim: "/images/projects/mim.webp",
  "companion-explorer": "/images/projects/companion.webp",
  "companion-gest": "/images/projects/companion-gest.jpg",
  "smart-scan": "/images/projects/smartscan.png",
  "web-sling-optimizer": "/images/projects/websling_logo.png",
  "q-sale": "/images/projects/qsale.png",
  tormentica: "/images/projects/weather-forecast.png",
  calculatorio: "/images/projects/calcular.png",
  plotter: "/images/projects/plotter.webp",
  "produ-estudio": "/images/projects/produ-estudio.png",
  theboyz: "/images/projects/elseframe.webp",
  elseframe: "/images/projects/elseframe.webp",
  netherious: "/images/projects/netherious.png",
  "informes-fng": "/images/projects/informes-fng.svg",
  copenhagen: "/images/projects/copenhagen.svg",
  maestro: "/images/projects/maestro.svg",
  "pontorno-vault": "/images/projects/pontorno-vault.webp",
  "ciervo-negro": "/images/projects/ciervo-negro.webp",
}

const logoSizes: Record<string, number> = {
  mim: 32,
  "companion-explorer": 32,
  "companion-gest": 32,
  "smart-scan": 32,
  "web-sling-optimizer": 32,
  "q-sale": 32,
  netherious: 42,
  "produ-estudio": 32,
  theboyz: 32,
  elseframe: 32,
  tormentica: 24,
  calculatorio: 24,
  plotter: 32,
  "informes-fng": 32,
  copenhagen: 32,
  maestro: 32,
  "pontorno-vault": 32,
  "ciervo-negro": 32,
}

export function SelectedProjects() {
  const { language } = useLanguage()
  const t = dictionaries[language]
  const [showAllOtherProjects, setShowAllOtherProjects] = useState(false)

  const primaryProjects = primaryProjectIds
    .map((id) => t.projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project))

  const caseStudyGridProjects = caseStudyGridIds
    .map((id) => t.projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project))

  const featuredProjectIdSet = new Set<string>(featuredProjectIds)

  const otherProjects = t.projects.filter(
    (project) => !featuredProjectIdSet.has(project.id),
  )

  const initialOtherProjects = otherProjects.slice(0, 2)
  const remainingOtherProjects = otherProjects.slice(2)

  const renderOtherProjectCard = (project: Project, index: number) => (
    <motion.div
      key={project.id}
      className="space-y-3 group rounded-xl p-4 -mx-4 transition-all duration-300 border border-transparent hover:border-border dark:hover:bg-white/[0.02] dark:hover:border-white/[0.06]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      viewport={{ once: true }}
    >
      {/* Header: Logo, Title, Subtitle, Badge */}
      <div className="flex items-start gap-3.5">
        <div
          className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden mt-0.5 shadow-md"
          style={{ backgroundColor: projectColors[project.id] || "#888" }}
        >
          <Image
            src={projectIcons[project.id] || "/placeholder-logo.png"}
            alt={`${project.name} icon`}
            width={logoSizes[project.id] || 28}
            height={logoSizes[project.id] || 28}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.url || project.readme}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground text-sm hover:text-electric transition-colors text-shadow-sm"
            >
              {project.name}
            </a>

            {project.categoryBadge && (
              <span
                className={`text-[10px] font-mono tracking-tight uppercase px-2 py-0.5 rounded-full border ${
                  categoryBadgeStyles[project.categoryTone ?? "work-tool"]
                }`}
              >
                {project.categoryBadge}
              </span>
            )}

            {project.badge && (
              <span className="text-[10px] font-mono tracking-tight uppercase px-2 py-0.5 rounded-full bg-electric/10 text-electric border border-electric/25 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30">
                {project.badge}
              </span>
            )}
          </div>

          {project.subtitle && (
            <p className={`${fira.className} text-xs text-electric/90 dark:text-indigo-300/80 font-medium tracking-tight mt-0.5`}>
              {project.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Discipline / Category Tags */}
      {project.disciplineTags && project.disciplineTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {project.disciplineTags.map((discipline) => (
            <Tag key={discipline}>{discipline}</Tag>
          ))}
        </div>
      )}

      {/* Description */}
      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-shadow-sm">
        {project.description}
      </p>

      {/* Technologies */}
      {project.technologies && (
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Tag key={tech}>
              {tech}
            </Tag>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={liveStyles.liveButton}
          >
            <span>{language === "es" ? "Visitar Web" : "Live Demo"}</span>
            <span className={liveStyles.arrow}>↗</span>
          </a>
        )}

        {project.readme && (
          <a
            href={project.readme}
            target="_blank"
            rel="noopener noreferrer"
            className={liveStyles.githubButton}
          >
            <GitHubButtonIcon />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </motion.div>
  )

  const renderProjectCard = (project: Project, index: number, layout: "stacked" | "grid") => {
    const isAboveFoldLcp = layout === "stacked" && index === 0

    return (
    <motion.article
      key={project.id}
      className={`rounded-xl p-4 sm:p-5 border portfolio-surface border-border/70 transition-colors dark:bg-white/[0.02] dark:border-white/[0.08] dark:hover:border-white/[0.16] ${
        layout === "grid" ? "flex h-full min-w-0 flex-col" : ""
      }`}
      initial={isAboveFoldLcp ? false : { opacity: 0, y: 16 }}
      whileInView={isAboveFoldLcp ? undefined : { opacity: 1, y: 0 }}
      animate={isAboveFoldLcp ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.4, delay: isAboveFoldLcp ? 0 : index * (layout === "grid" ? 0.04 : 0.05) }}
      viewport={{ once: true }}
    >
      <div className="flex items-start gap-3.5">
        <div
          className={`w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5 shadow-md ${project.id === "mim" ? animation.slime : "overflow-hidden"}`}
          style={{ backgroundColor: projectColors[project.id] || "#888" }}
        >
          {project.id === "companion-gest" ? (
            <CompanionGestLogo alt={`${project.name} icon`} className="w-full h-full rounded-lg" />
          ) : (
            <Image
              src={projectIcons[project.id] || "/placeholder-logo.png"}
              alt={`${project.name} icon`}
              width={logoSizes[project.id] || 32}
              height={logoSizes[project.id] || 32}
              className="w-full h-full object-cover rounded-lg"
            />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {project.caseStudyUrl ? (
              <Link
                href={project.caseStudyUrl}
                className="font-medium text-foreground text-base hover:text-electric transition-colors inline-flex items-center gap-1.5"
              >
                <span>{project.name}</span>
              </Link>
            ) : (
              <a
                href={project.url || project.readme}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground text-base hover:text-electric transition-colors"
              >
                {project.name}
              </a>
            )}

            {project.categoryBadge && (
              <span
                className={`text-[10px] font-mono tracking-tight uppercase px-2 py-0.5 rounded-full border ${
                  categoryBadgeStyles[project.categoryTone ?? "work-tool"]
                }`}
              >
                {project.categoryBadge}
              </span>
            )}

            {project.badge && (
              <span className="text-[10px] font-mono tracking-tight uppercase px-2 py-0.5 rounded-full bg-electric/10 text-electric border border-electric/25 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30">
                {project.badge}
              </span>
            )}
          </div>
          {project.subtitle && (
            <p className={`${fira.className} text-xs text-electric/90 dark:text-indigo-300/80 font-medium tracking-tight mt-0.5`}>
              {project.subtitle}
            </p>
          )}
        </div>
      </div>

      {project.disciplineTags && project.disciplineTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
          {project.disciplineTags.map((discipline) => (
            <Tag key={discipline}>{discipline}</Tag>
          ))}
        </div>
      )}

      <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed text-shadow-sm">
        {project.description}
      </p>

      {project.technologies && (
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {project.technologies.slice(0, 7).map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      )}

      <div className={`flex flex-wrap items-center gap-2 pt-3 ${layout === "grid" ? "mt-auto" : ""}`}>
        {windowsDownloadIds.has(project.id) && (
          <a href={`/api/download/${project.id}`} className={liveStyles.downloadButton}>
            <Download className={`w-3.5 h-3.5 ${liveStyles.downloadIcon}`} aria-hidden="true" />
            <span>{language === "es" ? "Descargar Windows" : "Download for Windows"}</span>
          </a>
        )}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={liveStyles.liveButton}
          >
            <span>
              {project.id === "mim"
                ? language === "es"
                  ? "MIM Hub (Live PWA)"
                  : "MIM Hub (Live PWA)"
                : language === "es"
                  ? "Visitar Web"
                  : "Live Demo"}
            </span>
            <span className={liveStyles.arrow}>↗</span>
          </a>
        )}
        {project.caseStudyUrl && (
          <Link
            href={project.caseStudyUrl}
            className={liveStyles.caseStudyButton}
            aria-label={
              project.id === "mim"
                ? language === "es"
                  ? "MIM: arquitectura y deep dive"
                  : "MIM: architecture and deep dive"
                : language === "es"
                  ? `Caso de estudio: ${project.name}`
                  : `Case study: ${project.name}`
            }
          >
            <span>
              {project.id === "mim"
                ? language === "es"
                  ? "Arquitectura & Deep Dive"
                  : "Architecture & Deep Dive"
                : language === "es"
                  ? "Caso de estudio"
                  : "Case study"}
            </span>
            <span className={liveStyles.caseStudyArrow}>→</span>
          </Link>
        )}
        {project.readme && (
          <a
            href={project.readme}
            target="_blank"
            rel="noopener noreferrer"
            className={liveStyles.githubButton}
          >
            <GitHubButtonIcon />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </motion.article>
  )
  }

  return (
    <section id="selected-projects" className="py-10 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <h2 id="selected-projects-heading" className="text-sm font-medium text-foreground">
            {t.selectedProjects.title}
          </h2>
        </motion.div>

        <div className="space-y-4">
          {primaryProjects.map((project, index) => renderProjectCard(project, index, "stacked"))}
        </div>

        {caseStudyGridProjects.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-stretch">
            {caseStudyGridProjects.map((project, index) => renderProjectCard(project, index, "grid"))}
          </div>
        )}

        {/* More Work (Initial 2 + Smooth Expandable Remainder) */}
        {otherProjects.length > 0 && (
          <div className="mt-12">
            <h3 className="text-sm font-medium text-foreground mb-6 text-left">
              {t.selectedProjects.moreTitle || (language === "es" ? "Otros proyectos" : "More work")}
            </h3>
            <div className="space-y-6">
              {initialOtherProjects.map((project, index) => renderOtherProjectCard(project, index))}

              <AnimatePresence initial={false}>
                {showAllOtherProjects && (
                  <motion.div
                    key="remaining-other-projects"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6 overflow-hidden"
                  >
                    {remainingOtherProjects.map((project, index) => renderOtherProjectCard(project, index + 2))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {remainingOtherProjects.length > 0 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllOtherProjects((prev) => !prev)}
                  className="btn-muted-expand inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-lg text-[#3d465c] cursor-pointer transition-[color,box-shadow,border-color,transform] duration-200 active:scale-95 dark:group dark:bg-white/[0.04] dark:text-neutral-300 dark:hover:bg-white/[0.08] dark:hover:text-white dark:border-white/[0.08] dark:hover:border-white/[0.16] dark:shadow-none"
                >
                  <span className="dark:group-hover:text-white">
                    {showAllOtherProjects
                      ? (language === "es" ? "Ver menos" : "See less")
                      : (language === "es" ? "Ver más" : "See more")}
                  </span>
                  <motion.span
                    animate={{ rotate: showAllOtherProjects ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block text-[#5c6478] dark:text-neutral-400 dark:group-hover:text-white"
                  >
                    ↓
                  </motion.span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
