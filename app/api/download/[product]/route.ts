import { NextResponse } from "next/server"
import {
  fetchLatestRelease,
  pickCompanionWindowsInstaller,
  pickMimWindowsInstaller,
} from "@/lib/github-latest-release"

const targets = {
  mim: { owner: "Ian9Franco", repo: "MIM", pick: pickMimWindowsInstaller },
  "companion-explorer": {
    owner: "Ian9Franco",
    repo: "companion_explorer",
    pick: pickCompanionWindowsInstaller,
  },
} as const

type Product = keyof typeof targets

function isProduct(value: string): value is Product {
  return value in targets
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ product: string }> },
) {
  const { product } = await context.params

  if (!isProduct(product)) {
    return NextResponse.json({ error: "Unknown product" }, { status: 404 })
  }

  const { owner, repo, pick } = targets[product]
  const release = await fetchLatestRelease(owner, repo)
  const fallback = `https://github.com/${owner}/${repo}/releases/latest`

  if (!release) {
    return NextResponse.redirect(fallback, 302)
  }

  const asset = pick(release.assets)
  if (!asset) {
    return NextResponse.redirect(release.html_url || fallback, 302)
  }

  return NextResponse.redirect(asset.browser_download_url, 302)
}