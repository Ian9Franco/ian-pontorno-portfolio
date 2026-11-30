"use client"

import { useCallback, useEffect, useRef } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import {
  track,
  isExternalHref,
  classifyOutboundKind,
  slugFromPath,
  captureAndPersistUtm,
  type OutboundKind,
} from "@/lib/track"

const SCROLL_THRESHOLDS = [25, 50, 75, 100] as const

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

export function IntelligenceTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchKey = searchParams.toString()

  const pageEnterRef = useRef<number>(Date.now())
  const maxScrollRef = useRef(0)
  const firedScrollRef = useRef<Set<number>>(new Set())
  const lastPageKeyRef = useRef<string | null>(null)

  const resetPageMetrics = useCallback(() => {
    pageEnterRef.current = Date.now()
    maxScrollRef.current = 0
    firedScrollRef.current = new Set()
  }, [])

  const sendEngagement = useCallback(() => {
    track("engagement", {
      duration_ms: Date.now() - pageEnterRef.current,
      max_scroll: maxScrollRef.current,
    })
  }, [])

  useEffect(() => {
    captureAndPersistUtm()
  }, [])

  useEffect(() => {
    const pageKey = `${pathname}?${searchKey}`
    if (lastPageKeyRef.current === pageKey) return
    lastPageKeyRef.current = pageKey
    resetPageMetrics()

    track("page_view", {
      path: pathname,
      search: searchKey || null,
    })

    const { type, slug } = slugFromPath(pathname)
    if (type === "certificate" && slug) {
      track("certificate_view", { slug })
    } else if (type === "project" && slug) {
      track("project_view", { slug })
    }
  }, [pathname, searchKey, resetPageMetrics])

  useEffect(() => {
    const onScroll = () => {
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
  }, [pathname, searchKey])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest("a[href]") as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute("href") ?? ""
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
    const onPageHide = () => sendEngagement()
    const onVisibility = () => {
      if (document.visibilityState === "hidden") sendEngagement()
    }

    window.addEventListener("pagehide", onPageHide)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      window.removeEventListener("pagehide", onPageHide)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [pathname, searchKey, sendEngagement])

  return null
}