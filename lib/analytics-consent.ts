/**
 * Visitor consent for first-party analytics (fingerprint / client metadata).
 */

export const CONSENT_STORAGE_KEY = "analytics_consent_v1"

export type ConsentChoice = "accepted" | "rejected"

export const CONSENT_OPEN_EVENT = "analytics-consent-open"

function isBrowser(): boolean {
  return typeof window !== "undefined"
}

export function hasPrivacySignalReject(): boolean {
  if (!isBrowser()) return false
  const dnt =
    navigator.doNotTrack === "1" ||
    (typeof (window as Window & { doNotTrack?: string }).doNotTrack === "string" &&
      (window as Window & { doNotTrack?: string }).doNotTrack === "1")
  if (dnt) return true
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
  return nav.globalPrivacyControl === true
}

export function getStoredConsent(): ConsentChoice | null {
  if (!isBrowser()) return null
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (raw === "accepted" || raw === "rejected") return raw
  } catch {
    /* ignore */
  }
  return null
}

export function setStoredConsent(choice: ConsentChoice): void {
  if (!isBrowser()) return
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice)
    window.dispatchEvent(new CustomEvent("analytics-consent-changed", { detail: choice }))
  } catch {
    /* ignore */
  }
}

/** Full client/fingerprint tracking allowed only with explicit accept and no DNT/GPC. */
export function hasFullAnalyticsConsent(): boolean {
  if (hasPrivacySignalReject()) return false
  return getStoredConsent() === "accepted"
}

/** Restricted mode: anonymous events only (no visitor id, fingerprint, or client props). */
export function isRestrictedAnalytics(): boolean {
  return !hasFullAnalyticsConsent()
}

export function openConsentPreferences(): void {
  if (!isBrowser()) return
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT))
}