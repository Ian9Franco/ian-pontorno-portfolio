# Cloudflare Workers (OpenNext)

This Next.js app deploys to Cloudflare Workers via [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare/get-started) and Wrangler.

## Workers Builds (dashboard)

| Setting | Value |
| --- | --- |
| **Build command** | `pnpm exec opennextjs-cloudflare build` |
| **Deploy command** | `pnpm exec wrangler deploy` |
| **Preview command** | `pnpm exec wrangler deploy` (optional; same as production deploy) |
| **Root directory** | `/` |

Do **not** set the build command to `npm run build` alone: `package.json` `build` runs `next build`, while Workers needs **OpenNext** output in `.open-next/`. OpenNext calls `next build` internally.

Equivalent with npm: `npm exec opennextjs-cloudflare build` then `npm exec wrangler deploy`.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| `Command "wrangler" not found` on deploy | OpenNext/Wangler not in `package.json`, or install step skipped. Need commit `f2246f4+` on `main`. |
| Build OK but deploy fails instantly | Deploy command still `npm run build` only — no `.open-next/worker.js`. |
| `npx wrangler deploy` runs “migrate” | Missing `wrangler.jsonc` in repo; use committed config + project Wrangler from `devDependencies`. |
| Deploy auth errors | Set **Workers Builds** API token (`CLOUDFLARE_API_TOKEN`) with Workers Scripts edit scope. |

GitHub **Portfolio CI** uses **pnpm** (`pnpm-lock.yaml`), same as Cloudflare install — not `npm ci`.

## Local

```bash
pnpm install
pnpm run build          # produces .open-next/
pnpm exec wrangler deploy
pnpm run preview:cloudflare
```

Do not rely on bare `npx wrangler deploy` without a prior OpenNext build and a committed `wrangler.jsonc`.