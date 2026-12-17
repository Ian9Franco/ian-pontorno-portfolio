"use client"

import { useEffect, useRef, useState } from "react"

const COMPANION_GEST_GIF = "/images/projects/companion-gest.gif"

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
  gifDurationMs = 3000,
}: CompanionGestLogoProps) {
  const [showGif, setShowGif] = useState(false)
  const [gifBlobUrl, setGifBlobUrl] = useState<string | null>(null)
  const [replayKey, setReplayKey] = useState(0)

  const intervalRef = useRef<number | null>(null)
  const hideTimerRef = useRef<number | null>(null)
  const tabVisibleRef = useRef(true)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    let cancelled = false
    let objectUrl: string | null = null

    void fetch(COMPANION_GEST_GIF)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${COMPANION_GEST_GIF}`)
        return res.blob()
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob)
        if (cancelled) {
          URL.revokeObjectURL(url)
          return
        }
        objectUrl = url
        setGifBlobUrl(url)
      })
      .catch(() => {
        /* static JPG remains visible */
      })

    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    if (!gifBlobUrl) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    const clearTimers = () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current)
        hideTimerRef.current = null
      }
    }

    const runGifCycle = () => {
      if (!tabVisibleRef.current) return
      setReplayKey((k) => k + 1)
      setShowGif(true)
      hideTimerRef.current = window.setTimeout(() => {
        setShowGif(false)
      }, gifDurationMs)
    }

    const startInterval = () => {
      clearTimers()
      if (!tabVisibleRef.current) return
      intervalRef.current = window.setInterval(runGifCycle, intervalMs + gifDurationMs)
    }

    tabVisibleRef.current = document.visibilityState === "visible"

    const onVisibilityChange = () => {
      const visible = document.visibilityState === "visible"
      tabVisibleRef.current = visible
      if (!visible) {
        clearTimers()
        setShowGif(false)
      } else {
        startInterval()
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange)
    startInterval()

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
      clearTimers()
    }
  }, [gifBlobUrl, intervalMs, gifDurationMs])

  return (
    <span className={`relative inline-block overflow-hidden shrink-0 bg-[#DFDFDF] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/projects/companion-gest.jpg"
        alt={alt}
        className="w-full h-full object-cover block"
      />
      {showGif && gifBlobUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={replayKey}
          src={gifBlobUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover block pointer-events-none"
        />
      ) : null}
    </span>
  )
}