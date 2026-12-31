/**
 * First-party self-traffic tagging (never used for authentication).
 *
 * Open once on each personal device:
 *   https://<portfolio>/?me=<OWNER_DEVICE_SECRET>&device=iphone-17
 *   https://<portfolio>/?me=<OWNER_DEVICE_SECRET>&device=pc-casa
 * Clear the tag on a device:
 *   https://<portfolio>/?me=<OWNER_DEVICE_SECRET>&device=off
 */

export const OWNER_DEVICE_COOKIE = "ian_owner_device"
const OWNER_COOKIE_MAX_AGE_SEC = 365 * 24 * 60 * 60 // 1 year

const SAFE_LABEL_RE = /^[a-zA-Z0-9][a-zA-Z0-9 _-]{0,39}$/

export function sanitizeOwnerDeviceLabel(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim()
  if (!trimmed) return "Propio"
  if (!SAFE_LABEL_RE.test(trimmed)) {
    return trimmed.replace(/[^a-zA-Z0-9 _-]/g, "").trim().slice(0, 40) || "Propio"
  }
  return trimmed
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return diff === 0
}

export function ownerCookieMaxAge(): number {
  return OWNER_COOKIE_MAX_AGE_SEC
}

/** Client-side helper to read the non-secret device label cookie. */
export function readOwnerDeviceCookie(): string | null {
  if (typeof document === "undefined") return null
  try {
    const prefix = `${OWNER_DEVICE_COOKIE}=`
    const parts = document.cookie.split(";")
    for (const part of parts) {
      const trimmed = part.trim()
      if (trimmed.startsWith(prefix)) {
        const val = decodeURIComponent(trimmed.slice(prefix.length)).trim()
        return val ? val.slice(0, 40) : null
      }
    }
    return null
  } catch {
    return null
  }
}
