# Cloudflare Workers (OpenNext)

This Next.js app deploys to Cloudflare Workers via [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare/get-started). Official guide: [Cloudflare OpenNext](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/).

Keep `"build": "next build"` in `package.json` — OpenNext invokes that script internally.

## Workers Builds (dashboard)

| Setting | Command |
| --- | --- |
| **Build command** | `pnpm exec opennextjs-cloudflare build` |
| **Deploy command** | `pnpm exec opennextjs-cloudflare deploy` |
| **Preview command** (optional) | `pnpm exec opennextjs-cloudflare deploy` |
| **Root directory** | `/` |

Do **not** use `npm run build` / `pnpm run build` as the Workers **Build command**. That only runs `next build` (folder `.next/`). Workers need the OpenNext step (folder `.open-next/`). Otherwise deploy fails with:

`Could not find compiled Open Next config, did you run the build command?`

npm equivalents: `npm exec opennextjs-cloudflare build` and `npm exec opennextjs-cloudflare deploy`.

Package shortcuts: `pnpm run cf:build` and `pnpm run cf:deploy`.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| `Could not find compiled Open Next config` | Build command is still `npm run build` — switch to `opennextjs-cloudflare build`. |
| `Command "wrangler" not found` | Missing `wrangler` in `devDependencies` (need commit `f2246f4+` on `main`). |
| Deploy auth errors | **Workers Builds** API token (`CLOUDFLARE_API_TOKEN`) with Workers Scripts edit scope. |

GitHub **Portfolio CI** uses `pnpm run build` (`next build` only) for Vercel parity — not the OpenNext Workers pipeline.

## Local

```bash
pnpm install
pnpm exec opennextjs-cloudflare build
pnpm exec opennextjs-cloudflare deploy   # needs Cloudflare credentials
pnpm run preview:cloudflare
```

Committed `wrangler.jsonc` and `open-next.config.ts` are required; do not rely on Wrangler auto-migrate in CI.