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

type SiteLanguage = "en" | "es"

const DOOM_DELAY_MS = 2800
const DOOM_RAMP_MS = 4200
const GLITCH_INTERVAL_MS = 75

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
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
  const glitchStateRef = useRef<GlitchTickState>({ tick: 0, slice: 7 })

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
        const linear = Math.min(1, (now - start) / DOOM_RAMP_MS)
        setDoomLevel(easeOutCubic(linear))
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
  }, [visible, showPact])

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
        <svg className={styles.liquidDefs} aria-hidden focusable="false">
          <defs>
            <filter
              id="consent-plasma-edge"
              x="-8%"
              y="-8%"
              width="116%"
              height="116%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.035 0.02"
                numOctaves="2"
                seed={3}
                result="noise"
              />
              <feGaussianBlur in="noise" stdDeviation="1.2" result="softNoise" />
              <feDisplacementMap
                in="SourceGraphic"
                in2="softNoise"
                scale={4 + doomLevel * 10}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <div className={styles.liquidLayer} aria-hidden>
          <div
            className={styles.liquidBase}
            style={{ filter: doomLevel > 0.02 ? "url(#consent-plasma-edge)" : undefined }}
          />
          <div className={styles.liquidSheen} />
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