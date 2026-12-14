"use client"

import { useEffect, useState } from "react"

interface CompanionGestLogoProps {
  alt?: string
  className?: string
  intervalMs?: number
  gifDurationMs?: number
}

/**
 * Logo oficial de Companion Gest: muestra la imagen estática y cada 4 segundos
 * reproduce el GIF manteniendo exactamente la misma forma y dimensiones.
 */
export function CompanionGestLogo({
  alt = "Companion Gest",
  className = "w-full h-full rounded-lg",
  intervalMs = 4000,
  gifDurationMs = 2400,
}: CompanionGestLogoProps) {
  const [showGif, setShowGif] = useState(false)
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    let hideTimer: number | null = null
    const interval = window.setInterval(() => {
      setCycle((c) => c + 1)
      setShowGif(true)
      hideTimer = window.setTimeout(() => {
        setShowGif(false)
      }, gifDurationMs)
    }, intervalMs + gifDurationMs)

    return () => {
      window.clearInterval(interval)
      if (hideTimer !== null) window.clearTimeout(hideTimer)
    }
  }, [intervalMs, gifDurationMs])

  return (
    <span className={`relative inline-block overflow-hidden shrink-0 bg-[#E4E4E4] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/projects/companion-gest.jpg"
        alt={alt}
        className="w-full h-full object-cover scale-[1.85] block"
      />
      {showGif && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={cycle}
          src={`/images/projects/companion-gest.gif?c=${cycle}`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-[1.85] block pointer-events-none"
        />
      )}
    </span>
  )
}
