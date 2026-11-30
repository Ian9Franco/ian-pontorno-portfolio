type ReleaseAsset = {
  name: string
  browser_download_url: string
}

type LatestRelease = {
  html_url: string
  assets: ReleaseAsset[]
}

const githubHeaders = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "ian-pontorno-portfolio",
}

export async function fetchLatestRelease(
  owner: string,
  repo: string,
): Promise<LatestRelease | null> {
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/releases/latest`, {
    headers: githubHeaders,
    next: { revalidate: 3600 },
  })

  if (!response.ok) return null

  const data = (await response.json()) as LatestRelease
  if (!Array.isArray(data.assets)) return null
  return data
}

export function pickMimWindowsInstaller(assets: ReleaseAsset[]): ReleaseAsset | undefined {
  return assets.find(
    (asset) => /^MIM-Setup-.*\.exe$/i.test(asset.name) && !/blockmap$/i.test(asset.name),
  )
}

export function pickCompanionWindowsInstaller(assets: ReleaseAsset[]): ReleaseAsset | undefined {
  return assets.find((asset) => /^CompanionExplorer(-Setup)?\.exe$/i.test(asset.name))
}