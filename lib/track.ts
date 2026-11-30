/**
 * First-party event transport for the Intelligence analytics receiver.
 * Silent no-op when NEXT_PUBLIC_INTELLIGENCE_URL is unset.
 */

export type DeviceClass = "mobile" | "tablet" | "desktop"

export type OutboundKind =
  | "github"
  | "linkedin"
  | "instagram"
  | "demo"
  | "credential"
  | "mailto"
  | "other"

export type UtmFields = {
  source: string | null
  medium: string | null
  campaign: string | null
  term: string | null
  content: string | null
}

export type IntelligenceEvent = {
  event_id: string
  name: string
  ts: string
  site: string
  session_id: string
  visitor_id: string
  path: string
  url: string
  referrer: string | null
  utm: UtmFields
  lang: string
  viewport: { w: number; h: number }
  device: DeviceClass
  props: Record<string, unknown>
}

const VISITOR_KEY = "intelligence_visitor_id"
const SESSION_KEY = "intelligence_session_id"
const UTM_KEY = "intelligence_utm"
const OPTOUT_KEY = "intelligence_optout"

function trimEnv(value: string | undefined): string | undefined {
  return value && value.trim() !== "" ? value.trim() : undefined
}

export function getIntelligenceEndpoint(): string | undefined {
  return trimEnv(process.env.NEXT_PUBLIC_INTELLIGENCE_URL)
}

export function getIntelligenceSite(): string {
  return trimEnv(process.env.NEXT_PUBLIC_INTELLIGENCE_SITE) ?? "portfolio"
}

export function isIntelligenceDebug(): boolean {
  return trimEnv(process.env.NEXT_PUBLIC_INTELLIGENCE_DEBUG) === "1"
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined"
}

function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID()
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === "x" ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function getVisitorId(): string {
  if (!isBrowser()) return ""
  try {
    let id = localStorage.getItem(VISITOR_KEY)
    if (!id) {
      id = randomId()
      localStorage.setItem(VISITOR_KEY, id)
    }
    return id
  } catch {
    return randomId()
  }
}

export function getSessionId(): string {
  if (!isBrowser()) return ""
  try {
    let id = sessionStorage.getItem(SESSION_KEY)
    if (!id) {
      id = randomId()
      sessionStorage.setItem(SESSION_KEY, id)
    }
    return id
  } catch {
    return randomId()
  }
}

function parseUtmFromSearch(search: string): UtmFields {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`)
  const ref = params.get("ref")
  return {
    source: params.get("utm_source") ?? ref,
    medium: params.get("utm_medium"),
    campaign: params.get("utm_campaign"),
    term: params.get("utm_term"),
    content: params.get("utm_content"),
  }
}

export function captureAndPersistUtm(): UtmFields {
  const empty: UtmFields = {
    source: null,
    medium: null,
    campaign: null,
    term: null,
    content: null,
  }
  if (!isBrowser()) return empty
  try {
    const existing = sessionStorage.getItem(UTM_KEY)
    if (existing) return JSON.parse(existing) as UtmFields

    const fromUrl = parseUtmFromSearch(window.location.search)
    const hasAny =
      fromUrl.source ||
      fromUrl.medium ||
      fromUrl.campaign ||
      fromUrl.term ||
      fromUrl.content
    if (hasAny) {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(fromUrl))
      return fromUrl
    }
    sessionStorage.setItem(UTM_KEY, JSON.stringify(empty))
    return empty
  } catch {
    return empty
  }
}

export function getPersistedUtm(): UtmFields {
  return captureAndPersistUtm()
}

export function shouldSkipTracking(): boolean {
  if (!isBrowser()) return true
  const endpoint = getIntelligenceEndpoint()
  if (!endpoint) return true

  try {
    if (localStorage.getItem(OPTOUT_KEY) === "1") return true
  } catch {
    /* ignore */
  }

  const dnt =
    navigator.doNotTrack === "1" ||
    (typeof (window as Window & { doNotTrack?: string }).doNotTrack === "string" &&
      (window as Window & { doNotTrack?: string }).doNotTrack === "1")
  if (dnt) return true

  const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
  if (nav.globalPrivacyControl === true) return true

  if (process.env.NODE_ENV === "development" && !isIntelligenceDebug()) return true

  return false
}

export function getDeviceClass(): DeviceClass {
  if (!isBrowser()) return "desktop"
  const w = window.innerWidth
  if (w < 768) return "mobile"
  if (w < 1024) return "tablet"
  return "desktop"
}

export function getSiteLanguage(): string {
  if (!isBrowser()) return "en"
  try {
    const saved = localStorage.getItem("language")
    if (saved === "en" || saved === "es") return saved
  } catch {
    /* ignore */
  }
  return navigator.language ?? "en"
}

function getViewport(): { w: number; h: number } {
  if (!isBrowser()) return { w: 0, h: 0 }
  return { w: window.innerWidth, h: window.innerHeight }
}

export type EventEnvelopeOverride = {
  path?: string
  url?: string
}

export function buildEvent(
  name: string,
  props: Record<string, unknown> = {},
  envelope?: EventEnvelopeOverride,
): IntelligenceEvent {
  const utm = getPersistedUtm()
  const path =
    envelope?.path ??
    (isBrowser() ? window.location.pathname + window.location.search : "")
  const url =
    envelope?.url ?? (isBrowser() ? window.location.href : "")

  return {
    event_id: randomId(),
    name,
    ts: new Date().toISOString(),
    site: getIntelligenceSite(),
    session_id: getSessionId(),
    visitor_id: getVisitorId(),
    path,
    url,
    referrer: isBrowser() && document.referrer ? document.referrer : null,
    utm,
    lang: getSiteLanguage(),
    viewport: getViewport(),
    device: getDeviceClass(),
    props,
  }
}

async function postEvent(payload: IntelligenceEvent): Promise<void> {
  const endpoint = getIntelligenceEndpoint()
  if (!endpoint || shouldSkipTracking()) return

  const body = JSON.stringify(payload)

  if (isIntelligenceDebug()) {
    console.debug("[intelligence]", payload.name, payload)
  }

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "text/plain;charset=UTF-8" })
      const ok = navigator.sendBeacon(endpoint, blob)
      if (ok) return
    }
    await fetch(endpoint, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body,
    })
  } catch {
  }
}

export function track(
  name: string,
  props: Record<string, unknown> = {},
  envelope?: EventEnvelopeOverride,
): void {
  if (shouldSkipTracking()) {
    if (isIntelligenceDebug() && getIntelligenceEndpoint()) {
      console.debug("[intelligence] skipped (privacy/dev)", name, props)
    }
    return
  }
  const event = buildEvent(name, props, envelope)
  void postEvent(event)
}

export function classifyOutboundKind(href: string): OutboundKind {
  const lower = href.toLowerCase()
  if (lower.startsWith("mailto:")) return "mailto"
  if (lower.includes("github.com")) return "github"
  if (lower.includes("linkedin.com")) return "linkedin"
  if (lower.includes("instagram.com")) return "instagram"
  if (lower.includes("vercel.app") || lower.includes("demo")) return "demo"
  return "other"
}

export function isExternalHref(href: string): boolean {
  if (!href || href.startsWith("#") || href.startsWith("/") || href.startsWith("?")) {
    return false
  }
  if (href.startsWith("mailto:") || href.startsWith("tel:")) return true
  try {
    const url = new URL(href, window.location.origin)
    return url.origin !== window.location.origin
  } catch {
    return false
  }
}

export function slugFromPath(pathname: string): { type: "project" | "certificate" | null; slug: string | null } {
  const cert = pathname.match(/^\/certificates\/([^/]+)/)
  if (cert) return { type: "certificate", slug: cert[1] }
  const project = pathname.match(/^\/projects\/([^/]+)/)
  if (project) return { type: "project", slug: project[1] }
  return { type: null, slug: null }
}

/** Resolve project/certificate slug from an internal `<a href>`. */
export function slugFromHref(href: string): {
  type: "project" | "certificate" | null
  slug: string | null
} {
  if (!href || (!href.startsWith("/") && !href.startsWith("http"))) {
    return { type: null, slug: null }
  }
  try {
    const path = href.startsWith("/")
      ? href.split("?")[0].split("#")[0]
      : new URL(href).pathname
    return slugFromPath(path)
  } catch {
    return { type: null, slug: null }
  }
}

export const TRACKED_SECTION_IDS = [
  "hero",
  "selected-projects",
  "work-experience",
  "activities",
  "footer",
] as const

export type TrackedSectionId = (typeof TRACKED_SECTION_IDS)[number]

export function sectionIdFromElement(el: Element): TrackedSectionId | null {
  const node = el.closest(
    "section[id], footer[id]",
  ) as HTMLElement | null
  const id = node?.id
  if (!id) return null
  return (TRACKED_SECTION_IDS as readonly string[]).includes(id)
    ? (id as TrackedSectionId)
    : null
}