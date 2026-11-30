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

const categoryColors: Record<Activity["category"], string> = {
  certificate: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  career: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
}

const categoryLabels: Record<Activity["category"], Record<"en" | "es", string>> = {
  certificate: { en: "certificate", es: "certificado" },
  career: { en: "career", es: "carrera" },
}

type ActivityCardProps = {
  activity: Activity
  language: "en" | "es"
  prominent?: boolean
  onOpenImage: (src: string) => void
  isDraggingRef: React.MutableRefObject<boolean>
}

function ActivityCard({
  activity,
  language,
  prominent,
  onOpenImage,
  isDraggingRef,
}: ActivityCardProps) {
  const router = useRouter()

  return (
    <motion.div
      className={`bg-[#0D0D0D] rounded-lg border border-[#1A1A1A] text-[10px] sm:text-base transition-all duration-300 ease-out hover:border-[#333] ${
        prominent ? "p-5 sm:p-6 border-[#262626] shadow-md" : "p-4 sm:p-5"
      } ${activity.certificateImage || activity.slug ? "cursor-pointer" : ""}`}
      onClick={() => {
        if (isDraggingRef.current) return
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
        <span className={`${fira.className} text-xs font-light text-gray-400`}>
          {activity.date}
        </span>
      </div>

      <h3
        className={`font-medium text-white mb-1 break-words ${
          prominent ? "text-base sm:text-lg" : "text-sm sm:text-base"
        }`}
      >
        {activity.title}
      </h3>
      <p className={`${fira.className} text-gray-300 mb-3 text-xs sm:text-sm break-words`}>
        {activity.subtitle}
      </p>

      <div
        className={`${fira.className} text-gray-400 font-light leading-relaxed mb-4 text-[12px] sm:text-[13px]`}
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
              onClick={(e) => e.stopPropagation()}
              className="text-xs text-violet-400 hover:text-violet-300 hover:underline flex items-center gap-1.5 cursor-pointer font-medium group"
            >
              <Eye className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              {language === "es" ? "Ver Certificado" : "View Certificate"}
            </Link>
          ) : activity.certificateImage ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpenImage(activity.certificateImage!)
              }}
              className="text-xs text-violet-400 hover:text-violet-300 hover:underline flex items-center gap-1.5 cursor-pointer font-medium group"
            >
              <Eye className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              {language === "es" ? "Ver Certificado" : "View Certificate"}
            </button>
          ) : null}
          {activity.link && (
            <a
              href={activity.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1.5 group"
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
}

function byTier(activities: Activity[], tier: ActivityTier) {
  return activities.filter((a) => a.tier === tier)
}

export function ActivitiesAchievements() {
  const { language } = useLanguage()
  const t = dictionaries[language]
  const activities = t.activitiesList

  const featured = byTier(activities, "featured")
  const coderhouse = byTier(activities, "coderhouse")
  const basics = byTier(activities, "basics")

  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [rotation, setRotation] = useState({ rotateX: 0, rotateY: 0 })
  const isDraggingRef = useRef(false)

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

  const detailsClass =
    "group mt-6 rounded-lg border border-[#1A1A1A] bg-[#0a0a0a]/50 open:border-[#262626]"

  return (
    <section id="activities" className="py-20 px-6 relative">
      <motion.h2
        id="activities-heading"
        className="text-sm font-medium mb-10 text-white text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {t.activities.title}
      </motion.h2>

      <div className="max-w-5xl mx-auto">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((activity) => (
            <ActivityCard
              key={activity.title}
              activity={activity}
              language={language}
              prominent
              onOpenImage={setSelectedImage}
              isDraggingRef={isDraggingRef}
            />
          ))}
        </div>

        <details className={detailsClass}>
          <summary className="cursor-pointer list-none px-4 py-3 text-xs font-medium text-gray-300 hover:text-white transition-colors marker:content-none flex items-center justify-between">
            <span>{t.activities.coderhouseGroup}</span>
            <span className="text-gray-500 text-[10px] group-open:rotate-180 transition-transform" aria-hidden>
              v
            </span>
          </summary>
          <div className="px-4 pb-4 pt-1 grid gap-4 sm:grid-cols-3">
            {coderhouse.map((activity) => (
              <ActivityCard
                key={activity.slug ?? activity.title}
                activity={activity}
                language={language}
                onOpenImage={setSelectedImage}
                isDraggingRef={isDraggingRef}
              />
            ))}
          </div>
        </details>

        <details className={`${detailsClass} mt-3`}>
          <summary className="cursor-pointer list-none px-4 py-3 text-xs font-medium text-gray-400 hover:text-gray-200 transition-colors marker:content-none flex items-center justify-between">
            <span>{t.activities.basicsGroup}</span>
            <span className="text-gray-600 text-[10px] group-open:rotate-180 transition-transform" aria-hidden>
              v
            </span>
          </summary>
          <div className="px-4 pb-4 pt-1 grid gap-4 sm:grid-cols-3">
            {basics.map((activity) => (
              <ActivityCard
                key={activity.slug ?? activity.title}
                activity={activity}
                language={language}
                onOpenImage={setSelectedImage}
                isDraggingRef={isDraggingRef}
              />
            ))}
          </div>
        </details>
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