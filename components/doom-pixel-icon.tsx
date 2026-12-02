/** 16×16 pixel-art mask (inspired look; original SVG). */
export function DoomPixelIcon({ size = 64 }: { size?: number }) {
  // #0f4d1a hood, #7cff9a glow, #1a0a0a eyes
  const pixels: string[] = [
    "................",
    "....11111111....",
    "...1222222221...",
    "..122222222221..",
    ".1222222222221.",
    ".1222112211221.",
    "1222111122111221",
    "1222111122111221",
    ".1222112211221.",
    ".1222222222221.",
    "..122222222221..",
    "...1222222221...",
    "....12222221....",
    ".....12221......",
    "......111.......",
    "................",
  ]

  const color = (c: string) => {
    switch (c) {
      case "1":
        return "#0a2e12"
      case "2":
        return "#1f9b4a"
      default:
        return "transparent"
    }
  }

  const cell = size / 16

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="drop-shadow-[0_0_12px_rgba(34,197,94,0.55)]"
      aria-hidden
      style={{ imageRendering: "pixelated" }}
    >
      {pixels.map((row, y) =>
        row.split("").map((ch, x) => (
          <rect
            key={`${x}-${y}`}
            x={x * cell}
            y={y * cell}
            width={cell}
            height={cell}
            fill={color(ch)}
          />
        )),
      )}
      <rect x={cell * 5.2} y={cell * 6} width={cell * 1.2} height={cell * 1.4} fill="#0a0a0a" />
      <rect x={cell * 9.6} y={cell * 6} width={cell * 1.2} height={cell * 1.4} fill="#0a0a0a" />
    </svg>
  )
}