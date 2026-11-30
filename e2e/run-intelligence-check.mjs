#!/usr/bin/env node
/**
 * Headless check for section_view / engagement flush timing.
 * Uses a temp @playwright/test install (does not touch pnpm-lock.yaml).
 *
 * Usage: node e2e/run-intelligence-check.mjs
 * Requires: production build already run (`pnpm build`).
 */
import { createServer } from "node:http"
import { spawn, spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "node:module"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, "..")
const tmpDeps = process.env.PLAYWRIGHT_TMP_DIR ?? "/tmp/pw-intel"

function ensurePlaywright() {
  const require = createRequire(import.meta.url)
  try {
    require.resolve("playwright", { paths: [tmpDeps] })
    return tmpDeps
  } catch {
    /* install */
  }
  fs.mkdirSync(tmpDeps, { recursive: true })
  const init = spawnSync("npm", ["init", "-y"], { cwd: tmpDeps, stdio: "pipe" })
  if (init.status !== 0) {
    throw new Error(`npm init failed: ${init.stderr?.toString() ?? ""}`)
  }
  const install = spawnSync(
    "npm",
    ["install", "playwright@1.49.1", "--no-save", "--no-package-lock"],
    { cwd: tmpDeps, stdio: "inherit" },
  )
  if (install.status !== 0) throw new Error("playwright install failed")
  spawnSync("npx", ["playwright", "install", "chromium"], {
    cwd: tmpDeps,
    stdio: "inherit",
  })
  return tmpDeps
}

const depsDir = ensurePlaywright()
const require = createRequire(path.join(depsDir, "package.json"))
const { chromium } = require("playwright")

/** @type {{ name: string; props: Record<string, unknown> }[]} */
const capturedEvents = []

function startMockIntelligence() {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      if (req.method === "POST") {
        const chunks = []
        req.on("data", (c) => chunks.push(c))
        req.on("end", () => {
          try {
            const event = JSON.parse(Buffer.concat(chunks).toString("utf8"))
            capturedEvents.push({ name: event.name, props: event.props ?? {} })
          } catch {
            /* ignore */
          }
          res.writeHead(204)
          res.end()
        })
        return
      }
      res.writeHead(404)
      res.end()
    })
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address()
      const port = typeof addr === "object" && addr ? addr.port : 0
      resolve({ server, url: `http://127.0.0.1:${port}/events` })
    })
  })
}

function startNext(port, intelligenceUrl) {
  return spawn("pnpm", ["start", "-p", String(port)], {
    cwd: root,
    env: {
      ...process.env,
      PORT: String(port),
      NEXT_PUBLIC_INTELLIGENCE_URL: intelligenceUrl,
    },
    stdio: ["ignore", "pipe", "pipe"],
  })
}

async function waitForServer(port, timeoutMs = 60_000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/`)
      if (res.ok) return
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error("next start did not become ready")
}

async function main() {
  const { server, url: intelligenceUrl } = await startMockIntelligence()
  const port = 3456
  const child = startNext(port, intelligenceUrl)
  const browser = await chromium.launch({ headless: true })

  try {
    await waitForServer(port)
    const page = await browser.newPage()

    await page.route("**/*", async (route) => {
      const req = route.request()
      if (req.method() === "POST" && req.postData()) {
        try {
          const event = JSON.parse(req.postData())
          capturedEvents.push({ name: event.name, props: event.props ?? {} })
        } catch {
          /* ignore */
        }
        await route.fulfill({ status: 204, body: "" })
        return
      }
      await route.continue()
    })

    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle" })

    for (const id of ["hero", "selected-projects", "work-experience"]) {
      await page.evaluate((sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ block: "center" })
      }, id)
      await page.waitForTimeout(1500)
    }

    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        get() {
          return "hidden"
        },
      })
      document.dispatchEvent(new Event("visibilitychange"))
    })
    await page.waitForTimeout(500)

    const sectionViews = capturedEvents.filter((e) => e.name === "section_view")
    const engagement = capturedEvents.find((e) => e.name === "engagement")

    if (sectionViews.length === 0) {
      throw new Error(`expected section_view events, got: ${JSON.stringify(capturedEvents.map((e) => e.name))}`)
    }
    for (const evt of sectionViews) {
      if (/** @type {number} */ (evt.props.ms) < 1000) {
        throw new Error(`section_view ms too low: ${JSON.stringify(evt)}`)
      }
    }
    if (!engagement) {
      throw new Error("missing engagement event")
    }
    if (/** @type {number} */ (engagement.props.active_ms) < 2000) {
      throw new Error(`active_ms too low: ${JSON.stringify(engagement.props)}`)
    }
    if (/** @type {number} */ (engagement.props.duration_ms) < 2000) {
      throw new Error(`duration_ms too low: ${JSON.stringify(engagement.props)}`)
    }

    console.log("OK", {
      section_views: sectionViews.length,
      active_ms: engagement.props.active_ms,
      duration_ms: engagement.props.duration_ms,
    })
  } finally {
    await browser.close()
    child.kill("SIGTERM")
    await new Promise((resolve) => server.close(resolve))
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})