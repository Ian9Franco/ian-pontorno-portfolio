// Vendored from portfolio-intelligence/packages/tracking-sdk. Protocol version 1.
export interface TrackingOptions {
  endpoint: string
  siteKey: string
  sectionIds?: string[]
}

interface WireEvent {
  id: string
  name: string
  path: string | null
  title: string | null
  occurredAt: string
  properties: Record<string, string | number | boolean | null>
}

const VISITOR_KEY = "pi.visitor"
const SESSION_KEY = "pi.session"
const BOOT_KEY = "pi.boot"
const DEFAULT_SECTIONS = ["work-experience", "selected-projects", "activities"]

let endpoint = ""
let siteKey = ""
let visitorId = ""
let sessionId = ""
let referrer: string | null = null
let activePath: string | null = null
let activeSince = 0
let exitSent = false
let queue: WireEvent[] = []
let timer = 0

/**
 * First-party tracker. It stores a random id in localStorage and never reads
 * the query string, so tokens in URLs are not sent to the collector.
 * Returns a cleanup function for React strict mode.
 */
export function startTracking(options: TrackingOptions): () => void {
  if (typeof window === "undefined") return () => {}
  endpoint = options.endpoint
  siteKey = options.siteKey

  const visitor = storageGet(localStorage, VISITOR_KEY)
  const session = storageGet(sessionStorage, SESSION_KEY)
  if (visitor === undefined || session === undefined) return () => {}

  const isReturn = Boolean(visitor)
  visitorId = visitor || crypto.randomUUID()
  sessionId = session || crypto.randomUUID()
  if (!visitor) storageSet(localStorage, VISITOR_KEY, visitorId)
  if (!session) storageSet(sessionStorage, SESSION_KEY, sessionId)
  referrer = cleanReferrer(document.referrer)

  if (storageGet(sessionStorage, BOOT_KEY) !== sessionId) {
    storageSet(sessionStorage, BOOT_KEY, sessionId)
    enqueue("session_start", location.pathname, null)
    if (isReturn) enqueue("return_visit", location.pathname, null)
  }

  const onClick = (event: Event) => handleClick(event)
  const onHide = () => sendExit(true)
  const onVisibility = () => {
    if (document.visibilityState === "hidden") sendExit(true)
  }
  document.addEventListener("click", onClick, true)
  window.addEventListener("pagehide", onHide)
  document.addEventListener("visibilitychange", onVisibility)
  const observer = observeSections(options.sectionIds ?? DEFAULT_SECTIONS)

  return () => {
    document.removeEventListener("click", onClick, true)
    window.removeEventListener("pagehide", onHide)
    document.removeEventListener("visibilitychange", onVisibility)
    observer?.disconnect()
    if (timer) window.clearTimeout(timer)
    timer = 0
    flush(false)
  }
}

export function trackPageView(pathname: string): void {
  if (typeof window === "undefined" || !visitorId) return
  const path = cleanPath(pathname)
  if (!path || path === activePath) return
  if (activePath) sendExit(false)
  activePath = path
  activeSince = Date.now()
  exitSent = false
  enqueue("page_view", path, { title: document.title.slice(0, 160) })
  if (path.startsWith("/projects/")) {
    const slug = path.split("/projects/")[1]?.split(/[/#]/)[0]
    if (slug) enqueue("project_view", path, { project: slug })
  }
}

export function track(name: string, path = location.pathname, properties: WireEvent["properties"] = {}): void {
  if (!visitorId) return
  enqueue(name, cleanPath(path), properties)
}

function observeSections(ids: string[]): IntersectionObserver | null {
  if (!("IntersectionObserver" in window)) return null
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.45) continue
        const id = (entry.target as HTMLElement).id
        if (!id || storageGet(sessionStorage, `pi.section.${id}`)) continue
        storageSet(sessionStorage, `pi.section.${id}`, "1")
        enqueue("page_view", `${location.pathname}#${id}`, null)
      }
    },
    { threshold: [0.45] },
  )
  const attach = () => {
    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
  }
  attach()
  window.setTimeout(attach, 1000)
  return observer
}

function handleClick(event: Event): void {
  const target = event.target
  if (!(target instanceof Element)) return
  const anchor = target.closest("a")
  if (!(anchor instanceof HTMLAnchorElement)) return
  const raw = anchor.getAttribute("href")
  if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return

  const explicit = anchor.dataset.pi
  let url: URL
  try {
    url = new URL(anchor.href)
  } catch {
    return
  }

  if (explicit === "cv-download" || isCv(url, anchor)) {
    enqueue("cv_download", cleanPath(url.pathname), { hrefHost: url.hostname })
    return
  }
  if (explicit === "project-view") {
    enqueue("project_view", cleanPath(location.pathname), { project: slugFrom(url.pathname) ?? url.hostname })
    return
  }

  const inProjects = Boolean(anchor.closest("#selected-projects"))
  if (url.origin === location.origin) {
    if (url.pathname.startsWith("/projects/")) {
      enqueue("project_view", cleanPath(url.pathname), { project: slugFrom(url.pathname) ?? "project" })
    }
    return
  }

  if (url.hostname === "github.com" || url.hostname.endsWith(".github.com")) {
    if (inProjects) enqueue("project_view", cleanPath(location.pathname), { project: slugFrom(url.pathname) ?? "project" })
    enqueue("github_click", cleanPath(location.pathname), { hrefHost: url.hostname })
    return
  }
  if (url.hostname === "linkedin.com" || url.hostname.endsWith(".linkedin.com")) {
    enqueue("linkedin_click", cleanPath(location.pathname), { hrefHost: url.hostname })
    return
  }
  enqueue("external_link_click", cleanPath(location.pathname), { hrefHost: url.hostname })
}

function sendExit(beacon: boolean): void {
  if (!activePath || exitSent) return
  exitSent = true
  enqueue("page_exit", activePath, { durationMs: Math.max(0, Date.now() - activeSince) }, beacon)
}

function enqueue(
  name: string,
  path: string | null,
  properties: WireEvent["properties"] | null,
  beacon = false,
): void {
  queue.push({
    id: crypto.randomUUID(),
    name,
    path,
    title: properties && typeof properties.title === "string" ? properties.title : null,
    occurredAt: new Date().toISOString(),
    properties: withoutTitle(properties),
  })
  if (beacon || queue.length >= 20) {
    flush(beacon)
    return
  }
  if (!timer) timer = window.setTimeout(() => flush(false), 800)
}

function withoutTitle(properties: WireEvent["properties"] | null): WireEvent["properties"] {
  if (!properties) return {}
  const next = { ...properties }
  delete next.title
  return next
}

function flush(beacon: boolean): void {
  if (timer) window.clearTimeout(timer)
  timer = 0
  if (!queue.length || !endpoint) return
  const events = queue.splice(0, 20)
  const body = JSON.stringify({
    protocol: 1,
    siteKey,
    visitorId,
    sessionId,
    referrer,
    events,
  })
  if (beacon && navigator.sendBeacon) {
    navigator.sendBeacon(endpoint, new Blob([body], { type: "text/plain;charset=UTF-8" }))
  } else {
    void fetch(endpoint, {
      method: "POST",
      body,
      keepalive: true,
      mode: "cors",
      headers: { "content-type": "text/plain;charset=UTF-8" },
    }).catch(() => {})
  }
  if (queue.length) timer = window.setTimeout(() => flush(false), 200)
}

function cleanPath(pathname: string): string | null {
  if (!pathname.startsWith("/")) return null
  const hash = pathname.includes("#") ? pathname.slice(pathname.indexOf("#")) : ""
  const path = pathname.slice(0, pathname.indexOf("#") === -1 ? undefined : pathname.indexOf("#"))
  const safeHash = /^#[A-Za-z0-9_-]+$/.test(hash) ? hash : ""
  const combined = `${path}${safeHash}`
  if (combined.includes("?") || combined.includes("\\") || combined.length > 300) return null
  return combined
}

function cleanReferrer(value: string): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.origin === location.origin) return null
    return `${url.origin}${url.pathname}`.slice(0, 500)
  } catch {
    return null
  }
}

function isCv(url: URL, anchor: HTMLAnchorElement): boolean {
  return anchor.hasAttribute("download") || url.pathname.toLowerCase().endsWith(".pdf") || url.pathname.toLowerCase().includes("/cv")
}

function slugFrom(pathname: string): string | null {
  const slug = pathname.split("/projects/")[1]?.split(/[/#?]/)[0]
  return slug || null
}

function storageGet(store: Storage, key: string): string | null | undefined {
  try {
    return store.getItem(key)
  } catch {
    return undefined
  }
}

function storageSet(store: Storage, key: string, value: string): void {
  try {
    store.setItem(key, value)
  } catch {
    // Ignore storage failures. Tracking is optional.
  }
}
