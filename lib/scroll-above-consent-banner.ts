const PRIVACY_TOP_ID = "footer-analytics-privacy"
const PAGE_NOTE_ID = "guestbook"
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

function findLastContentInMain(): HTMLElement | null {
  const main = document.querySelector("main")
  if (!main) return null

  const measured: HTMLElement[] = []
  main.querySelectorAll<HTMLElement>("*:not(script):not(style)").forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.width > 0 || rect.height > 0) measured.push(el)
  })

  if (measured.length === 0) return main instanceof HTMLElement ? main : null

  let last = measured[0]
  let lastDocumentBottom = last.getBoundingClientRect().bottom + window.scrollY
  for (const el of measured) {
    const bottom = el.getBoundingClientRect().bottom + window.scrollY
    if (bottom >= lastDocumentBottom) {
      lastDocumentBottom = bottom
      last = el
    }
  }
  return last
}

function resolvePrivacyToPageEndRegion(): {
  top: HTMLElement
  bottom: HTMLElement
} | null {
  const top = document.getElementById(PRIVACY_TOP_ID)
  if (!top) return null

  const note = document.getElementById(PAGE_NOTE_ID)
  const bottom = note ?? findLastContentInMain()
  if (!bottom) return null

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

function getContentBottomLimit(bannerRoot: HTMLElement): number {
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

function measureRegion(
  topEl: HTMLElement,
  bottomEl: HTMLElement,
): { blockTop: number; blockBottom: number; blockHeight: number } {
  const topRect = topEl.getBoundingClientRect()
  const bottomRect = bottomEl.getBoundingClientRect()
  const blockTop = topRect.top
  const blockBottom = bottomRect.bottom
  return { blockTop, blockBottom, blockHeight: blockBottom - blockTop }
}

/**
 * Scroll position: page end above the banner when it fits; otherwise privacy at top.
 */
function targetScrollYForRegion(
  topEl: HTMLElement,
  bottomEl: HTMLElement,
  bottomLimit: number,
): number {
  const { blockTop, blockBottom, blockHeight } = measureRegion(topEl, bottomEl)
  const available = bottomLimit - VIEWPORT_TOP_MARGIN_PX
  let scrollY = window.scrollY

  if (blockHeight > available) {
    scrollY += blockTop - VIEWPORT_TOP_MARGIN_PX
    return Math.min(Math.max(0, scrollY), maxScrollTop())
  }

  if (blockBottom > bottomLimit) {
    scrollY += blockBottom - bottomLimit
  } else if (blockTop < VIEWPORT_TOP_MARGIN_PX) {
    const lift = blockTop - VIEWPORT_TOP_MARGIN_PX
    if (blockBottom - lift <= bottomLimit) {
      scrollY += lift
    } else {
      scrollY += blockBottom - bottomLimit
    }
  }

  return Math.min(Math.max(0, scrollY), maxScrollTop())
}

export type ScrollAboveConsentBannerOptions = {
  bannerRoot: HTMLElement
}

/**
 * Scroll so privacy copy through the page's last main content (Note / guestbook) sits
 * above the open consent banner. Spacer = banner height + gap + safe-area on Learn more.
 */
export function scrollElementAboveConsentBanner({
  bannerRoot,
}: ScrollAboveConsentBannerOptions): void {
  const region = resolvePrivacyToPageEndRegion()
  if (!region) {
    window.location.hash = PRIVACY_TOP_ID
    return
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const behavior: ScrollBehavior = reducedMotion ? "auto" : "smooth"

  const runScroll = () => {
    applyConsentBannerScrollSpacer(computeConsentBannerScrollSpacer(bannerRoot))

    const bottomLimit = getContentBottomLimit(bannerRoot)
    const nextScroll = targetScrollYForRegion(region.top, region.bottom, bottomLimit)

    window.scrollTo({ top: nextScroll, behavior })

    requestAnimationFrame(() => {
      const limit = getContentBottomLimit(bannerRoot)
      const corrected = targetScrollYForRegion(region.top, region.bottom, limit)
      if (Math.abs(corrected - window.scrollY) > 0.5) {
        window.scrollTo({ top: corrected, behavior: reducedMotion ? "auto" : "smooth" })
      }
    })
  }

  if (reducedMotion) {
    runScroll()
    return
  }

  requestAnimationFrame(runScroll)
}