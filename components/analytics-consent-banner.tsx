"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useLanguage } from "./language-context"
import { dictionaries } from "@/data/dictionaries"
import {
  CONSENT_OPEN_EVENT,
  getStoredConsent,
  hasPrivacySignalReject,
  setStoredConsent,
  type ConsentChoice,
} from "@/lib/analytics-consent"
import {
  buildGlitchLine,
  buildGlitchToken,
  nextGlitchTick,
  type GlitchTickState,
} from "@/lib/consent-glitch"
import Image from "next/image"
import styles from "./analytics-consent-banner.module.css"
import {
  clearConsentBannerScrollSpacer,
  scrollElementAboveConsentBanner,
} from "@/lib/scroll-above-consent-banner"

type SiteLanguage = "en" | "es"

const DOOM_DELAY_MS = 1400
const DOOM_RAMP_MS = 2200
const GLITCH_INTERVAL_MS = 50

function easeOutQuad(t: number): number {
  return 1 - (1 - t) * (1 - t)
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
      primary.rejectFarewellTitle,
      primary.rejectFarewellBody,
      en.doomMessage,
      es.doomMessage,
      en.message,
      es.message,
      en.doomKicker,
      es.doomKicker,
      "LATVERIA // DOOMBOT enumerates",
      "iron mask // viewport // path",
      "████ COUNTER TICKS ████",
      "ESCALATION PROTOCOL — CHOOSE",
      "the throne // your hesitation",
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
  const [showRejectFarewell, setShowRejectFarewell] = useState(false)
  const [glitchBody, setGlitchBody] = useState("")
  const [glitchKicker, setGlitchKicker] = useState("")
  const [glitchAccept, setGlitchAccept] = useState("")
  const [glitchReject, setGlitchReject] = useState("")
  const rampRef = useRef<number | null>(null)
  const delayRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const glitchRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const glitchStateRef = useRef<GlitchTickState>({ tick: 0, slice: 7 })
  const bannerRootRef = useRef<HTMLDivElement>(null)

  const inCorruption = doomArmed && !doomRevealed && !showPact && !showRejectFarewell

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
    if (visible) return
    clearConsentBannerScrollSpacer()
  }, [visible])

  const onPrivacyLearnMoreClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const root = bannerRootRef.current
    if (!root) return
    scrollElementAboveConsentBanner({ bannerRoot: root })
  }

  useEffect(() => {
    if (!visible || showPact || showRejectFarewell) return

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
        const linear = Math.min(1, (now - start) / DOOM_RAMP_MS)
        setDoomLevel(easeOutQuad(linear))
        if (linear < 1) {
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
  }, [visible, showPact, showRejectFarewell])

  useEffect(() => {
    if (!inCorruption) {
      if (glitchRef.current) clearInterval(glitchRef.current)
      return
    }

    glitchStateRef.current = { tick: 0, slice: 7 }

    const pulse = () => {
      const state = nextGlitchTick(glitchStateRef.current)
      glitchStateRef.current = state
      setGlitchBody(buildGlitchLine(glitchPool, state))
      setGlitchKicker(buildGlitchToken(glitchPool, { ...state, tick: state.tick + 1 }))
      setGlitchAccept(buildGlitchToken(glitchPool, { ...state, tick: state.tick + 2 }))
      setGlitchReject(buildGlitchToken(glitchPool, { ...state, tick: state.tick + 3 }))
    }

    pulse()
    glitchRef.current = setInterval(pulse, GLITCH_INTERVAL_MS)
    return () => {
      if (glitchRef.current) clearInterval(glitchRef.current)
    }
  }, [inCorruption, glitchPool])

  const resetBanner = () => {
    setDoomLevel(0)
    setDoomArmed(false)
    setDoomRevealed(false)
    setShowPact(false)
    setShowRejectFarewell(false)
  }

  const finishAccept = () => {
    setStoredConsent("accepted")
    setVisible(false)
    resetBanner()
  }

  const finishReject = () => {
    setStoredConsent("rejected")
    setVisible(false)
    resetBanner()
  }

  const choose = (choice: ConsentChoice) => {
    if (choice === "accepted") {
      setShowPact(true)
      window.setTimeout(finishAccept, 2600)
      return
    }
    setShowRejectFarewell(true)
    window.setTimeout(finishReject, 2200)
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
      ref={bannerRootRef}
      role="dialog"
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-desc"
      className="fixed bottom-0 inset-x-0 z-[100] pointer-events-none px-4 pb-4 sm:pb-5"
    >
      <div
        className={`pointer-events-auto mx-auto max-w-2xl px-4 py-3 ${styles.shell}`}
        style={shellStyle}
      >
        <div className={styles.corruptionStack} aria-hidden>
          <div className={styles.cornerGlow} />
        </div>

        {showPact ? (
          <div className={styles.pactPanel}>
            <Image
              src="/consent-doom-pact.png"
              alt=""
              width={120}
              height={120}
              className={styles.pactSprite}
              priority
            />
            <p className={styles.pactTitle}>{t.pactTitle}</p>
            <p className={styles.pactBody}>{t.pactBody}</p>
          </div>
        ) : showRejectFarewell ? (
          <div className={styles.pactPanel}>
            <p className={styles.pactTitle}>{t.rejectFarewellTitle}</p>
            <p className={styles.pactBody}>{t.rejectFarewellBody}</p>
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
                onClick={onPrivacyLearnMoreClick}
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