# Intelligence event tracking (portfolio → Copenhagen)

This site ships a first-party client tracker that POSTs JSON events to **Intelligence**, Ian’s analytics receiver. Events can later be joined with metrics from the job-search tracker **Copenhagen** (for example matching `utm_campaign` to a company slug).

Vercel Web Analytics (`@vercel/analytics`) remains enabled separately and is untouched by this pipeline.

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_INTELLIGENCE_URL` | Yes (for live tracking) | Full HTTPS URL of the receiver `POST` endpoint, e.g. `https://intelligence.example.com/v1/events` |
| `NEXT_PUBLIC_INTELLIGENCE_SITE` | No | Logical site name on every payload (default: `portfolio`) |
| `NEXT_PUBLIC_INTELLIGENCE_DEBUG` | No | Set to `1` to emit events during `next dev` and `console.debug` each payload |

If `NEXT_PUBLIC_INTELLIGENCE_URL` is empty or unset, the tracker is a **silent no-op** (no network calls, no errors).

## Privacy

Tracking is skipped when any of the following apply:

- `navigator.doNotTrack === '1'`
- `navigator.globalPrivacyControl === true`
- `localStorage.intelligence_optout === '1'`
- `NODE_ENV === 'development'` unless `NEXT_PUBLIC_INTELLIGENCE_DEBUG=1`

## Event schema

Every event is a single JSON object:

```json
{
  "event_id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "page_view",
  "ts": "2026-03-23T12:00:00.000Z",
  "site": "portfolio",
  "session_id": "…",
  "visitor_id": "…",
  "path": "/",
  "url": "https://ian-pontorno-portfolio.vercel.app/?utm_source=linkedin&utm_campaign=acme",
  "referrer": "https://www.linkedin.com/",
  "utm": {
    "source": "linkedin",
    "medium": null,
    "campaign": "acme",
    "term": null,
    "content": null
  },
  "lang": "en",
  "viewport": { "w": 1440, "h": 900 },
  "device": "desktop",
  "props": {}
}
```

| Field | Description |
|-------|-------------|
| `event_id` | Random UUID per event |
| `name` | Event type (see below) |
| `ts` | ISO 8601 UTC timestamp |
| `site` | From `NEXT_PUBLIC_INTELLIGENCE_SITE` |
| `session_id` | Random UUID in `sessionStorage` for the tab session |
| `visitor_id` | Random UUID in `localStorage` (anonymous, no PII) |
| `path` | `pathname + search` |
| `url` | Full page URL |
| `referrer` | `document.referrer` or `null` |
| `utm` | Captured from the **first landing URL** of the session and then reused |
| `lang` | Site language (`en` / `es` from localStorage) or `navigator.language` |
| `viewport` | `{ w, h }` in CSS pixels |
| `device` | `mobile` \| `tablet` \| `desktop` |
| `props` | Event-specific metadata |

### UTM and `?ref=` convention

On the first page load of a session, the client reads query parameters:

- Standard: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`
- Shorthand: `ref` → stored as `utm.source` when `utm_source` is absent

Values are persisted in `sessionStorage` for the rest of the session so later client navigations still attribute to the original campaign.

**Job-application links (Copenhagen matching):**

```
https://ian-pontorno-portfolio.vercel.app/?utm_source=linkedin&utm_medium=social&utm_campaign=acme-corp
```

Or with `ref`:

```
https://ian-pontorno-portfolio.vercel.app/?ref=linkedin&utm_campaign=acme-corp
```

Use a **campaign slug** that matches the opportunity id/slug in Copenhagen (e.g. company name normalized to kebab-case).

Deep links to a project with attribution:

```
https://ian-pontorno-portfolio.vercel.app/projects/mim?utm_source=email&utm_campaign=acme-corp
```

## Event types

| `name` | When | `props` |
|--------|------|---------|
| `page_view` | Initial load and client-side route/search changes | `{ path, search, webdriver, client? }` — first `page_view` per tab session also includes `client` (see below); `webdriver` when `navigator.webdriver === true` |
| `visitor_fingerprint` | Once per tab session, after idle (≤150ms budget) | `{ fingerprint: { hash, components_hash } }` |
| `project_view` | Visiting `/projects/[slug]` | `{ slug }` |
| `certificate_view` | Visiting `/certificates/[slug]` | `{ slug }` |
| `project_click` | Click on an internal link to `/projects/[slug]` (beacon, immediate) | `{ slug, href, section }` — `section` is the nearest tracked block id or `null` |
| `certificate_click` | Click on an internal link to `/certificates/[slug]` (beacon, immediate) | `{ slug, href, section }` |
| `section_view` | Tab hidden or `pagehide` (one batch per hide) | `{ section, ms }` — dwell time while the block was ≥50% visible and the document was visible; only sections with `ms >= 1000` |
| `outbound_click` | Delegated click on external links (`<a href>` off-origin, `mailto:`, `tel:`) | `{ href, label, kind, context? }` — `kind`: `github` \| `linkedin` \| `instagram` \| `demo` \| `credential` \| `mailto` \| `other`; `context` is project/certificate slug when on those pages |
| `lang_change` | Language toggle | `{ from, to }` |
| `scroll_depth` | First time scroll reaches 25 / 50 / 75 / 100% per page | `{ depth_pct }` |
| `engagement` | Single flush per hide cycle on `pagehide` or `visibilitychange` → `hidden` (deduped; guard resets when visible again) | `{ duration_ms, max_scroll, active_ms }` — `active_ms` is cumulative visible document time for the page visit |

### First-session `client` metadata (`page_view.props.client`)

Sent on the **first** `page_view` of each tab session only (`sessionStorage.intelligence_client_sent`). Collection is async (≤~120ms budget) and does not block rendering.

| Field | Source |
|-------|--------|
| `ua_data` | `navigator.userAgentData` brands/platform/mobile; optional `getHighEntropyValues(['platformVersion','model','fullVersionList'])` (50ms timeout) |
| `platform` | `userAgentData.platform` or `navigator.platform` |
| `languages` | `navigator.languages` |
| `timezone` | `Intl.DateTimeFormat().resolvedOptions().timeZone` |
| `tz_offset` | `Date.getTimezoneOffset()` |
| `screen` | `{ w, h, avail_w, avail_h, dpr, color_depth }` |
| `viewport` | `{ w, h }` (innerWidth/innerHeight at capture) |
| `hardware` | `{ cores, memory, touch_points }` (`hardwareConcurrency`, `deviceMemory`, `maxTouchPoints`) |
| `connection` | `{ effective_type, downlink, rtt, save_data }` (`navigator.connection`) |
| `cookies_enabled` | `navigator.cookieEnabled` |
| `online` | `navigator.onLine` |
| `prefers` | `{ color_scheme, reduced_motion }` (media queries) |
| `pdf_viewer` | `navigator.pdfViewerEnabled` when present |

### `visitor_fingerprint` (`props.fingerprint`)

Runs in `requestIdleCallback` after the first `page_view`, capped at ~150ms, once per session. Component hashes are SHA-256 hex of:

- **canvas** — 2D text/shape render → data URL digest  
- **webgl** — renderer/vendor (incl. `WEBGL_debug_renderer_info`) + a few GL parameters  
- **audio** — `OfflineAudioContext` oscillator render sum  
- **fonts** — availability among ~30 common families via `measureText`

Overall **`hash`** = SHA-256 of stable JSON of `{ components_hash, client }` where `client` includes only **stable** session metadata: `platform`, `languages`, `timezone`, `screen` (`w`, `h`, `dpr`, `color_depth`), `hardware` (`cores`, `memory`, `touch_points`). Volatile fields (`connection`, `online`, `viewport`, avail sizes, `prefers`, `ua_data` version lists, etc.) are excluded so the hash is stable across sessions in the same browser.

### On-site disclosure

The footer shows a short ES/EN notice (`footer.analyticsPrivacy` in `data/dictionaries.ts`) that anonymous browsing and device data are collected for first-party analytics.

### Server-side bot / crawler `page_view` (middleware)

No-JS bots and AI crawlers are not covered by the client tracker. **Next.js middleware** (see `middleware.ts`, `lib/intelligence-bot-middleware.ts`) sends at most one `page_view` per HTML GET when:

- `User-Agent` matches known crawlers (GPTBot, ClaudeBot, PerplexityBot, Googlebot, …) or generic `bot|crawl|spider|curl|python-requests|headless`
- Request looks like an HTML page (`Accept` includes `text/html` **or** UA is a bot)
- Path is not skipped (`/_next/*`, `/api`, `/images`, static asset extensions, favicon, etc.)

**Humans are never reported here** (only bot UA matches). The POST is scheduled with `event.waitUntil(fetch(…))`, ~1s timeout, errors swallowed. Outbound header: `x-intelligence-server: 1`.

`visitor_id` and `session_id` are the same daily-stable SHA-256 hex of `ua + first client IP + UTC date` (first hop from `x-forwarded-for`, else `x-real-ip`, else `x-vercel-forwarded-for`). Raw IP is **not** in the JSON; when the endpoint URL is HTTPS, middleware sends header **`x-intelligence-client-ip`** for Copenhagen to HMAC (never store raw).

#### Middleware `page_view` props (in addition to standard envelope)

| `props` field | Description |
|---------------|-------------|
| `server_side` | `true` |
| `via` | `"middleware"` |
| `path` | `pathname + search` |
| `referrer` | `Referer` header or `null` |
| `ua` | Full `User-Agent` |
| `accept_language` | `Accept-Language` header |
| `geo` | Vercel geo headers: `country`, `country_region`, `city`, `latitude`, `longitude`, `timezone` |

Optional HTML overrides for outbound clicks:

```html
<a href="https://example.com" data-track data-track-kind="demo" data-track-label="MIM live demo">Demo</a>
```

## Transport

The client sends the JSON body with:

1. `navigator.sendBeacon(url, Blob)` with type `text/plain;charset=UTF-8` when available
2. Otherwise `fetch(url, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body })`

**Why `text/plain`?** A `sendBeacon` payload with `application/json` is treated as a non-simple content type in many browsers and can trigger a CORS preflight. Plain text keeps beacons closer to “simple” requests. The receiver should parse the body as JSON regardless of `Content-Type`.

Errors are swallowed on the client so analytics never break the UI.

## Example payload (`outbound_click`)

```json
{
  "event_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "name": "outbound_click",
  "ts": "2026-03-23T12:05:01.123Z",
  "site": "portfolio",
  "session_id": "b3b3f3b0-6d8e-4c1a-9f2a-111111111111",
  "visitor_id": "a1a1a1a1-6d8e-4c1a-9f2a-222222222222",
  "path": "/",
  "url": "https://ian-pontorno-portfolio.vercel.app/",
  "referrer": null,
  "utm": {
    "source": "linkedin",
    "medium": "social",
    "campaign": "acme-corp",
    "term": null,
    "content": null
  },
  "lang": "en",
  "viewport": { "w": 390, "h": 844 },
  "device": "mobile",
  "props": {
    "href": "https://www.linkedin.com/in/ian-franco-collada-pontorno/",
    "label": "LinkedIn",
    "kind": "linkedin",
    "context": null
  }
}
```

## Reference receiver (Node / Express)

Allow `POST` from the portfolio origin and handle `OPTIONS` preflight. Accept `text/plain` (and optionally `application/json` for manual tests).

```js
import express from "express"
import cors from "cors"

const app = express()
const PORT = process.env.PORT || 8787
const ORIGIN = "https://ian-pontorno-portfolio.vercel.app"

app.use(
  cors({
    origin: ORIGIN,
    methods: ["POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
)

app.post(
  "/v1/events",
  express.text({ type: ["text/plain", "application/json"] }),
  (req, res) => {
    let event
    try {
      event = JSON.parse(req.body)
    } catch {
      return res.status(400).json({ error: "invalid json" })
    }
  // TODO: validate schema, persist to DB, forward to Copenhagen matchers
    console.log(event.name, event.event_id)
    res.status(204).end()
  },
)

app.options("/v1/events", (_req, res) => res.sendStatus(204))

app.listen(PORT, () => console.log(`Intelligence listening on :${PORT}`))
```

### FastAPI variant

```python
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
ORIGIN = "https://ian-pontorno-portfolio.vercel.app"

app.add_middleware(
    CORSMiddleware,
    allow_origins=[ORIGIN],
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

@app.post("/v1/events")
async def events(request: Request):
    body = await request.body()
    import json
    event = json.loads(body.decode("utf-8"))
    # persist / route to Copenhagen
    return Response(status_code=204)

@app.options("/v1/events")
async def events_preflight():
    return Response(status_code=204)
```

## Local receiver + tunnel

1. Run the receiver on `http://localhost:8787/v1/events`.
2. Expose it with Cloudflare Tunnel:

   ```bash
   cloudflared tunnel --url http://localhost:8787
   ```

3. Copy the public HTTPS URL (e.g. `https://xyz.trycloudflare.com/v1/events`).
4. In the Vercel project, set `NEXT_PUBLIC_INTELLIGENCE_URL` to that URL (include path).
5. Redeploy the portfolio so the client picks up the env var.

### Section dwell (`section_view`)

Tracked blocks (by `id` on the home page): `hero`, `selected-projects`, `work-experience`, `activities`, `footer`.

An `IntersectionObserver` with `threshold` including `0.5` marks a section as active when `intersectionRatio >= 0.5`. Dwell time accrues only while the document is visible (`visibilityState === 'visible'`), with a 1 s ticker and scroll/intersection hooks calling the same accumulator. On flush (`visibilitychange` → `hidden`, `pagehide`, or client route change), the client first applies a forced delta from the last visible tick (so the final slice before `hidden` is not dropped), emits `section_view` for sections with `ms >= 1000`, sends `engagement`, then clears section accumulators (route changes reset metrics for the next page). Route-change flushes attach the **previous** page’s `path` and `url` on the envelope (not the post-navigation location).

## Client implementation map

| File | Role |
|------|------|
| `lib/track.ts` | IDs, UTM, privacy gates, payload build, beacon/fetch transport, `slugFromHref`, `sectionIdFromElement` |
| `lib/intelligence-client.ts` | First-session `client` snapshot + sessionStorage flags |
| `lib/intelligence-fingerprint.ts` | Canvas/WebGL/audio/fonts fingerprint + combined `hash` |
| `components/intelligence-tracker.tsx` | Page views, scroll, section dwell, engagement, outbound clicks, project/certificate card clicks, fingerprint scheduling |
| `components/footer.tsx` | `id="footer"` for section dwell, analytics privacy copy |
| `middleware.ts` | Bot/crawler server-side `page_view` via `waitUntil` |
| `lib/intelligence-bot-middleware.ts` | Bot UA detection, payload build, fire-and-forget POST |
| `components/language-context.tsx` | `lang_change` events |
| `app/layout.tsx` | Mounts `<IntelligenceTracker />` ( `<Analytics />` unchanged ) |

## Opt out (manual)

In the browser console:

```js
localStorage.setItem("intelligence_optout", "1")
```

Clear with `localStorage.removeItem("intelligence_optout")`.