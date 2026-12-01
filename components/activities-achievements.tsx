"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, ExternalLink, X } from "lucide-react"
import { useLanguage } from "./language-context"
import { dictionaries, Activity, ActivityTier } from "@/data/dictionaries"
import { fira } from "../lib/utils"
import { Tag } from "./tag"

const CARD_GAP = 24

const categoryColors: Record<Activity["category"], string> = {
  certificate:
    "bg-violet-500/12 text-violet-800 border-violet-500/30 dark:bg-violet-500/20 dark:text-violet-300 dark:border-violet-500/30",
  career:
    "bg-amber-500/12 text-amber-900 border-amber-500/35 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/30",
}

const categoryLabels: Record<Activity["category"], Record<"en" | "es", string>> = {
  certificate: { en: "certificate", es: "certificado" },
  career: { en: "career", es: "carrera" },
}

type ActivityCarouselProps = {
  items: Activity[]
  language: "en" | "es"
  ariaLabel: string
  onOpenImage: (src: string) => void
  layout?: "carousel" | "grid"
}

type CarouselEntry = {
  activity: Activity
  copyIndex: number
  loopClone: boolean
}

function wrapOffset(value: number, period: number) {
  if (period <= 0) return 0
  const mod = value % period
  return mod < 0 ? mod + period : mod
}

function ActivityCarousel({ items, language, ariaLabel, onOpenImage, layout = "carousel" }: ActivityCarouselProps) {
  const router = useRouter()
  const [offset, setOffset] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [copies, setCopies] = useState(2)
  const viewportRef = useRef<HTMLDivElement>(null)
  const periodRef = useRef(0)
  const reduceMotionRef = useRef(false)

  const visibleCopies = layout === "carousel" ? copies : 1
  const carouselEntries: CarouselEntry[] = Array.from({ length: visibleCopies }, (_, copyIndex) =>
    items.map((activity) => ({
      activity,
      copyIndex,
      loopClone: copyIndex > 0,
    })),
  ).flat()

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduceMotionRef.current = media.matches
    const onChange = () => {
      reduceMotionRef.current = media.matches
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (layout !== "carousel") return
    const viewport = viewportRef.current
    if (!viewport) return

    const measure = () => {
      const card = viewport.querySelector("[data-certificate-card]") as HTMLElement | null
      const track = viewport.querySelector("[data-certificate-track]") as HTMLElement | null
      if (!card || !track || items.length === 0) return
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || CARD_GAP
      const period = (card.getBoundingClientRect().width + gap) * items.length
      if (period <= 0) return
      periodRef.current = period
      const needed = Math.max(2, Math.ceil(viewport.clientWidth / period) + 1)
      setCopies((prev) => (prev === needed ? prev : needed))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [layout, items.length])

  useEffect(() => {
    if (layout !== "carousel") return
    let animationFrame = 0

    const animate = () => {
      if (!isHovered && !isDragging && !reduceMotionRef.current) {
        setOffset((prev) => wrapOffset(prev + 0.8, periodRef.current))
      }
      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isHovered, isDragging, layout])

  useEffect(() => {
    if (layout !== "carousel") return
    const el = viewportRef.current
    if (!el) return

    const handleNativeWheel = (e: WheelEvent) => {
      e.preventDefault()
      setOffset((prev) => wrapOffset(prev + e.deltaY * 0.8 + e.deltaX * 0.8, periodRef.current))
    }

    el.addEventListener("wheel", handleNativeWheel, { passive: false })
    return () => el.removeEventListener("wheel", handleNativeWheel)
  }, [layout])

  if (items.length === 0) return null

  const cards = carouselEntries.map(({ activity, copyIndex, loopClone }) => {
    const cardKey = `${activity.id}-${copyIndex}`

    return (
      <motion.div
        key={cardKey}
        data-certificate-card=""
        aria-hidden={loopClone ? true : undefined}
        className={`activity-card rounded-lg border p-4 text-[10px] transition-all duration-300 ease-out portfolio-surface dark:border-[#1A1A1A] dark:bg-[#0D0D0D] dark:hover:border-[#333] dark:hover:shadow-lg sm:p-6 sm:text-base ${
          layout === "carousel" ? "flex-shrink-0 w-[85vw] sm:w-80" : "h-full"
        } ${activity.certificateImage || activity.slug ? "cursor-pointer" : ""}`}
        onClick={() => {
          if (isDragging) return
          if (activity.slug) {
            router.push(`/certificates/${activity.slug}`)
            return
          }
          if (activity.certificateImage) {
            onOpenImage(activity.certificateImage)
          }
        }}
      >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full border ${categoryColors[activity.category]}`}
                  >
                    {categoryLabels[activity.category]?.[language] || activity.category}
                  </span>
                  <span className={`${fira.className} text-xs font-light text-muted-foreground`}>
                    {activity.date}
                  </span>
                </div>

                <h3 className="font-medium text-foreground mb-1 text-sm sm:text-base break-words">
                  {activity.title}
                </h3>
                <p className={`${fira.className} text-muted-foreground mb-3 text-xs sm:text-sm break-words`}>
                  {activity.subtitle}
                </p>

                <div
                  className={`${fira.className} text-muted-foreground font-light leading-relaxed mb-4 text-[12px] sm:text-[13px] drop-shadow-sm`}
                >
                  {activity.description.split(/\n/).map((line, i) =>
                    line.length > 0 ? (
                      <p key={i} className="mb-2 break-words">
                        {line.trim()}
                        {line.trim().endsWith(".") ? "" : "."}
                      </p>
                    ) : null,
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {activity.tags.map((tag) => (
                    <Tag key={tag} className="text-[11px] px-2 py-1">
                      {tag}
                    </Tag>
                  ))}
                </div>

                {(activity.certificateImage || activity.link) && (
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    {activity.slug ? (
                      <Link
                        href={`/certificates/${activity.slug}`}
                        tabIndex={loopClone ? -1 : 0}
                        onClick={(e) => e.stopPropagation()}
                        className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-electric hover:text-electric/85 hover:underline group dark:text-violet-400 dark:hover:text-violet-300"
                      >
                        <Eye className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                        {language === "es" ? "Ver Certificado" : "View Certificate"}
                      </Link>
                    ) : activity.certificateImage ? (
                      <button
                        type="button"
                        tabIndex={loopClone ? -1 : 0}
                        onClick={(e) => {
                          e.stopPropagation()
                          onOpenImage(activity.certificateImage!)
                        }}
                        className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-electric hover:text-electric/85 hover:underline group dark:text-violet-400 dark:hover:text-violet-300"
                      >
                        <Eye className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                        {language === "es" ? "Ver Certificado" : "View Certificate"}
                      </button>
                    ) : null}
                    {activity.link && (
                      <a
                        href={activity.link}
                        tabIndex={loopClone ? -1 : 0}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-electric hover:text-electric/85 hover:underline group dark:text-blue-400 dark:hover:text-blue-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                        {language === "es" ? "Ver Validación" : "View Accreditation"}
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            )
  })

  if (layout === "grid") {
    return (
      <div className="max-w-6xl mx-auto px-6 grid gap-4 md:grid-cols-3" aria-label={ariaLabel}>
        {cards}
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden" ref={viewportRef} aria-label={ariaLabel}>
      <div className="absolute left-0 top-0 w-12 sm:w-16 h-full bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 w-12 sm:w-16 h-full bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

      <div className="flex px-6 z-20">
        <motion.div
          data-certificate-track=""
          className="flex gap-6 cursor-grab active:cursor-grabbing"
          style={{ x: -offset, touchAction: "pan-y" }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          onPanStart={() => setIsDragging(true)}
          onPanEnd={() => setIsDragging(false)}
          onPan={(_e, info) => {
            setOffset((prev) => wrapOffset(prev - info.delta.x, periodRef.current))
          }}
        >
          {cards}
        </motion.div>
      </div>
    </div>
  )
}

function byTier(activities: Activity[], tier: ActivityTier) {
  return activities.filter((a) => a.tier === tier)
}

export function ActivitiesAchievements() {
  const { language } = useLanguage()
  const t = dictionaries[language]
  const activities = t.activitiesList

  const featured = byTier(activities, "featured")
  const certificates = activities.filter(
    (a) => a.tier === "coderhouse" || a.tier === "basics",
  )

  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [rotation, setRotation] = useState({ rotateX: 0, rotateY: 0 })

  useEffect(() => {
    if (!selectedImage) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null)
    }

    window.addEventListener("keydown", handleKeyDown)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [selectedImage])

  return (
    <section id="activities" className="py-20 overflow-hidden relative">
      <motion.h2
        id="activities-heading"
        className="text-sm font-medium mb-12 text-foreground text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {t.activities.title}
      </motion.h2>

      <div className="space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xs font-medium text-muted-foreground mb-5 px-6 text-left max-w-4xl mx-auto">
            {t.activities.featuredGroup}
          </h3>
          <ActivityCarousel
            items={featured}
            language={language}
            ariaLabel={t.activities.featuredGroup}
            onOpenImage={setSelectedImage}
            layout="grid"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xs font-medium text-muted-foreground mb-5 px-6 text-left max-w-4xl mx-auto">
            {t.activities.certificatesGroup}
          </h3>
          <ActivityCarousel
            items={certificates}
            language={language}
            ariaLabel={t.activities.certificatesGroup}
            onOpenImage={setSelectedImage}
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center z-50 cursor-pointer p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 25 }}
              className="relative max-h-[90vh] max-w-[90vw] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                src={selectedImage}
                alt="Certificate"
                className="max-h-[85vh] max-w-[90vw] rounded-xl shadow-2xl object-contain border border-white/10"
                animate={{
                  scale: 1,
                  rotateX: rotation.rotateX,
                  rotateY: rotation.rotateY,
                }}
                whileHover={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * 10
                  const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 10
                  setRotation({ rotateX: -rotateX, rotateY })
                }}
                onMouseLeave={() => setRotation({ rotateX: 0, rotateY: 0 })}
              />
              <button
                type="button"
                className="absolute -top-3 -right-3 sm:top-3 sm:right-3 text-white/80 hover:text-white bg-black/70 hover:bg-black/90 p-2 rounded-full border border-white/20 transition-all cursor-pointer backdrop-blur-sm shadow-md"
                onClick={() => setSelectedImage(null)}
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}