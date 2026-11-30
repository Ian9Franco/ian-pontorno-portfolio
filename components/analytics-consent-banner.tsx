"use client"

import { useCallback, useEffect, useState } from "react"
import { useLanguage } from "./language-context"
import { dictionaries } from "@/data/dictionaries"
import {
  CONSENT_OPEN_EVENT,
  getStoredConsent,
  hasPrivacySignalReject,
  setStoredConsent,
  type ConsentChoice,
} from "@/lib/analytics-consent"

export function AnalyticsConsentBanner() {
  const { language } = useLanguage()
  const t = dictionaries[language].consent
  const [visible, setVisible] = useState(false)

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

  const choose = (choice: ConsentChoice) => {
    setStoredConsent(choice)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-desc"
      className="fixed bottom-0 inset-x-0 z-[100] pointer-events-none px-4 pb-4 sm:pb-5"
    >
      <div className="pointer-events-auto mx-auto max-w-2xl rounded-lg border border-border/80 bg-background/95 backdrop-blur-md px-4 py-3 shadow-lg">
        <p id="analytics-consent-title" className="sr-only">
          {t.title}
        </p>
        <p
          id="analytics-consent-desc"
          className="text-xs text-muted-foreground leading-relaxed mb-3"
        >
          {t.message}{" "}
          <a
            href="#footer-analytics-privacy"
            className="underline decoration-muted-foreground/50 underline-offset-2 hover:text-foreground"
          >
            {t.privacyLink}
          </a>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="flex-1 min-w-[7rem] text-xs font-medium rounded-md border border-border px-3 py-2 text-foreground hover:bg-muted/40 transition-colors"
          >
            {t.accept}
          </button>
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="flex-1 min-w-[7rem] text-xs font-medium rounded-md border border-border px-3 py-2 text-foreground hover:bg-muted/40 transition-colors"
          >
            {t.reject}
          </button>
        </div>
      </div>
    </div>
  )
}