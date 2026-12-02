"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useLanguage } from "./language-context"
import { dictionaries } from "@/data/dictionaries"

type SiteLanguage = "en" | "es"
import {
  CONSENT_OPEN_EVENT,
  getStoredConsent,
  hasPrivacySignalReject,
  setStoredConsent,
  type ConsentChoice,
} from "@/lib/analytics-consent"
import { DoomPixelIcon } from "./doom-pixel-icon"
import styles from "./analytics-consent-banner.module.css"

const DOOM_DELAY_MS = 4000
const DOOM_RAMP_MS = 11000
const GLITCH_INTERVAL_MS = 95

const GLYPHS = "█▓▒░╳╗╔╝═◊◈⬡⊛⊗∀∃∆ΩΞΛДЖψφλ"

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]!
}

function applyFormat(text: string, format: number): string {
  switch (format % 7) {
    case 0:
      return text.toUpperCase()
    case 1:
      return text.toLowerCase()
    case 2:
      return [...text].reverse().join("")
    case 3:
      return text.replace(/[aeiouáéíóú]/gi, (m) => (m === m.toUpperCase() ? "◊" : "▒"))
    case 4:
      return text
        .split(/\s+/)
        .map((w) => (w.length > 4 ? w.slice(0, 2) + "…" + w.slice(-2) : w))
        .join(" · ")
    case 5:
      return text.replace(/[a-z]/gi, (c) =>
        Math.random() > 0.65 ? pick([...GLYPHS]) : c,
      )
  }
  return `${text.slice(0, 12)} // ${text.length.toString(16).toUpperCase()}`
}

function buildGlitchLine(pool: string[]): string {
  const base = pick(pool)
  const slice =
    Math.random() > 0.4
      ? base.slice(Math.floor(Math.random() * Math.max(1, base.length - 8)))
      : base
  const mixed = pick([slice, pick(pool).slice(0, 40), applyFormat(slice, Math.floor(Math.random() * 7))])
  return applyFormat(mixed, Math.floor(Math.random() * 7)).slice(0, 160)
}

function buildGlitchToken(pool: string[]): string {
  const words = pick(pool).split(/\s+/).filter(Boolean)
  const w = pick(words.length ? words : ["???"])
  return applyFormat(w, Math.floor(Math.random() * 5)).slice(0, 24)
}

function useGlitchPool(language: SiteLanguage): string[] {
  return useMemo(() => {
    const en = dictionaries.en.consent
    const es = dictionaries.es.consent
    const primary = dictionaries[language].consent
    return [
      primary.message,
      primary.doomMessage,
      primary.doomKicker,
      primary.acceptDoom,
      primary.rejectDoom,
      en.doomMessage,
      es.doomMessage,
      en.message,
      es.message,
      en.doomKicker,
      es.doomKicker,
      "LATVERIA // DOOMSDAY // CONSENT",
      "████ PACTO ████ ANALYTICS ████",
    ]
  }, [language])
}

export function AnalyticsConsentBanner() {
  const { language } = useLanguage()
  const t = dictionaries[language].consent
  const glitchPool = useGlitchPool(language)
  const [visible, setVisible] = useState(false)
  const [doomLevel, setDoomLevel] = useState(0)
  const [doomArmed, setDoomArmed] = useState(false)
  const [doomRevealed, setDoomRevealed] = useState(false)
  const [showPact, setShowPact] = useState(false)
  const [glitchBody, setGlitchBody] = useState("")
  const [glitchKicker, setGlitchKicker] = useState("")
  const [glitchAccept, setGlitchAccept] = useState("")
  const [glitchReject, setGlitchReject] = useState("")
  const rampRef = useRef<number | null>(null)
  const delayRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const glitchRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const inCorruption = doomArmed && !doomRevealed && !showPact

  const syncVisibility = useCallback(() => {
    if (hasPrivacySignalReject()) {
      setVisible(false)
      return
    }
    setVisible(getStoredConsent() === null)
  }, [])

  useEffect(() => {
    syncVisibility()
    const onOpen = () => setVisible(true)
    const onChange = () => syncVisibility()
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen)
    window.addEventListener("analytics-consent-changed", onChange)
    return () => {
      window.removeEventListener(CONSENT_OPEN_EVENT, onOpen)
      window.removeEventListener("analytics-consent-changed", onChange)
    }
  }, [syncVisibility])

  useEffect(() => {
    if (!visible || showPact) return

    setDoomLevel(0)
    setDoomArmed(false)
    setDoomRevealed(false)

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    delayRef.current = setTimeout(() => {
      setDoomArmed(true)
      if (reducedMotion) {
        setDoomLevel(1)
        setDoomRevealed(true)
        return
      }

      const start = performance.now()

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DOOM_RAMP_MS)
        setDoomLevel(progress)
        if (progress < 1) {
          rampRef.current = requestAnimationFrame(tick)
        } else {
          setDoomRevealed(true)
        }
      }

      rampRef.current = requestAnimationFrame(tick)
    }, reducedMotion ? 0 : DOOM_DELAY_MS)

    return () => {
      if (delayRef.current) clearTimeout(delayRef.current)
      if (rampRef.current != null) cancelAnimationFrame(rampRef.current)
    }
  }, [visible, showPact])

  useEffect(() => {
    if (!inCorruption) {
      if (glitchRef.current) clearInterval(glitchRef.current)
      return
    }

    const pulse = () => {
      setGlitchBody(buildGlitchLine(glitchPool))
      setGlitchKicker(buildGlitchToken(glitchPool))
      setGlitchAccept(buildGlitchToken(glitchPool))
      setGlitchReject(buildGlitchToken(glitchPool))
    }

    pulse()
    glitchRef.current = setInterval(pulse, GLITCH_INTERVAL_MS)
    return () => {
      if (glitchRef.current) clearInterval(glitchRef.current)
    }
  }, [inCorruption, glitchPool])

  const finishAccept = () => {
    setStoredConsent("accepted")
    setVisible(false)
    setShowPact(false)
    setDoomLevel(0)
    setDoomArmed(false)
    setDoomRevealed(false)
  }

  const choose = (choice: ConsentChoice) => {
    if (choice === "accepted") {
      setShowPact(true)
      window.setTimeout(finishAccept, 2600)
      return
    }
    setStoredConsent("rejected")
    setVisible(false)
    setShowPact(false)
    setDoomLevel(0)
    setDoomArmed(false)
    setDoomRevealed(false)
  }

  if (!visible) return null

  const shellStyle = { "--doom": doomLevel } as React.CSSProperties

  const bodyText = !doomArmed
    ? t.message
    : doomRevealed
      ? t.doomMessage
      : glitchBody

  const kickerText = doomRevealed ? t.doomKicker : glitchKicker
  const acceptLabel = !doomArmed ? t.accept : doomRevealed ? t.acceptDoom : glitchAccept
  const rejectLabel = !doomArmed ? t.reject : doomRevealed ? t.rejectDoom : glitchReject

  return (
    <div
      role="dialog"
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-desc"
      className="fixed bottom-0 inset-x-0 z-[100] pointer-events-none px-4 pb-4 sm:pb-5"
    >
      <div
        className={`pointer-events-auto mx-auto max-w-2xl px-4 py-3 ${styles.shell}`}
        style={shellStyle}
      >
        <div className={styles.liquidLayer} aria-hidden>
          <div className={styles.liquidVein} />
          <div className={styles.liquidBlob} />
        </div>

        {showPact ? (
          <div className={styles.pactPanel}>
            <DoomPixelIcon size={72} />
            <p className={styles.pactTitle}>{t.pactTitle}</p>
            <p className={styles.pactBody}>{t.pactBody}</p>
          </div>
        ) : (
          <div className={styles.content}>
            <p id="analytics-consent-title" className="sr-only">
              {t.title}
            </p>
            {doomArmed ? (
              <>
                <p className="sr-only">{t.doomMessage}</p>
                <p className={styles.doomTitle} aria-hidden={!doomRevealed}>
                  {kickerText}
                </p>
              </>
            ) : null}
            <p
              id="analytics-consent-desc"
              className={[
                styles.body,
                doomArmed ? styles.bodyDoom : "",
                inCorruption ? styles.bodyGlitch : "",
                doomRevealed ? styles.bodyRevealed : "",
              ].join(" ")}
              aria-live={inCorruption ? "off" : doomArmed ? "polite" : "off"}
            >
              {bodyText}{" "}
              <a
                href="#footer-analytics-privacy"
                className={`${styles.privacyLink} underline decoration-current/40 underline-offset-2 hover:opacity-90`}
              >
                {doomRevealed || !doomArmed ? t.privacyLink : "···"}
              </a>
            </p>
            <div className={styles.actions}>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className={styles.btnAccept}
              >
                {acceptLabel}
              </button>
              <button
                type="button"
                onClick={() => choose("rejected")}
                className={styles.btnReject}
              >
                {rejectLabel}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}