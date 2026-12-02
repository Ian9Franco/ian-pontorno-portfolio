const GLYPHS = "█▓▒░╳╗╔╝═◊◈⬡⊛⊗∀∃∆ΩΞΛДЖψφλ"

export type GlitchTickState = {
  tick: number
  slice: number
}

export function nextGlitchTick(prev: GlitchTickState): GlitchTickState {
  return {
    tick: prev.tick + 1,
    slice: mix32(prev.tick + 1, prev.slice),
  }
}

/** Deterministic mix (UI glitch only — not for security). */
export function mix32(a: number, b: number): number {
  let x = (a ^ b) >>> 0
  x = Math.imul(x ^ (x >>> 16), 2246822519) >>> 0
  x = Math.imul(x ^ (x >>> 13), 3266489917) >>> 0
  return (x ^ (x >>> 16)) >>> 0
}

function pickIndex<T>(items: readonly T[], state: GlitchTickState, salt: number): number {
  if (items.length === 0) return 0
  return mix32(state.tick, salt) % items.length
}

function pick<T>(items: readonly T[], state: GlitchTickState, salt: number): T {
  return items[pickIndex(items, state, salt)] as T
}

function applyFormat(text: string, format: number): string {
  switch (format % 7) {
    case 0:
      return text.toUpperCase()
    case 1:
      return text.toLowerCase()
    case 2:
      return [...text].reverse().join("")
    case 3:
      return text.replace(/[aeiouáéíóú]/gi, (m) => (m === m.toUpperCase() ? "◊" : "▒"))
    case 4:
      return text
        .split(/\s+/)
        .map((w) => (w.length > 4 ? w.slice(0, 2) + "…" + w.slice(-2) : w))
        .join(" · ")
    case 5: {
      const glyphChars = [...GLYPHS]
      return text.replace(/[a-z]/gi, (c, i) => {
        const flip = mix32(format, i + 5) % 100
        return flip > 65 ? glyphChars[mix32(i, format) % glyphChars.length]! : c
      })
    }
  }
  return `${text.slice(0, 12)} // ${text.length.toString(16).toUpperCase()}`
}

export function buildGlitchLine(pool: readonly string[], state: GlitchTickState): string {
  const base = pick(pool, state, 11)
  const useTail = mix32(state.tick, 13) % 100 > 40
  const slice = useTail
    ? base.slice(mix32(state.tick, 17) % Math.max(1, base.length - 8))
    : base
  const alt = pick(pool, state, 19).slice(0, 40)
  const formatA = mix32(state.tick, 23) % 7
  const formatB = mix32(state.tick, 29) % 7
  const mixed = pick([slice, alt, applyFormat(slice, formatA)], state, 31)
  return applyFormat(mixed, formatB).slice(0, 160)
}

export function buildGlitchToken(pool: readonly string[], state: GlitchTickState): string {
  const words = pick(pool, state, 37).split(/\s+/).filter(Boolean)
  const w =
    words.length > 0
      ? words[mix32(state.tick, 41) % words.length]
      : "???"
  const format = mix32(state.tick, 43) % 5
  return applyFormat(w, format).slice(0, 24)
}