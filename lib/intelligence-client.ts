/**
 * Browser/client metadata for the first page_view of each session.
 */

export type ClientUaData = {
  brands: { brand: string; version: string }[] | null
  platform: string | null
  mobile: boolean | null
  platformVersion: string | null
  model: string | null
  fullVersionList: { brand: string; version: string }[] | null
}

export type ClientSnapshot = {
  ua_data: ClientUaData | null
  platform: string | null
  languages: string[]
  timezone: string | null
  tz_offset: number | null
  screen: {
    w: number
    h: number
    avail_w: number
    avail_h: number
    dpr: number
    color_depth: number | null
  }
  viewport: { w: number; h: number }
  hardware: {
    cores: number | null
    memory: number | null
    touch_points: number | null
  }
  connection: {
    effective_type: string | null
    downlink: number | null
    rtt: number | null
    save_data: boolean | null
  }
  cookies_enabled: boolean | null
  online: boolean | null
  prefers: {
    color_scheme: "light" | "dark" | null
    reduced_motion: boolean | null
  }
  pdf_viewer: boolean | null
}

export const SESSION_CLIENT_SENT_KEY = "intelligence_client_sent"
export const SESSION_CLIENT_CACHE_KEY = "intelligence_client_cache"
export const SESSION_FINGERPRINT_SENT_KEY = "intelligence_fingerprint_sent"

const UA_HIGH_ENTROPY_TIMEOUT_MS = 50
const CLIENT_COLLECT_BUDGET_MS = 120

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined"
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return Promise.race([
    promise.then((v) => v),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), ms)),
  ])
}

async function loadUaData(): Promise<ClientUaData | null> {
  if (!isBrowser()) return null
  const nav = navigator as Navigator & {
    userAgentData?: {
      brands?: { brand: string; version: string }[]
      platform?: string
      mobile?: boolean
      getHighEntropyValues?: (hints: string[]) => Promise<{
        platformVersion?: string
        model?: string
        fullVersionList?: { brand: string; version: string }[]
      }>
    }
  }
  const uad = nav.userAgentData
  if (!uad) return null

  const base: ClientUaData = {
    brands: uad.brands ?? null,
    platform: uad.platform ?? null,
    mobile: typeof uad.mobile === "boolean" ? uad.mobile : null,
    platformVersion: null,
    model: null,
    fullVersionList: null,
  }

  if (typeof uad.getHighEntropyValues === "function") {
    try {
      const hints = await withTimeout(
        uad.getHighEntropyValues(["platformVersion", "model", "fullVersionList"]),
        UA_HIGH_ENTROPY_TIMEOUT_MS,
      )
      if (hints) {
        base.platformVersion = hints.platformVersion ?? null
        base.model = hints.model ?? null
        base.fullVersionList = hints.fullVersionList ?? null
      }
    } catch {
      /* ignore */
    }
  }

  return base
}

function readConnection(): ClientSnapshot["connection"] {
  const conn = (navigator as Navigator & {
    connection?: {
      effectiveType?: string
      downlink?: number
      rtt?: number
      saveData?: boolean
    }
  }).connection
  if (!conn) {
    return { effective_type: null, downlink: null, rtt: null, save_data: null }
  }
  return {
    effective_type: conn.effectiveType ?? null,
    downlink: typeof conn.downlink === "number" ? conn.downlink : null,
    rtt: typeof conn.rtt === "number" ? conn.rtt : null,
    save_data: typeof conn.saveData === "boolean" ? conn.saveData : null,
  }
}

function readPrefers(): ClientSnapshot["prefers"] {
  if (!isBrowser()) {
    return { color_scheme: null, reduced_motion: null }
  }
  let color_scheme: "light" | "dark" | null = null
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    color_scheme = "dark"
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    color_scheme = "light"
  }
  const reduced_motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  return { color_scheme, reduced_motion }
}

export function isFirstPageViewInSession(): boolean {
  if (!isBrowser()) return false
  try {
    return sessionStorage.getItem(SESSION_CLIENT_SENT_KEY) !== "1"
  } catch {
    return true
  }
}

export function markClientSnapshotSent(snapshot: ClientSnapshot): void {
  if (!isBrowser()) return
  try {
    sessionStorage.setItem(SESSION_CLIENT_SENT_KEY, "1")
    sessionStorage.setItem(SESSION_CLIENT_CACHE_KEY, JSON.stringify(clientForFingerprintHash(snapshot)))
  } catch {
    /* ignore */
  }
}

/** Stable client fields for the overall fingerprint hash (excludes volatile network/viewport/online data). */
export function clientForFingerprintHash(snapshot: ClientSnapshot): Record<string, unknown> {
  return {
    platform: snapshot.platform,
    languages: snapshot.languages,
    timezone: snapshot.timezone,
    screen: {
      w: snapshot.screen.w,
      h: snapshot.screen.h,
      dpr: snapshot.screen.dpr,
      color_depth: snapshot.screen.color_depth,
    },
    hardware: {
      cores: snapshot.hardware.cores,
      memory: snapshot.hardware.memory,
      touch_points: snapshot.hardware.touch_points,
    },
  }
}

export function getCachedClientForFingerprint(): Record<string, unknown> | null {
  if (!isBrowser()) return null
  try {
    const raw = sessionStorage.getItem(SESSION_CLIENT_CACHE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, unknown>) : null
  } catch {
    return null
  }
}

export function isFingerprintSentInSession(): boolean {
  if (!isBrowser()) return false
  try {
    return sessionStorage.getItem(SESSION_FINGERPRINT_SENT_KEY) === "1"
  } catch {
    return false
  }
}

export function markFingerprintSent(): void {
  if (!isBrowser()) return
  try {
    sessionStorage.setItem(SESSION_FINGERPRINT_SENT_KEY, "1")
  } catch {
    /* ignore */
  }
}

export async function collectClientSnapshot(): Promise<ClientSnapshot> {
  const started = Date.now()
  if (!isBrowser()) {
    return emptyClientSnapshot()
  }

  const uaPromise = loadUaData()
  const remaining = () => Math.max(0, CLIENT_COLLECT_BUDGET_MS - (Date.now() - started))
  let ua_data: ClientUaData | null = null
  try {
    ua_data = await withTimeout(uaPromise, Math.min(UA_HIGH_ENTROPY_TIMEOUT_MS + 20, remaining() || UA_HIGH_ENTROPY_TIMEOUT_MS + 20))
  } catch {
    ua_data = null
  }

  const nav = navigator as Navigator & {
    userAgentData?: { platform?: string }
    deviceMemory?: number
    pdfViewerEnabled?: boolean
  }

  let timezone: string | null = null
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? null
  } catch {
    timezone = null
  }

  return {
    ua_data,
    platform: nav.userAgentData?.platform ?? navigator.platform ?? null,
    languages: [...(navigator.languages ?? [navigator.language].filter(Boolean))],
    timezone,
    tz_offset: typeof new Date().getTimezoneOffset() === "number" ? new Date().getTimezoneOffset() : null,
    screen: {
      w: screen.width,
      h: screen.height,
      avail_w: screen.availWidth,
      avail_h: screen.availHeight,
      dpr: window.devicePixelRatio ?? 1,
      color_depth: typeof screen.colorDepth === "number" ? screen.colorDepth : null,
    },
    viewport: { w: window.innerWidth, h: window.innerHeight },
    hardware: {
      cores: typeof navigator.hardwareConcurrency === "number" ? navigator.hardwareConcurrency : null,
      memory: typeof nav.deviceMemory === "number" ? nav.deviceMemory : null,
      touch_points: typeof navigator.maxTouchPoints === "number" ? navigator.maxTouchPoints : null,
    },
    connection: readConnection(),
    cookies_enabled: typeof navigator.cookieEnabled === "boolean" ? navigator.cookieEnabled : null,
    online: typeof navigator.onLine === "boolean" ? navigator.onLine : null,
    prefers: readPrefers(),
    pdf_viewer: typeof nav.pdfViewerEnabled === "boolean" ? nav.pdfViewerEnabled : null,
  }
}

function emptyClientSnapshot(): ClientSnapshot {
  return {
    ua_data: null,
    platform: null,
    languages: [],
    timezone: null,
    tz_offset: null,
    screen: {
      w: 0,
      h: 0,
      avail_w: 0,
      avail_h: 0,
      dpr: 1,
      color_depth: null,
    },
    viewport: { w: 0, h: 0 },
    hardware: { cores: null, memory: null, touch_points: null },
    connection: {
      effective_type: null,
      downlink: null,
      rtt: null,
      save_data: null,
    },
    cookies_enabled: null,
    online: null,
    prefers: { color_scheme: null, reduced_motion: null },
    pdf_viewer: null,
  }
}