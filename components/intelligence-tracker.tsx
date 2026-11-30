"use client"

import { useCallback, useEffect, useRef } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import {
  track,
  isExternalHref,
  classifyOutboundKind,
  slugFromPath,
  slugFromHref,
  sectionIdFromElement,
  captureAndPersistUtm,
  TRACKED_SECTION_IDS,
  type EventEnvelopeOverride,
  type OutboundKind,
} from "@/lib/track"
import {
  collectClientSnapshot,
  isFirstPageViewInSession,
  isFingerprintSentInSession,
  markClientSnapshotSent,
  markFingerprintSent,
} from "@/lib/intelligence-client"
import { collectVisitorFingerprint } from "@/lib/intelligence-fingerprint"
import { shouldCollectClientMetadata } from "@/lib/track"

const SCROLL_THRESHOLDS = [25, 50, 75, 100] as const
const MIN_SECTION_VIEW_MS = 1000
const VISIBLE_TICK_MS = 1000

function linkLabel(anchor: HTMLAnchorElement): string {
  const dataLabel = anchor.getAttribute("data-track-label")
  if (dataLabel) return dataLabel
  const aria = anchor.getAttribute("aria-label")
  if (aria) return aria
  const text = anchor.textContent?.trim()
  if (text) return text.slice(0, 200)
  return anchor.href
}

function resolveOutboundKind(anchor: HTMLAnchorElement, href: string): OutboundKind {
  const dataKind = anchor.getAttribute("data-track-kind")
  const allowed: OutboundKind[] = [
    "github",
    "linkedin",
    "instagram",
    "demo",
    "credential",
    "mailto",
    "other",
  ]
  if (dataKind && allowed.includes(dataKind as OutboundKind)) {
    return dataKind as OutboundKind
  }
  return classifyOutboundKind(href)
}

function isDocumentVisible(): boolean {
  return typeof document !== "undefined" && document.visibilityState === "visible"
}

function pageEnvelope(pathname: string, searchKey: string): EventEnvelopeOverride {
  const path = pathname + (searchKey ? `?${searchKey}` : "")
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}${path}${window.location.hash}`
      : path
  return { path, url }
}

export function IntelligenceTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchKey = searchParams.toString()

  const pageEnterRef = useRef<number>(Date.now())
  const maxScrollRef = useRef(0)
  const firedScrollRef = useRef<Set<number>>(new Set())
  const lastPageKeyRef = useRef<string | null>(null)

  const activeMsRef = useRef(0)
  const lastTickRef = useRef<number>(Date.now())
  const visibleSectionsRef = useRef<Set<string>>(new Set())
  const sectionMsRef = useRef<Record<string, number>>({})
  const engagementFlushedRef = useRef(false)
  const pageEnvelopeRef = useRef<EventEnvelopeOverride | null>(null)
  const firstPageViewCaptureRef = useRef(false)

  /** Add elapsed time since lastTick while the document was visible (force on hide/route flush). */
  const accumulateVisibleDelta = useCallback((force = false) => {
    const now = Date.now()
    const delta = now - lastTickRef.current
    if (delta <= 0) return
    if (!force && !isDocumentVisible()) return

    lastTickRef.current = now
    activeMsRef.current += delta
    for (const section of visibleSectionsRef.current) {
      sectionMsRef.current[section] = (sectionMsRef.current[section] ?? 0) + delta
    }
  }, [])

  const flushDwellMetrics = useCallback((envelope?: EventEnvelopeOverride) => {
    accumulateVisibleDelta(true)
    for (const section of TRACKED_SECTION_IDS) {
      const ms = sectionMsRef.current[section] ?? 0
      if (ms >= MIN_SECTION_VIEW_MS) {
        track("section_view", { section, ms }, envelope)
      }
    }
    sectionMsRef.current = {}
  }, [accumulateVisibleDelta])

  const resetPageMetrics = useCallback(() => {
    pageEnterRef.current = Date.now()
    maxScrollRef.current = 0
    firedScrollRef.current = new Set()
    activeMsRef.current = 0
    sectionMsRef.current = {}
    visibleSectionsRef.current = new Set()
    lastTickRef.current = Date.now()
    engagementFlushedRef.current = false
  }, [])

  const sendEngagement = useCallback((envelope?: EventEnvelopeOverride) => {
    track(
      "engagement",
      {
        duration_ms: Date.now() - pageEnterRef.current,
        max_scroll: maxScrollRef.current,
        active_ms: activeMsRef.current,
      },
      envelope,
    )
  }, [])

  const flushOnPageHide = useCallback(() => {
    if (engagementFlushedRef.current) return
    engagementFlushedRef.current = true

    flushDwellMetrics()
    sendEngagement()
  }, [flushDwellMetrics, sendEngagement])

  const flushBeforeRouteChange = useCallback(
    (envelope: EventEnvelopeOverride) => {
      flushDwellMetrics(envelope)
      sendEngagement(envelope)
    },
    [flushDwellMetrics, sendEngagement],
  )

  const scheduleFingerprint = useCallback(() => {
    if (!shouldCollectClientMetadata()) return
    if (isFingerprintSentInSession()) return

    const run = () => {
      void (async () => {
        try {
          if (isFingerprintSentInSession()) return
          const fingerprint = await collectVisitorFingerprint()
          if (!fingerprint) return
          markFingerprintSent()
          track("visitor_fingerprint", { fingerprint })
        } catch {
          /* ignore */
        }
      })()
    }

    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(run, { timeout: 3000 })
    } else {
      window.setTimeout(run, 1)
    }
  }, [])

  useEffect(() => {
    captureAndPersistUtm()
  }, [])

  useEffect(() => {
    const onConsentChanged = () => {
      if (!shouldCollectClientMetadata()) return
      if (!firstPageViewCaptureRef.current) return
      scheduleFingerprint()
    }
    window.addEventListener("analytics-consent-changed", onConsentChanged)
    return () => window.removeEventListener("analytics-consent-changed", onConsentChanged)
  }, [scheduleFingerprint])

  useEffect(() => {
    const pageKey = `${pathname}?${searchKey}`
    if (lastPageKeyRef.current === pageKey) return

    const hadPreviousPage = lastPageKeyRef.current !== null
    if (hadPreviousPage && pageEnvelopeRef.current) {
      flushBeforeRouteChange(pageEnvelopeRef.current)
    }

    lastPageKeyRef.current = pageKey
    resetPageMetrics()

    const basePageViewProps = {
      path: pathname,
      search: searchKey || null,
      webdriver: typeof navigator !== "undefined" && navigator.webdriver === true,
    }

    if (isFirstPageViewInSession() && !firstPageViewCaptureRef.current) {
      firstPageViewCaptureRef.current = true
      void (async () => {
        let client: Awaited<ReturnType<typeof collectClientSnapshot>> | null = null
        if (shouldCollectClientMetadata()) {
          try {
            client = await collectClientSnapshot()
          } catch {
            client = null
          }
          if (client) {
            markClientSnapshotSent(client)
          }
        }
        track("page_view", client ? { ...basePageViewProps, client } : basePageViewProps)
        scheduleFingerprint()
      })()
    } else {
      track("page_view", basePageViewProps)
    }

    const { type, slug } = slugFromPath(pathname)
    if (type === "certificate" && slug) {
      track("certificate_view", { slug })
    } else if (type === "project" && slug) {
      track("project_view", { slug })
    }

    pageEnvelopeRef.current = pageEnvelope(pathname, searchKey)
  }, [pathname, searchKey, resetPageMetrics, flushBeforeRouteChange, scheduleFingerprint])

  useEffect(() => {
    const onScroll = () => {
      accumulateVisibleDelta()
      const doc = document.documentElement
      const scrollTop = window.scrollY || doc.scrollTop
      const height = doc.scrollHeight - window.innerHeight
      const pct = height <= 0 ? 100 : Math.min(100, Math.round((scrollTop / height) * 100))
      maxScrollRef.current = Math.max(maxScrollRef.current, pct)

      for (const threshold of SCROLL_THRESHOLDS) {
        if (pct >= threshold && !firedScrollRef.current.has(threshold)) {
          firedScrollRef.current.add(threshold)
          track("scroll_depth", { depth_pct: threshold })
        }
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [pathname, searchKey, accumulateVisibleDelta])

  useEffect(() => {
    const id = window.setInterval(() => {
      accumulateVisibleDelta()
    }, VISIBLE_TICK_MS)
    return () => window.clearInterval(id)
  }, [accumulateVisibleDelta])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest("a[href]") as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute("href") ?? ""

      const { type: internalType, slug: internalSlug } = slugFromHref(href)
      if (internalType && internalSlug) {
        const section = sectionIdFromElement(anchor)
        if (internalType === "project") {
          track("project_click", { slug: internalSlug, href, section })
        } else {
          track("certificate_click", { slug: internalSlug, href, section })
        }
      }

      const forceTrack = anchor.hasAttribute("data-track")
      if (!forceTrack && !isExternalHref(href)) return

      const { type, slug } = slugFromPath(pathname)
      const context = type && slug ? slug : undefined

      let kind = resolveOutboundKind(anchor, href)
      if (anchor.getAttribute("data-track-kind") === "credential") {
        kind = "credential"
      }

      track("outbound_click", {
        href,
        label: linkLabel(anchor),
        kind,
        context,
      })
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [pathname])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        accumulateVisibleDelta()
        for (const entry of entries) {
          const id = entry.target.id
          if (!(TRACKED_SECTION_IDS as readonly string[]).includes(id)) continue
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            visibleSectionsRef.current.add(id)
          } else {
            visibleSectionsRef.current.delete(id)
          }
        }
      },
      { threshold: [0, 0.5, 1] },
    )

    for (const id of TRACKED_SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [pathname, accumulateVisibleDelta])

  useEffect(() => {
    const onPageHide = () => flushOnPageHide()

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        flushOnPageHide()
      } else {
        engagementFlushedRef.current = false
        lastTickRef.current = Date.now()
      }
    }

    window.addEventListener("pagehide", onPageHide)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      window.removeEventListener("pagehide", onPageHide)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [pathname, searchKey, flushOnPageHide])

  return null
}