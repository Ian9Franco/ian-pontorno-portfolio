const PRIVACY_TARGET_ID = "footer-analytics-privacy"
const VIEWPORT_TOP_MARGIN_PX = 16
const BANNER_CLEARANCE_PX = 12

let activeSpacerPx = 0

function readSafeAreaInsetBottom(): number {
  if (typeof document === "undefined") return 0
  const probe = document.createElement("div")
  probe.style.cssText =
    "position:fixed;bottom:0;left:0;padding-bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none"
  document.body.appendChild(probe)
  const inset = parseFloat(getComputedStyle(probe).paddingBottom) || 0
  probe.remove()
  return inset
}

/** Height of the fixed consent strip measured from the bottom of the viewport. */
export function measureConsentBannerOccupiedHeight(bannerRoot: HTMLElement): number {
  const rect = bannerRoot.getBoundingClientRect()
  const fromBottom = Math.max(0, window.innerHeight - rect.top)
  return fromBottom + BANNER_CLEARANCE_PX + readSafeAreaInsetBottom()
}

export function clearConsentBannerScrollSpacer(): void {
  if (typeof document === "undefined") return
  if (activeSpacerPx <= 0) return
  const html = document.documentElement
  const current = parseFloat(html.style.paddingBottom || "0") || 0
  const next = Math.max(0, current - activeSpacerPx)
  html.style.paddingBottom = next > 0 ? `${next}px` : ""
  activeSpacerPx = 0
}

function applyConsentBannerScrollSpacer(px: number): void {
  if (px <= 0) return
  if (activeSpacerPx === px) return
  clearConsentBannerScrollSpacer()
  document.documentElement.style.paddingBottom = `${px}px`
  activeSpacerPx = px
}

function scrollDeltaToFitAboveBanner(
  target: HTMLElement,
  occupiedFromBottom: number,
): number {
  const rect = target.getBoundingClientRect()
  const bottomLimit = window.innerHeight - occupiedFromBottom
  if (rect.bottom > bottomLimit) {
    return rect.bottom - bottomLimit + BANNER_CLEARANCE_PX
  }
  if (rect.top < VIEWPORT_TOP_MARGIN_PX) {
    return rect.top - VIEWPORT_TOP_MARGIN_PX
  }
  return 0
}

function maxScrollTop(): number {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

export type ScrollAboveConsentBannerOptions = {
  targetId?: string
  bannerRoot: HTMLElement
}

/**
 * Scroll so `target` sits fully in the viewport above the open consent banner.
 * Adds temporary bottom padding on the document only when scroll extent is insufficient.
 */
export function scrollElementAboveConsentBanner({
  targetId = PRIVACY_TARGET_ID,
  bannerRoot,
}: ScrollAboveConsentBannerOptions): void {
  const target = document.getElementById(targetId)
  if (!target) {
    window.location.hash = targetId
    return
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const behavior: ScrollBehavior = reducedMotion ? "auto" : "smooth"
  const occupied = measureConsentBannerOccupiedHeight(bannerRoot)

  const runScroll = () => {
    const delta = scrollDeltaToFitAboveBanner(target, occupied)
    let nextScroll = window.scrollY + delta
    const maxScroll = maxScrollTop()

    if (nextScroll > maxScroll + 1) {
      applyConsentBannerScrollSpacer(occupied)
      nextScroll = Math.min(window.scrollY + scrollDeltaToFitAboveBanner(target, occupied), maxScrollTop())
    }

    window.scrollTo({ top: nextScroll, behavior })
  }

  if (reducedMotion) {
    runScroll()
    return
  }

  requestAnimationFrame(() => {
    runScroll()
    requestAnimationFrame(runScroll)
  })
}