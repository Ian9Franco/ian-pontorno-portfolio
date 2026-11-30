/**
 * Lightweight browser fingerprint (canvas, WebGL, audio, fonts) for analytics.
 */

import { getCachedClientForFingerprint } from "@/lib/intelligence-client"

export type FingerprintComponents = {
  canvas: string | null
  webgl: string | null
  audio: string | null
  fonts: string | null
}

export type VisitorFingerprint = {
  hash: string
  components_hash: FingerprintComponents
}

const FONT_PROBE_LIST = [
  "Arial",
  "Arial Black",
  "Calibri",
  "Cambria",
  "Comic Sans MS",
  "Consolas",
  "Courier New",
  "Georgia",
  "Helvetica",
  "Impact",
  "Lucida Console",
  "Lucida Sans Unicode",
  "Monaco",
  "Palatino Linotype",
  "Segoe UI",
  "Tahoma",
  "Times New Roman",
  "Trebuchet MS",
  "Verdana",
  "Geneva",
  "Helvetica Neue",
  "Gill Sans",
  "Futura",
  "Franklin Gothic Medium",
  "Century Gothic",
  "Optima",
  "Baskerville",
  "Didot",
  "Rockwell",
  "American Typewriter",
] as const

const FINGERPRINT_BUDGET_MS = 150

function deadlineExceeded(deadline: number): boolean {
  return Date.now() >= deadline
}

export function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value)
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => stableStringify(v)).join(",")}]`
  }
  const obj = value as Record<string, unknown>
  const keys = Object.keys(obj).sort()
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(obj[k])}`).join(",")}}`
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest("SHA-256", data)
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

async function hashCanvas(deadline: number): Promise<string | null> {
  if (deadlineExceeded(deadline)) return null
  try {
    const canvas = document.createElement("canvas")
    canvas.width = 220
    canvas.height = 48
    const ctx = canvas.getContext("2d")
    if (!ctx) return null
    ctx.textBaseline = "alphabetic"
    ctx.fillStyle = "#f60"
    ctx.fillRect(0, 0, 120, 48)
    ctx.fillStyle = "#069"
    ctx.font = '16px "Arial"'
    ctx.fillText("Intelligence fp 🎨", 2, 16)
    ctx.strokeStyle = "rgba(10, 80, 160, 0.7)"
    ctx.arc(60, 24, 18, 0, Math.PI * 2)
    ctx.stroke()
  const dataUrl = canvas.toDataURL()
    return await sha256Hex(dataUrl)
  } catch {
    return null
  }
}

async function hashWebgl(deadline: number): Promise<string | null> {
  if (deadlineExceeded(deadline)) return null
  try {
    const canvas = document.createElement("canvas")
    const gl =
      canvas.getContext("webgl", { preserveDrawingBuffer: true }) ??
      canvas.getContext("experimental-webgl", { preserveDrawingBuffer: true })
    if (!gl || !(gl instanceof WebGLRenderingContext)) return null

    const parts: string[] = [
      String(gl.getParameter(gl.VERSION)),
      String(gl.getParameter(gl.SHADING_LANGUAGE_VERSION)),
      String(gl.getParameter(gl.VENDOR)),
      String(gl.getParameter(gl.RENDERER)),
      String(gl.getParameter(gl.MAX_TEXTURE_SIZE)),
      String(gl.getParameter(gl.MAX_VERTEX_ATTRIBS)),
    ]

    const debug = gl.getExtension("WEBGL_debug_renderer_info")
    if (debug) {
      parts.push(
        String(gl.getParameter(debug.UNMASKED_VENDOR_WEBGL)),
        String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)),
      )
    }

    return await sha256Hex(parts.join("|"))
  } catch {
    return null
  }
}

async function hashAudio(deadline: number): Promise<string | null> {
  if (deadlineExceeded(deadline)) return null
  try {
    const OfflineCtx =
      window.OfflineAudioContext ??
      (window as Window & { webkitOfflineAudioContext?: typeof OfflineAudioContext })
        .webkitOfflineAudioContext
    if (!OfflineCtx) return null

    const ctx = new OfflineCtx(1, 44100, 44100)
    const osc = ctx.createOscillator()
    osc.type = "triangle"
    osc.frequency.value = 440
    const comp = ctx.createDynamicsCompressor()
    osc.connect(comp)
    comp.connect(ctx.destination)
    osc.start(0)
    const buffer = await ctx.startRendering()
    if (deadlineExceeded(deadline)) return null
    const channel = buffer.getChannelData(0)
    let sum = 0
    const step = Math.max(1, Math.floor(channel.length / 1024))
    for (let i = 0; i < channel.length; i += step) {
      sum += Math.abs(channel[i])
    }
    return await sha256Hex(sum.toFixed(6))
  } catch {
    return null
  }
}

async function hashFonts(deadline: number): Promise<string | null> {
  if (deadlineExceeded(deadline)) return null
  try {
    const body = document.body
    const span = document.createElement("span")
    span.style.position = "absolute"
    span.style.left = "-9999px"
    span.style.fontSize = "48px"
    span.textContent = "mmmmmmmmlli"
    body.appendChild(span)

    const baseFonts = ["monospace", "sans-serif"]
    const baseWidths: number[] = []
    for (const bf of baseFonts) {
      span.style.fontFamily = bf
      baseWidths.push(span.offsetWidth)
    }

    const detected: string[] = []
    for (const font of FONT_PROBE_LIST) {
      if (deadlineExceeded(deadline)) break
      let available = false
      for (let i = 0; i < baseFonts.length; i++) {
        span.style.fontFamily = `"${font}", ${baseFonts[i]}`
        if (span.offsetWidth !== baseWidths[i]) {
          available = true
          break
        }
      }
      if (available) detected.push(font)
    }
    body.removeChild(span)
    return await sha256Hex(detected.join(","))
  } catch {
    return null
  }
}

export async function collectVisitorFingerprint(): Promise<VisitorFingerprint | null> {
  if (typeof window === "undefined" || !crypto?.subtle) return null

  const deadline = Date.now() + FINGERPRINT_BUDGET_MS

  const components_hash: FingerprintComponents = {
    canvas: await hashCanvas(deadline),
    webgl: await hashWebgl(deadline),
    audio: await hashAudio(deadline),
    fonts: deadlineExceeded(deadline) ? null : await hashFonts(deadline),
  }

  const clientMeta = getCachedClientForFingerprint()
  const payload = {
    components_hash,
    client: clientMeta ?? {},
  }
  const hash = await sha256Hex(stableStringify(payload))

  return { hash, components_hash }
}