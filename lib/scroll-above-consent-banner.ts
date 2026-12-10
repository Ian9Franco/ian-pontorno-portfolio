const PRIVACY_TOP_ID = "footer-analytics-privacy"
const FOOTER_LEGAL_BOTTOM_ID = "footer-legal-bottom"
const VIEWPORT_TOP_MARGIN_PX = 16
const FOOTER_BANNER_GAP_PX = 16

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

function getLayoutViewportHeight(): number {
  return window.innerHeight
}

function getVisualViewportBottom(): number {
  const vv = window.visualViewport
  if (!vv) return getLayoutViewportHeight()
  return vv.offsetTop + vv.height
}

function resolveFooterPrivacyBlock(): { top: HTMLElement; bottom: HTMLElement } | null {
  const top = document.getElementById(PRIVACY_TOP_ID)
  const bottom = document.getElementById(FOOTER_LEGAL_BOTTOM_ID)
  if (!top || !bottom) return null
  return { top, bottom }
}

/** Pixels reserved at the bottom of the visible viewport (banner + gap + safe area). */
export function measureConsentBannerOccupiedHeight(bannerRoot: HTMLElement): number {
  const rect = bannerRoot.getBoundingClientRect()
  const fromBottom = Math.max(0, getLayoutViewportHeight() - rect.top)
  return fromBottom + FOOTER_BANNER_GAP_PX + readSafeAreaInsetBottom()
}

/** Temporary document padding while Learn more needs room past max scroll. */
export function computeConsentBannerScrollSpacer(bannerRoot: HTMLElement): number {
  const rect = bannerRoot.getBoundingClientRect()
  const bannerHeight = Math.max(rect.height, getLayoutViewportHeight() - rect.top)
  return bannerHeight + FOOTER_BANNER_GAP_PX + readSafeAreaInsetBottom()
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

/**
 * Highest Y (layout viewport) where footer content may end and stay above the banner.
 */
function getFooterContentBottomLimit(bannerRoot: HTMLElement): number {
  const bannerTop = bannerRoot.getBoundingClientRect().top
  const visualBottom = getVisualViewportBottom()
  const layoutBottom = getLayoutViewportHeight()
  const visibleBottom = Math.min(visualBottom, layoutBottom, bannerTop)
  return visibleBottom - FOOTER_BANNER_GAP_PX
}

function maxScrollTop(): number {
  const vv = window.visualViewport
  const viewportHeight = vv?.height ?? window.innerHeight
  const offsetTop = vv?.offsetTop ?? 0
  return Math.max(0, document.documentElement.scrollHeight - viewportHeight - offsetTop)
}

function scrollDeltaForFooterBlock(
  topEl: HTMLElement,
  bottomEl: HTMLElement,
  bottomLimit: number,
): number {
  const topRect = topEl.getBoundingClientRect()
  const bottomRect = bottomEl.getBoundingClientRect()
  const blockTop = topRect.top
  const blockBottom = bottomRect.bottom
  const blockHeight = blockBottom - blockTop
  const available = bottomLimit - VIEWPORT_TOP_MARGIN_PX

  let delta = 0
  if (blockBottom > bottomLimit) {
    delta = blockBottom - bottomLimit
  } else if (blockHeight <= available && blockTop < VIEWPORT_TOP_MARGIN_PX) {
    const upward = blockTop - VIEWPORT_TOP_MARGIN_PX
    if (blockBottom - upward <= bottomLimit) {
      delta = upward
    }
  }
  return delta
}

export type ScrollAboveConsentBannerOptions = {
  bannerRoot: HTMLElement
}

/**
 * Scroll so the footer block from the privacy note through the copyright line sits
 * fully above the open consent banner (comfortable gap). Applies temporary bottom
 * padding on Learn more when needed for max scroll.
 */
export function scrollElementAboveConsentBanner({
  bannerRoot,
}: ScrollAboveConsentBannerOptions): void {
  const block = resolveFooterPrivacyBlock()
  if (!block) {
    window.location.hash = PRIVACY_TOP_ID
    return
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const behavior: ScrollBehavior = reducedMotion ? "auto" : "smooth"

  const runScroll = () => {
    const spacer = computeConsentBannerScrollSpacer(bannerRoot)
    applyConsentBannerScrollSpacer(spacer)

    const bottomLimit = getFooterContentBottomLimit(bannerRoot)
    let delta = scrollDeltaForFooterBlock(block.top, block.bottom, bottomLimit)
    let nextScroll = window.scrollY + delta
    const maxScroll = maxScrollTop()

    if (nextScroll > maxScroll + 1) {
      nextScroll = maxScroll
      delta = nextScroll - window.scrollY
    }

    if (delta !== 0 || nextScroll !== window.scrollY) {
      window.scrollTo({ top: nextScroll, behavior })
    }

    requestAnimationFrame(() => {
      const limit = getFooterContentBottomLimit(bannerRoot)
      const followUp = scrollDeltaForFooterBlock(block.top, block.bottom, limit)
      if (Math.abs(followUp) > 0.5) {
        window.scrollTo({ top: window.scrollY + followUp, behavior: reducedMotion ? "auto" : "smooth" })
      }
    })
  }

  if (reducedMotion) {
    runScroll()
    return
  }

  requestAnimationFrame(runScroll)
}