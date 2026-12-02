/**
 * One-off resize/compress for assets flagged by Lighthouse PageSpeed.
 * Run: node scripts/optimize-lighthouse-images.mjs
 */
import fs from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const root = path.join(import.meta.dirname, "..", "public")

/** @type {{ rel: string, max: number, replacePng?: boolean }[]} */
const targets = [
  { rel: "images/projects/plotter.png", max: 128, replacePng: true },
  { rel: "images/profile/defaultRect.png", max: 320, replacePng: true },
  { rel: "images/profile/hoverRect.png", max: 320, replacePng: true },
  { rel: "images/profile/hi!.png", max: 384, replacePng: true },
  { rel: "images/projects/pontorno-vault.png", max: 128, replacePng: true },
  { rel: "images/projects/ciervo-negro.png", max: 128, replacePng: true },
  { rel: "images/projects/companion.png", max: 128, replacePng: true },
  { rel: "images/projects/mim.png", max: 128, replacePng: true },
  { rel: "images/experience/Fanger.png", max: 192, replacePng: true },
  { rel: "images/experience/codere.png", max: 128, replacePng: true },
  { rel: "images/experience/illumi.png", max: 128, replacePng: true },
  { rel: "icons/readme.png", max: 32, replacePng: true },
]

async function optimizeOne({ rel, max, replacePng }) {
  const input = path.join(root, rel)
  const webpRel = rel.replace(/\.png$/i, ".webp")
  const webpOut = path.join(root, webpRel)

  const before = (await fs.stat(input)).size
  await sharp(input)
    .resize(max, max, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(webpOut)

  const webpSize = (await fs.stat(webpOut)).size
  console.log(`${rel} → ${webpRel}: ${(before / 1024).toFixed(1)} KiB → ${(webpSize / 1024).toFixed(1)} KiB`)

  if (replacePng) {
    await sharp(input)
      .resize(max, max, { fit: "inside", withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true })
      .toFile(input + ".tmp")
    await fs.rename(input + ".tmp", input)
    const after = (await fs.stat(input)).size
    console.log(`  PNG recompressed: ${(after / 1024).toFixed(1)} KiB`)
  }
}

for (const t of targets) {
  await optimizeOne(t)
}