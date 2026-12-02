"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useLanguage } from "./language-context"
import { dictionaries } from "@/data/dictionaries"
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

export function AnalyticsConsentBanner() {
  const { language } = useLanguage()
  const t = dictionaries[language].consent
  const [visible, setVisible] = useState(false)
  const [doomLevel, setDoomLevel] = useState(0)
  const [doomArmed, setDoomArmed] = useState(false)
  const [showPact, setShowPact] = useState(false)
  const rampRef = useRef<number | null>(null)
  const delayRef = useRef<ReturnType<typeof setTimeout> | null>(null)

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

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    delayRef.current = setTimeout(() => {
      setDoomArmed(true)
      if (reducedMotion) {
        setDoomLevel(1)
        return
      }

      const start = performance.now()

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DOOM_RAMP_MS)
        setDoomLevel(progress)
        if (progress < 1) {
          rampRef.current = requestAnimationFrame(tick)
        }
      }

      rampRef.current = requestAnimationFrame(tick)
    }, reducedMotion ? 0 : DOOM_DELAY_MS)

    return () => {
      if (delayRef.current) clearTimeout(delayRef.current)
      if (rampRef.current != null) cancelAnimationFrame(rampRef.current)
    }
  }, [visible, showPact])

  const finishAccept = () => {
    setStoredConsent("accepted")
    setVisible(false)
    setShowPact(false)
    setDoomLevel(0)
    setDoomArmed(false)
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
  }

  if (!visible) return null

  const shellStyle = { "--doom": doomLevel } as React.CSSProperties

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
        {showPact ? (
          <div className={styles.pactPanel}>
            <DoomPixelIcon size={72} />
            <p className={styles.pactTitle}>{t.pactTitle}</p>
            <p className={styles.pactBody}>{t.pactBody}</p>
          </div>
        ) : (
          <>
            <p id="analytics-consent-title" className="sr-only">
              {t.title}
            </p>
            {doomArmed ? (
              <p className={styles.doomTitle} aria-hidden={doomLevel < 0.15}>
                {t.doomKicker}
              </p>
            ) : null}
            <p
              id="analytics-consent-desc"
              className={`${styles.body} ${doomArmed ? styles.bodyDoom : ""}`}
              aria-live={doomArmed ? "polite" : "off"}
            >
              {doomArmed ? t.doomMessage : t.message}{" "}
              <a
                href="#footer-analytics-privacy"
                className="underline decoration-current/40 underline-offset-2 hover:opacity-90"
              >
                {t.privacyLink}
              </a>
            </p>
            <div className={styles.actions}>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className={styles.btnAccept}
              >
                {doomArmed ? t.acceptDoom : t.accept}
              </button>
              <button
                type="button"
                onClick={() => choose("rejected")}
                className={styles.btnReject}
              >
                {doomArmed ? t.rejectDoom : t.reject}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}