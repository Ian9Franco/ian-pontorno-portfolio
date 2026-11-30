import type { NextRequest } from "next/server"

const POST_TIMEOUT_MS = 1000

const KNOWN_BOT_SUBSTRINGS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "CCBot",
  "Bytespider",
  "Applebot",
  "meta-externalagent",
  "cohere-ai",
  "YouBot",
  "Amazonbot",
  "DuckAssistBot",
  "Googlebot",
  "Bingbot",
] as const

const GENERIC_BOT_PATTERN =
  /\b(bot|crawl|spider|curl|python-requests|headless)\b/i

function trimEnv(value: string | undefined): string | undefined {
  return value && value.trim() !== "" ? value.trim() : undefined
}

export function getMiddlewareIntelligenceEndpoint(): string | undefined {
  return trimEnv(process.env.NEXT_PUBLIC_INTELLIGENCE_URL)
}

export function getMiddlewareIntelligenceSite(): string {
  return trimEnv(process.env.NEXT_PUBLIC_INTELLIGENCE_SITE) ?? "portfolio"
}

export function isBotUserAgent(ua: string): boolean {
  if (!ua) return false
  const lower = ua.toLowerCase()
  for (const needle of KNOWN_BOT_SUBSTRINGS) {
    if (lower.includes(needle.toLowerCase())) return true
  }
  return GENERIC_BOT_PATTERN.test(ua)
}

export function shouldSkipMiddlewarePath(pathname: string): boolean {
  if (pathname.startsWith("/_next/static") || pathname.startsWith("/_next/image")) {
    return true
  }
  if (pathname.startsWith("/api")) return true
  if (pathname === "/favicon.ico" || pathname.startsWith("/favicon")) return true
  if (pathname.startsWith("/images/")) return true
  if (/\.(png|jpe?g|gif|webp|svg|ico|avif|woff2?|ttf|otf|eot|css|js|map|txt|xml)$/i.test(pathname)) {
    return true
  }
  return false
}

export function isHtmlPageRequest(request: NextRequest, ua: string): boolean {
  const accept = request.headers.get("accept") ?? ""
  return accept.includes("text/html") || isBotUserAgent(ua)
}

export function shouldReportBotPageView(request: NextRequest): boolean {
  if (request.method !== "GET") return false
  if (!getMiddlewareIntelligenceEndpoint()) return false

  const { pathname } = request.nextUrl
  if (shouldSkipMiddlewarePath(pathname)) return false

  const ua = request.headers.get("user-agent") ?? ""
  if (!isBotUserAgent(ua)) return false
  if (!isHtmlPageRequest(request, ua)) return false

  return true
}

function utcDayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(input),
  )
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

/** First client IP from proxy headers (never included in JSON body). */
export function resolveFirstClientIp(request: NextRequest): string {
  const xff = request.headers.get("x-forwarded-for")
  if (xff) {
    const first = xff.split(",")[0]?.trim()
    if (first) return first
  }
  const realIp = request.headers.get("x-real-ip")?.trim()
  if (realIp) return realIp
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for")
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim()
    if (first) return first
  }
  return ""
}

export async function botStableId(ua: string, clientIp: string): Promise<string> {
  return sha256Hex(`${ua}\x1e${clientIp}\x1e${utcDayKey()}`)
}

function parseUtm(search: string): {
  source: string | null
  medium: string | null
  campaign: string | null
  term: string | null
  content: string | null
} {
  const params = new URLSearchParams(search)
  const ref = params.get("ref")
  return {
    source: params.get("utm_source") ?? ref,
    medium: params.get("utm_medium"),
    campaign: params.get("utm_campaign"),
    term: params.get("utm_term"),
    content: params.get("utm_content"),
  }
}

function readGeo(request: NextRequest): Record<string, string | null> {
  return {
    country: request.headers.get("x-vercel-ip-country"),
    country_region: request.headers.get("x-vercel-ip-country-region"),
    city: request.headers.get("x-vercel-ip-city"),
    latitude: request.headers.get("x-vercel-ip-latitude"),
    longitude: request.headers.get("x-vercel-ip-longitude"),
    timezone: request.headers.get("x-vercel-ip-timezone"),
  }
}

function primaryLanguage(acceptLanguage: string | null): string {
  if (!acceptLanguage) return "en"
  const first = acceptLanguage.split(",")[0]?.trim()
  return first || "en"
}

export async function postBotPageView(request: NextRequest): Promise<void> {
  const endpoint = getMiddlewareIntelligenceEndpoint()
  if (!endpoint) return

  const ua = request.headers.get("user-agent") ?? ""
  const clientIp = resolveFirstClientIp(request)
  const stableId = await botStableId(ua, clientIp)

  const pathname = request.nextUrl.pathname
  const search = request.nextUrl.search
  const path = pathname + search
  const url = request.nextUrl.href

  const referrer = request.headers.get("referer")
  const acceptLanguage = request.headers.get("accept-language")

  const payload = {
    event_id: crypto.randomUUID(),
    name: "page_view",
    ts: new Date().toISOString(),
    site: getMiddlewareIntelligenceSite(),
    session_id: stableId,
    visitor_id: stableId,
    path,
    url,
    referrer: referrer && referrer.trim() !== "" ? referrer : null,
    utm: parseUtm(search),
    lang: primaryLanguage(acceptLanguage),
    viewport: { w: 0, h: 0 },
    device: "desktop" as const,
    props: {
      server_side: true,
      via: "middleware",
      path,
      referrer: referrer && referrer.trim() !== "" ? referrer : null,
      ua,
      accept_language: acceptLanguage,
      geo: readGeo(request),
    },
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), POST_TIMEOUT_MS)

  const headers: Record<string, string> = {
    "Content-Type": "text/plain;charset=UTF-8",
    "x-intelligence-server": "1",
  }
  if (clientIp && endpoint.startsWith("https://")) {
    headers["x-intelligence-client-ip"] = clientIp
  }

  try {
    await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch {
    /* never block or surface errors */
  } finally {
    clearTimeout(timeoutId)
  }
}