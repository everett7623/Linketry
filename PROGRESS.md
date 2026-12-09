# PROGRESS.md — Build Status

Quick reference for what is done, what is in progress, and what is not started.

Last updated: 2026-12-09

Day-to-day: use the **Overall Status** table and the newest release section below. Older sections are a publish journal. Doc map: `docs/README.md`.

---

## Brand icons, dashboard polish, and security dependency updates — v0.36.0

- Upgraded Worker `hono` `4.13.14 → 4.13.24` (`npm audit --omit=dev` back to 0) plus in-range Admin/Site/dev updates (`tailwindcss` 4.3.5, `vite` 6.4.6, `react-router-dom` 7.18.7, `lucide-react` 0.577.0, `@playwright/test` 1.65.2, `@axe-core/playwright` 4.14.1, `prettier` 3.10.2); Wrangler stays on `4.151.1` with the `undici 7.30.1` override (H7).
- Redesigned dark/light `favicon.svg` across Admin and project site; removed `BrandMark` outer glow shadows; enlarged mobile action icon touch targets; compact `2+1` clickable KPI cards with `tabular-nums` on Overview; collapsed empty UTM cards on Link Analytics; added bottom padding to Sidebar nav.
- Fixed 3 drifted Admin Playwright smoke assertions from v0.35.0/v0.35.2 and added `password_hash IS NULL` guard to `getPopularLinksForWarmup`.
- Full local 3-track CI mirror passed: deployment 92, Demo API 6, site 10, Worker 191, Admin unit 74, Admin smoke 45, Prod/Demo builds 3×2, Quick Deploy + Wrangler dry-run (491.00 KiB / gzip 112.92 KiB).
- Deployed `2f70dc2`: production `48243852099`, Demo `48243156858`, site `48244409918`. Live `go.uukk.de`, `admin.uukk.de`, `demoapi.linketry.com`, `demo.linketry.com`, and `linketry.com` all report `0.36.0`. [Release v0.36.0](https://github.com/everett7623/Linketry/releases/tag/v0.36.0).

## Developer documentation consolidation — v0.35.4

- Added `docs/README.md`; removed `DEVELOPMENT_GUIDE.md` / `I18N_AUDIT.md`; merged deploy/Shlink/gap docs; slimmed `CONTRIBUTING.md`.
- Root `DEPLOYMENT.md` / `CUTOVER.md` are stubs; cutover body lives in `docs/CUTOVER.md`.
- Local-only (gitignored, not on GitHub): `.codex/`, `docs/archive/`, Admin `PRODUCT.md` / `DESIGN.md` / `.impeccable/`.
- Deployed `6ea298d`: production `44756087913`, Demo `44756060838`, site `44756119755`. [Release v0.35.4](https://github.com/everett7623/Linketry/releases/tag/v0.35.4).

## Restore Links full action strip — v0.35.3

- Owner reported the v0.35.2 overflow “more” menu broke Links row operations; restored the full horizontal icon strip on table/cards.
- Deployed `dd3ac99`: production `44564828831`, Demo `44564593178`, site `44564836642`. Live `/health` and Admin meta `0.35.3`. [Release v0.35.3](https://github.com/everett7623/Linketry/releases/tag/v0.35.3).

## Admin Operator Console UX critique pass — v0.35.2

- Baseline: production Admin `admin.uukk.de` at v0.35.1; Impeccable init/document for `apps/admin`, then critique 26/40.
- Fixes (correctness-preserving UI): Links row overflow menu; collapsed Advanced filters; grouped bulk actions; Create removed from sidebar; Overview/Login brand + shared primitives; PRODUCT/DESIGN artifacts.
- Follow-up commit synced Admin favicon/`wrangler.jsonc`/site `llms.txt` version pins after CI caught stale `0.35.1`.
- Deployed `743aa2d` on 2026-11-19: production `44562490108`, Demo `44562423882`, site `44562498421` succeeded. Live `/health`, Admin meta, and `llms.txt` report 0.35.2. [GitHub Release v0.35.2](https://github.com/everett7623/Linketry/releases/tag/v0.35.2) is Latest.

## R2 backup known-length put + 3-day schedule — v0.35.1

- Baseline: `main` at `6f27cd2` / live v0.35.0. Owner screenshot of Admin Backups showed every scheduled row since 2026-10-30 as `失败` with size `-`.
- Root cause: `createR2Backup` piped `streamBackupJson` through a `TransformStream` into `R2Bucket.put()`. Cloudflare requires a known-length body; unknown-length streams throw, so cron wrote failed D1 rows and never stored objects. Not caused by the OKLCH Admin release.
- Fix: buffer the paged stream to `ArrayBuffer` before `put()`; keep `/export/backup.json` streaming. Tests assert put receives `ArrayBuffer`.
- Schedule: keep daily Cron for retention/reports/anomaly; gate scheduled snapshots with `backup_interval_days` (default **3**) against the latest *completed* backup. Advanced Settings exposes the interval (1–365). Failed rows do not block retries.
- Evidence: `.codex/tasks/r2-backup-known-length-2026-11-12.md`.
- Deployed `88b2439` on 2026-11-12: push skipped production (`[skip production]`); Demo `43120202413`, production dispatch `43120221853`, site `43120253737` all succeeded. Live `go.uukk.de/health`, `demoapi.linketry.com/health`, Admin `admin.uukk.de` meta `0.35.1`, and `linketry.com/llms.txt` report 0.35.1. [GitHub Release v0.35.1](https://github.com/everett7623/Linketry/releases/tag/v0.35.1) is Latest on `88b2439`.

## Tailwind CSS v4 OKLCH palette — v0.35.0 (deployed)

- Baseline: local/`origin/main` at `18dfe6a` (v0.34.1 live on all tracks). Tailwind CSS 4.3.3 was already shipping; colours were still pinned to the v3 palette from the v0.34.0 migration.
- Owner chose to adopt the v4 OKLCH defaults. `apps/admin/src/index.css` drops the 14-family v3 hex block; slate/brand are OKLCH in `@theme static` (brand = indigo); light theme keeps inverted slate + contrast-tuned brand; status text overrides use `var(--color-*)`. `analyticsPalette` world-map ramp uses matching OKLCH steps.
- Kept: v3 sans stack and rem line heights; border/placeholder/cursor preflight compatibility.
- Admin production build OK; CSS emits OKLCH tokens (≈58.6 kB / gzip 10.6 kB). Unit tests for palette and theme pass. Evidence: `.codex/tasks/tailwind-v4-oklch-palette-2026-11-12.md`.
- Deployed `ddf9802` on 2026-11-11: temporary `release/v0.35.0` Validate had Admin job fail twice on GitHub runner apt DNS (`playwright install --with-deps`); Worker + contracts passed; local Worker 187 / Admin unit 74 / Admin build OK. Pushed `main`; site `43060672092` succeeded; first production/Demo runs failed on the same apt DNS; production `43061166953` (and later `43062106835`) and Demo `43060582003` then succeeded. Live `go.uukk.de/health`, `demoapi.linketry.com/health`, Admin favicons `?v=0.35.0`, and `linketry.com/llms.txt` report 0.35.0. [GitHub Release v0.35.0](https://github.com/everett7623/Linketry/releases/tag/v0.35.0) is Latest on `ddf9802`; temporary branch deleted.

## Patch updates and release checklist — v0.34.1 (deployed)

- Baseline: `origin/main` and local `main` at `cc3e75d` (v0.34.0 deployment record); production, Demo and site at v0.34.0. Two production dispatches by the owner's account at 06:17 and 06:18 UTC redeployed `cc3e75d` (`41175993899`, `41176027902`, both successful); its Worker and Admin code is the same as `a3cc818`'s, and `/health` and the Admin stylesheet were unchanged afterwards.
- GitHub Release [v0.34.0](https://github.com/everett7623/Linketry/releases/tag/v0.34.0) published on `a3cc818` and marked Latest; it covers v0.32.1–v0.34.0, which had no Releases (the previous Latest was v0.32.0). By the owner's decision every deployed version now gets its Release: `docs/DEVELOPMENT.md` has the release checklist, and `AGENTS.md` and `CLAUDE.md` point to it.
- In-range updates with raised floors: Worker `hono` 4.13.13 → 4.13.14 and Admin `react-router-dom` 7.18.4 → 7.18.5 (React Router 7.18.5 changes only server rendering and RSC code, which the Admin SPA does not use). Comparing the redirect path's Hono usage (route matching, slug parameter, `linketry_confirm`) between the two Hono versions over 792 requests found one change: with both `linketry%5Fconfirm` and `linketry_confirm` in the query, the first one now decides, as `URLSearchParams` does.
- Wrangler re-checked (KNOWN_ISSUES H7): 4.156.0, the latest release, still fails the proxied check; a proxy without keep-alive reduced the failures to 0–1 in 240 but workerd kept logging `os error 10022`, so Wrangler stays on 4.151.1 with the undici override.
- All three CI jobs mirrored locally, every step green on the first run (Worker 187, Admin unit 74 and browser 45). The Worker dry-run bundle (484.80 KiB / gzip 111.36 KiB) differs from v0.34.0's only in the two Hono fixes and the version string.
- Not upgraded: the remaining `npm outdated` entries are new major versions (React 19, Vite 8, TypeScript 7, `@vitejs/plugin-react` 6, lucide-react 1, `@cloudflare/workers-types` 5), each a migration of its own. Evidence: `.codex/tasks/patch-updates-release-checklist-2026-10-31.md`.
- Deployed `e3b2201` on 2026-10-31, the first release through the new checklist. `Validate Linketry` `41177855838` passed on a temporary `release/v0.34.1` branch (deleted afterwards). Production `41180555668` and site `41180558132` deployed by authenticated dispatch (`expected_release=0.34.1`, exact commit), and Demo `41180549568` from the push; the push-triggered production run `41180549543` skipped on `[skip production]`. Every track reports 0.34.1. The production login page renders v0.34.1 with no console errors, and [GitHub Release v0.34.1](https://github.com/everett7623/Linketry/releases/tag/v0.34.1) is Latest on `e3b2201`.

## Tailwind CSS 4 migration — v0.34.0 (deployed)

- Baseline: `origin/main` `b75183f` (v0.33.1, deployed on all tracks); local `main` at `5901116` (the H5 fix `d963caa`, v0.33.2, plus its validation record; neither pushed). The impact assessment from `.codex/tasks/toolchain-advisories-2026-10-18.md` was reused; the owner chose Tailwind CSS 4's `hover:` semantics (hover styles only on hover-capable devices).
- Admin moves from Tailwind CSS 3.4.19 (PostCSS plus autoprefixer) to 4.3.3 through `@tailwindcss/vite`; `tailwind.config.cjs`, `postcss.config.cjs` and the direct `postcss`/`autoprefixer` dependencies are gone. The official codemod renamed utilities in 44 files. The theme in `src/index.css` was rewritten by hand: slate and brand are full colours in `@theme static` and the light theme overrides them in the base layer. The Tailwind CSS 3 palette, sans stack, rem line heights and preflight defaults are pinned so the UI keeps its look.
- Two effects of v4's `space-y` (margin on the end of each non-last child) fixed: the webhook events gap moves from the inline label to the grid below it, and the Modal overlay gets `m-0`, which also removes the 24 px offset that the Links QR dialog already had under v3.
- Screenshot comparison against v0.33.2: 82 full-page captures (18 routes and the login page × dark/light × 1440/390 px, plus the QR dialog, the mobile drawer and the expanded filters), 60 identical; the 22 others are date inputs now as tall as text inputs, a 1 px `divide-x` content shift, and the centred QR dialog.
- `SUPPORT.md` records the Admin browser baseline Tailwind CSS 4 needs (Chrome and Edge 111, Firefox 128, Safari 16.4), hence a minor version.
- `npm audit` 0 (was 7, all in Tailwind 3's build-time chain), also with vite 6.4.5 (GHSA-8g5g-mxqh-grgj) and an npm override `miniflare > undici 7.30.1` (GHSA-4qv8-2p9j-2685). Wrangler stays on 4.151.1: from 4.152.0 on, requests the Admin Vite dev server proxies to `wrangler dev` are reset on Windows (KNOWN_ISSUES H7). The Worker dry-run bundle is byte-identical to v0.33.2's apart from the version string.
- All three CI jobs mirrored locally. Evidence: `.codex/tasks/tailwind-4-migration-2026-10-31.md`.
- Deployed `a3cc818` on 2026-10-31, together with v0.33.2, after `Validate Linketry` `41167348996` passed on a temporary `release/v0.34.0` branch (deleted afterwards): production `41167592333` and site `41167595220` by authenticated dispatch (`expected_release=0.34.0`, exact commit), Demo `41167582220` from the push; the push-triggered production run `41167582211` skipped on `[skip production]`. Every track reports 0.34.0, and `admin.uukk.de`, `linketry-admin.pages.dev` and `demo.linketry.com` serve the same Tailwind CSS 4.3.3 stylesheet (`index-qBmuQgde.css`) that was built and tested locally.

## Interstitial query parameters — v0.33.2 (deployed with v0.34.0)

- Baseline: `origin/main` `d8f7007` (v0.33.1, deployed on all tracks). The work started on `91a172f` (v0.33.0) in its own worktree and was rebased onto v0.33.1, which changed no redirect or public-page file. The owner approved this redirect-path change (golden rule 1), limited to KNOWN_ISSUES H5.
- The warning page's Continue link, its password form and the password page's form now carry the visitor's query string without `linketry_*` control parameters, so `buildRedirectUrl` forwards UTM and other parameters once the visitor confirms or unlocks. The KV-hit fallback's warning page (D1 unavailable) does the same. A `linketry_confirm=1` already on a shared URL is not carried through the password form, so the warning still shows after unlocking. H5 fixed.
- Links without a warning or password are unchanged: a differential run against v0.33.1 compared 212 requests (11 link states × 8 query shapes × GET/POST, plus the four interstitial cases with nothing to carry) and found identical status, headers, body and storage writes; with a visitor query only the link or form target differs.
- Worker tests 179 → 187 (5 route-level in `routes/redirect`, 3 in `utils/publicPages`), mutation-checked against v0.33.1 and seven broken variants. Evidence: `.codex/tasks/interstitial-query-2026-10-20.md`.
- Independently re-verified on 2026-10-31: all three CI jobs mirrored locally on `d963caa` (deployment 92, Demo API 6, site 10, Worker 187, Admin unit 74 and browser 45, production/Demo/Quick Deploy builds and the Worker dry run at 484.53 KiB / gzip 111.30 KiB). Fast-forwarded into local `main` with the owner's approval; the task record, untracked until then, is now committed.
- Deployed with v0.34.0 (`a3cc818`) on 2026-10-31; see the section above.

## OpenAPI auth middleware scope — v0.33.1 (deployed)

- Baseline: `origin/main` and local `main` at `91a172f` (v0.33.0 deployment record); production, Demo, Admin and site at v0.33.0. The H5 session (interstitial query parameters) works in its own worktree and takes v0.33.2.
- Fixes KNOWN_ISSUES H6, found by the v0.33.0 post-deploy login probe: `routes/openapi.ts` registered `use('*', requireAuth)` and is mounted first at `/api/v1`, so it ran for every `/api/v1/*` request. `POST /api/v1/auth/login` without a bearer header answered 401 `Unauthorized` before reaching the sign-in handler and its rate limit, and API-token requests were verified twice. The middleware now guards only `/openapi.json` and `/docs`; every other router already authenticates itself.
- New `src/routes/api.test.mjs` (Worker 175 → 179) drives the real Worker entry: anonymous requests to every registered `/api` route must get 401/403 except sign-in and sign-out, sign-in is reachable on both prefixes with every attempt counted by the limiter, an API token is looked up once, and the OpenAPI document stays protected. Two tests failed on the v0.33.0 code (401 instead of 400; two token lookups); removing the tags router's auth or the new OpenAPI guard makes the all-routes test list exactly those routes.
- Evidence: `.codex/tasks/openapi-auth-scope-2026-10-20.md`.
- Deployed `54eb8cc` on 2026-10-20 after `Validate Linketry` `39379316617` passed on a temporary `release/v0.33.1` branch (deleted afterwards): production `39379574281` and site `39379578165` by authenticated dispatch (`expected_release=0.33.1`, exact commit), Demo `39379571712` from the push; the push-triggered production run skipped on `[skip production]`. Re-checked 2026-10-21: every track reports 0.33.1, `/api/v1/auth/login` without a bearer header answers 400 "Invalid request body" and 401 "Invalid token" itself, and `/api/v1/openapi.json` and `/api/v1/docs` still answer 401 anonymously.
- During that check three unknown-slug probes timed out (25 s) within about two minutes while D1-free requests on the same host answered normally; the next eight answered 404 in under a second. Cause unconfirmed (local proxy or a D1 stall); the redirect path's missing D1 timeout is recorded under KNOWN_ISSUES H4.

## Security hardening and dependency updates — v0.33.0 (deployed)

- Baseline: this clone's `main` was at `58ea539` (v0.32.0) and fast-forwarded to `origin/main` `dba6eef` (v0.32.3) with no local commits or changes; production, Demo, Admin and site at v0.32.3. This clone still holds the July stash and four v0.29-era local branches that were removed in the other clone; left untouched.
- Rate-limiter failures (for example an exhausted Workers Free KV write quota) no longer surface as errors: `checkAuthRateLimit` logs them and returns `rateLimiterFailureResult`. Admin login fails open (it answered 400 "Invalid request body" until the quota reset); password-protected links fail closed with 503 (they threw a 500 on a KV miss and, on a KV hit, fell back to the cached redirect).
- Redirect path, with explicit approval: on a KV hit only a failed D1 lookup falls back to the cache, and the fallback forwards query parameters through `buildRedirectUrl` (KNOWN_ISSUES H4 partly resolved). New H5: the warning and password interstitials drop the visitor's original query string.
- Optional `LINKETRY_IP_HASH_SECRET` Worker secret keys the visit, conversion and audit IP hashes with HMAC-SHA256 (`utils/ipHash.ts`); unset keeps SHA-256. Not set on production yet.
- Shlink API pull: 10 s per-page Worker timeout, 60 s Admin allowance. Four SQL `""` literals (one on the redirect lookup) became `''`; workerd accepts both, checked in an isolated local D1.
- Admin accessibility (surfaced by axe-core 4.14, WCAG 2.5.3): the expanded sidebar version button is named by its visible version and status with the action as its description, and the interface-mode switch's visible text now matches its label.
- Root `.npmrc` pins the official registry. In-range updates with raised floors: vite 6.4.4 (Admin and site), react-router-dom 7.18.4, dayjs 1.11.23, postcss 8.5.31, autoprefixer 10.6.1, @playwright/test 1.64.1 (Chromium 156), @axe-core/playwright 4.14.0. All 323 resolved URLs are `registry.npmjs.org`; `npm audit` stays at the seven Tailwind 3 advisories, `--omit=dev` at 0.
- Worker tests 151 → 175 (`utils/ipHash`, `auth/rateLimit`, `routes/auth`, `routes/redirect`), mutation-checked against the previous code; the links-layout first-render assertion uses the 15 s allowance of the other first-paint checks. Evidence: `.codex/tasks/security-hardening-deps-2026-10-20.md`.
- Deployed `3195a47` after `Validate Linketry` `39375966815` passed on a temporary `release/v0.33.0` branch (deleted afterwards): production `39376326219` and site `39376331365` by authenticated dispatch (`expected_release=0.33.0`, exact commit), Demo `39376287317` from the push; the push-triggered production run skipped on `[skip production]`. Health, Admin favicons, site `llms.txt`/JSON-LD, production 401/404 and preflight 204, Demo read 200 and write 403 verified at 0.33.0.
- The post-deploy login probe found a pre-existing routing issue (KNOWN_ISSUES H6): the OpenAPI router's wildcard auth middleware covers all of `/api/v1/*`, so `POST /api/v1/auth/login` without a bearer header never reaches the login handler or its rate limit.

## Links layout and repository cleanup — v0.32.3 (deployed)

- Baseline: local `main` fast-forwarded to the v0.32.2 commit `d5f2f1a` (on v0.32.1 `00caf43`); `origin/main` is still `58ea539` (v0.32.0). Production, Demo, Admin and site remain on v0.32.0.
- Links table at 1440 px (visual audit P2): the Actions column is pinned to the right edge with a divider and the row hover tint, short-link badges wrap, the destination cap drops from 20rem to 16rem and created dates no longer wrap. On a 20-link audit-like dataset the overflow drops from 144 px to 0; narrower screens scroll the other columns underneath the pinned actions.
- Links on phones (audit P2): card view by default below `md` when no view is stored (a stored choice wins); Advanced Filters collapse behind a disclosure toggle with an active-filter count. The first result moves from 876 px to 479 px on a 390×844 screen.
- Removed 15 tracked PR #18 leftovers from the repository root, including the root `PULL_REQUEST_TEMPLATE.md` (pre-filled every new PR), `deploy.sh` (remote migrations and deploys outside the protected workflows) and `ROLLBACK_GUIDE.md` (remote `DROP INDEX`). `docs/PRODUCT_GAP_AUDIT.md` now reports v0.32.0 live.
- Outside the tree: four stale local branches, the 2026-07-23 stash, five Syncthing conflict copies under `.git` and three over-long Codex refs removed locally; five merged remote branches deleted, so `origin` has only `main`.
- New `apps/admin/tests/links-layout.spec.ts` (3 of its 4 tests failed against the previous code) and a linkView unit test. Local verification mirrored all three CI jobs: deployment 92, Demo API 6, site 10, Worker 151, Admin unit 74 and browser 45, production/Demo/Quick Deploy builds and the Worker dry run. Evidence: `.codex/tasks/links-layout-repo-cleanup-2026-10-19.md`.
- No Worker, redirect, API, migration or stored-data change.
- Deployed `9de314c` with v0.32.1 and v0.32.2: production `39181219300` and site `39181221970` by authenticated dispatch (`expected_release=0.32.3`, exact commit), Demo `39181207795` from the push. Health, Admin favicon and live Links CSS, site `llms.txt`/JSON-LD, production 401/404 and preflight 204, Demo read 200 and write 403 verified at 0.32.3.

## Dev/build toolchain advisories — v0.32.2 (deployed with v0.32.3)

- Baseline: fetched `origin/main` is `58ea539` (v0.32.0); this patch is built with the user's approval on the local, unpushed v0.32.1 commit `00caf43`. Production, Demo, Admin and site re-checked at v0.32.0 on 2026-10-18.
- `npm audit` (all dependencies, official registry): 13 → 7. Wrangler 4.115.0 → 4.151.1 (declared floor and `SUPPORT.md` minimum 4.151.1) brings Miniflare 5.20261012.1-beta with sharp 0.35.5 and undici 7.29.1; PostCSS 8.5.24 → 8.5.30 (floor `^8.5.30`) brings nanoid 3.3.20 and source-map-js 1.2.2. `--omit=dev` stays at 0.
- The remaining seven (braces, chokidar, fast-glob, micromatch, postcss-nested, postcss-selector-parser, tailwindcss) are Tailwind CSS 3.4.19's build-time chain. braces has no fixed release and Tailwind 3 has no newer release, so they clear only with the Tailwind CSS 4 migration (separate task; impact assessment and plan in the task record).
- Output parity on the 0.32.1 sources: the Worker dry-run bundle is byte-identical under both Wrangler versions and all 86 Quick Deploy Admin files keep their hashes. Every Wrangler command and flag the workflows use is still supported, and all 216 installed packages pass registry signature verification.
- No redirect, cache, migration, API or Admin behaviour change.
- Local verification mirrored all three CI jobs after a clean `npm ci`: deployment 92, Demo API 6, site 10, Worker 151, Admin unit 73 and browser 41 (first full run, no timeouts), production/Demo/Quick Deploy Admin builds with their smokes, and a Worker `wrangler deploy --dry-run` on 4.151.1. Evidence: `.codex/tasks/toolchain-advisories-2026-10-18.md`.
- Not deployed: production, Demo and site stay on v0.32.0 until an approved release.

## Dependency and docs hygiene — v0.32.1 (deployed with v0.32.3)

- Baseline: local HEAD and `origin/main` both `58ea539` (v0.32.0 deployed); production, Demo, Admin and site re-checked at v0.32.0 on 2026-10-18.
- Worker `hono` 4.12.32 → 4.13.13 (declared floor `^4.13.13`). This closes the advisories reported for hono ≤4.13.6, including the CORS middleware ReDoS (GHSA-8j4g-w8fx-2239), which reached the unauthenticated `/health` preflight because `healthCors` sets no `allowHeaders` (`/api/*` lists them and was not on the affected path). `npm audit --omit=dev` against the official registry reports 0 vulnerabilities.
- `package-lock.json`: the `jsqr` entry added in v0.32.0 resolved from `registry.npmmirror.com`; it now points to `registry.npmjs.org` (same tarball, integrity unchanged). No mirror URLs remain.
- Root `wrangler.jsonc` (Quick Deploy) carried `LINKETRY_VERSION = 0.31.0` since v0.31.0, which `/health` reports ahead of the bundled version. It now follows the release, and `scripts/cloudflare-one-click.test.mjs` fails when it drifts (checked against the stale value first).
- Docs: production version stamps in CLAUDE, AGENTS, DEVELOPMENT, ARCHITECTURE and CONTRIBUTING corrected from v0.31.9 to v0.32.0; ARCHITECTURE golden rules aligned with the seven in AGENTS; KNOWN_ISSUES H2 parity refreshed; the Overall Status table below brought up to v0.32.0.
- No redirect, cache, migration, API or Admin behaviour change.
- Local verification mirrored all three CI jobs: deployment 92, Demo API 6, site 10, Worker 151, Admin unit 73 and browser 41 (second full run; the first hit two 30 s load timeouts that passed on rerun), production/Demo/Quick Deploy Admin builds with their smokes, and a Worker `wrangler deploy --dry-run`. Evidence: `.codex/tasks/dependency-docs-hygiene-2026-10-18.md`.
- Not deployed: production, Demo and site stay on v0.32.0 until an approved release.

## Branded QR Phase 1 — v0.32.0 (deployed)

- Deployed `41cd58f` to production, Demo and site. Live: health and favicon `?v=` at 0.32.0 on all tracks, `llms.txt` 0.32.0, production `/api/v1/links`, `/system/upgrade` and `/qr-style` return 401 without a token, unknown slug 404, Demo `GET /qr-style` returns the standard style, Demo `PUT /qr-style` and `POST /links` return 403.

- Baseline: local HEAD and `origin/main` both `8cde886` (v0.31.13 deployed); production, Demo and site verified at v0.31.13.
- Admin QR dialog gains a style panel (colours, centre logo, caption, size, PNG/SVG) with blocking guardrails for inverted or low-contrast colours and a decode check (`jsqr`, separate lazy chunk loaded only for styled codes).
- New `GET/PUT /api/v1/qr-style` stores the instance default in the `qr_style_default` setting; shared validator in `packages/shared/src/qrStyle.ts`. No migration, no redirect-path change. PDF and scan attribution stay deferred (Phase 2 / 3).

## QR quiet zone — v0.31.13 (deployed)

- Baseline: local HEAD and `origin/main` both `9a12731` (branded QR design); clean tree.
- Deployed `8cde886` to production, Demo and site; health, favicon `?v=`, `llms.txt`, 401/404/403 checks all at 0.31.13.
- First decision from the branded QR design: Admin QR codes use the spec's four-module quiet zone instead of two. Render options moved to `apps/admin/src/utils/qrCode.ts` with unit coverage, as the base for branded QR Phase 1 (v0.32.0).

## Visual audit fixes — v0.31.12 (deployed)

- Baseline: local HEAD and `origin/main` both `b10c9c2` (audit report); clean tree.
- From the batch 3 audit (`.codex/tasks/admin-visual-audit-2026-10-17.md`): per-link Daily Clicks bars now render (previously 0 px since July); four unlabelled dropdowns named; audit log scroll region keyboard-focusable; light-theme success text darkened to pass contrast; dev proxy limited to `/api/`.
- New `tests/page-accessibility.spec.ts` (link analytics bars + axe in light theme, audit logs on mobile, light-theme overview contrast) fails against the v0.31.11 source and passes after the fixes; the import test now asserts the labelled conflict-handling select defaults to `skip`.
- Links table width and mobile Links layout remain open (separate UI change).
- Source `a5e0d2d`. Production `39044243842`, Demo `39044226848` and site `39044246580` succeeded; health, Admin versions, site/llms, auth/isolation responses and the live light-theme CSS verified at v0.31.12.

## Links page component split — v0.31.11 (deployed)

- Baseline: local HEAD and `origin/main` both `5541a4d` (v0.31.10 status record); clean tree.
- `apps/admin/src/pages/Links.tsx` drops from 1282 to 507 lines. The table, basic and advanced filter bars, bulk action bar, confirmation dialogs, and the bulk tag, URL replace, domain migration and QR dialogs move to `apps/admin/src/components/links/`. Data loading, URL filters, selection, row/bulk actions and QR generation stay on the page.
- New browser test covers the dialogs the split moved: tag dialog resets on every open, URL replace text survives reopening, bulk disable asks for confirmation, QR dialog renders. Mutation-checked against a URL replace dialog that unmounts on close.
- Source `a226c50`. Production `39021671862`, Demo `39021667389` and site `39021674098` succeeded; health, Admin versions, site/llms, auth/isolation responses and the live Links chunk verified at v0.31.11.
- Evidence: `.codex/tasks/admin-locale-split-2026-10-17.md`.

## Stalled locale catalog first paint — v0.31.10 (deployed)

- Baseline: local HEAD and `origin/main` both `969c548` (v0.31.9); no other uncommitted work.
- Review of v0.31.8 found that a stalled (never-answered) Chinese catalog request left `#root` empty indefinitely. First paint now waits at most 3 seconds, then renders in English; `LocaleProvider` switches when the shared in-flight request resolves.
- Source `cf5ef55`. Production `39018888232`, Demo `39018879375` and site `39018890140` succeeded; health, Admin versions, site/llms, auth/isolation responses and the live Chinese catalog chunk verified at v0.31.10.
- Evidence: `.codex/tasks/admin-locale-split-2026-10-17.md`.

## Demo build-test fix — v0.31.9 (deployed)

- v0.31.8's new first-paint locale smoke test expected the production `Sign In` action; public Demo builds submit with `Enter Demo`, so Demo run `39011483517` failed before any Cloudflare write. The test now accepts either action and passes against both build modes locally.
- Fetched and verified remote v0.31.8 baseline `53c8067`; v0.31.9 source `2e9f59f` is its direct child, preserving the locale split and QR reload hint.
- Production `39012101980`, Demo `39012101897` and site `39012103848` succeeded; health, Admin versions and canonical assets, site/llms and auth/isolation responses verified at v0.31.9.

## Admin locale-split entry bundle — v0.31.8 (production and site deployed)

- Simplified Chinese catalogs move to an on-demand chunk; the Admin entry bundle drops from 50.9 kB to 36.5 kB gzip (155.6 kB to 114.6 kB raw). Stored non-default locales load before the first render.
- QR generation reports a reload hint when its on-demand module cannot be fetched (for example a stale tab after a deployment).
- Source `53c8067`. Production run `39011511790` and site run `39011514606` succeeded; production health, `admin.uukk.de`, `linketry-admin.pages.dev` and `llms.txt` report v0.31.8. Demo run `39011483517` failed in its Admin build test (fixed in v0.31.9).
- Evidence: `.codex/tasks/admin-locale-split-2026-10-17.md`.

## Admin UI and performance audit — v0.31.7 (deployed)

- Reviewed local source and fetched origin/main at e1beb72; fast-forwarded the README-only upstream change.
- Fixed pending-confirmation dismissal, mobile/light-theme notification presentation, QR eager bundling, and notification context churn.
- Source commit: 784691f9251a1cc2ae9173b713deb148b79edea5. Production, Demo and site deployed successfully; health, Admin versions/canonical assets, site/llms versions and auth/isolation responses verified.
- Production run 38927722943; Demo run 38927721791; site run 38927729041.
- Evidence: `.codex/tasks/audit-ui-performance-2026-10-16.md`.

## Overall Status

| Layer                      | Status                | Notes                                                                                                                                                                                               |
| -------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Worker backend             | ✅ 0.36.0 live | Production/Demo deployed on `2f70dc2` (`hono@4.13.24`, `npm audit --omit=dev` 0) |
| Admin frontend             | ✅ 0.36.0 live | Brand icons, Overview KPI polish, LinkAnalytics UTM collapse, Sidebar padding |
| Documentation              | ✅ 0.36.0 synchronized | `docs/README.md` map; internal MD gitignored |
| Deployment                 | ✅ 0.36.0 live | Production `48243852099`, Demo `48243156858`, site `48244409918` |
| End-to-end test            | ✅ 0.36.0 live | All 4 tracks verified at `0.36.0`; production 401/404/preflight 204, Demo read 200/write 403 |
| Known issues               | 🟡 Tracked            | Hardening items closed in 0.31.0/0.31.1/0.31.4/0.31.5; Pre-1.0 external evidence gates remain in `docs/KNOWN_ISSUES.md` / `docs/AT_AUDIT_CHECKLIST.md`; H4 narrowed and H5 recorded in 0.33.0; H6 fixed in 0.33.1; H5 fixed in 0.33.2; H3 resolved and H7 recorded in 0.34.0 |
| Current version            | ✅ 0.36.0 | Source, production, Demo and site version parity; GitHub Release v0.36.0 is Latest |
| Repository update target   | ✅ 0.36.0 | Production `48243852099` / Demo `48243156858` / site `48244409918` on `2f70dc2` |
| Next planned work          | 🟡 Pre-1.0 validation | Fresh-account rehearsal evidence, remote-D1 scale evidence, screen-reader AT pass, Demo optional R2; post-v0.33.0 items (Wrangler upgrade blocked by H7, audit P3, Releases, release checklist, D1 timeout and fallback visit queueing H4, Worker module size, production `LINKETRY_IP_HASH_SECRET`) in `TASKS.md` Next |
| Shlink migration readiness | ✅ Complete           | Shlink imports preserve original short domains from `shortUrl`; stored links can then be migrated from a legacy domain such as `s.y8o.de` to a new domain                                           |
| Mainstream-tool gap audit  | ✅ Complete           | Compatibility priorities live in [PRODUCT_GAP_AUDIT.md](docs/PRODUCT_GAP_AUDIT.md) (URL semantics, mobile deep links, QR branding; redirect hot path unchanged)                         |
| Performance optimization   | ✅ 0.30.0 complete    | D1 indexes, expiry-aware KV caching, Admin code splitting, monitoring system; bulk/import paths use bounded `env.DB.batch()`. Unused generic `db/batch.ts` helper removed in 0.31.4                  |
| Repo audit fixes           | ✅ 0.31.4 code landed | Streaming exports, CSV-injection guard, bounded metadata fetch, shared UA parsing, reserved-path source of truth, atomic default-domain switch                                                       |
| Deep optimization          | ✅ 0.31.0 code landed | Phases 0–5 implemented in-repo; operator Pre-1.0 gates still open                                                                                                                                   |

---

## Linketry 0.31.6 Audit Fixes (deployed)

- Consumer-driven CSV/JSON/backup streams bound link/visit page accumulation and stop subsequent queries after cancellation.
- Unique R2 object keys prevent same-second backup overwrites; renamed restores rebuild short URLs.
- Domain mutations and the default-domain setting share a transactional D1 batch, including rollback and missing-target protection.
- Release metadata and current deployment examples are synchronized to v0.31.6. Production/Demo/site now report v0.31.6.
- Deployment: production `38419840592`, isolated Demo `38419794782`, project site `38419847844`, all successful at source commit `98cfef7`.
- Verification: recorded in `.codex/tasks/audit-optimization-2026-10-13.md`.

---

## Linketry 0.31.5 Residual Hardening (Password DoS, Streaming R2, Shared Cache Map)

| Area                        | Status      | Notes                                                                                                                                                             |
| --------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PBKDF2 iteration cap        | ✅ Complete | `verifyLinkPassword` refuses iterations above 200k and oversized hex; import/restore reject unsupported hashes                                                     |
| Webhook save egress         | ✅ Complete | `normalizeWebhookUrl` uses `assertSafeEgressUrl` so private/credentialed URLs fail at Settings save                                                                |
| CSV leftover writers        | ✅ Complete | Restore reports and bulk-UTM CSVs use `utils/csv` `csvCell` / `csvRow`                                                                                             |
| Shared KV mapper            | ✅ Complete | `cache/toCacheEntry` is the single Link → KVCacheEntry conversion                                                                                                  |
| Streaming R2 backups        | ✅ Complete | `createR2Backup` puts `streamBackupJson` instead of `getAllLinks` + `JSON.stringify`                                                                               |
| Visit error logs            | ✅ Complete | `recordVisitMessage` logs `console.error` and still swallows so analytics cannot affect redirects                                                                  |
| Admin download 401          | ✅ Complete | `downloadFile` calls the unauthorized handler and parses Worker error JSON; default timeout is the long export window                                              |
| Settings nav ARIA           | ✅ Complete | Section picker is in-page navigation with `aria-current`, not a tablist whose panels all stay visible                                                              |
| Egress integer/hex IPv4     | ✅ Complete | Guard + regression tests cover `2130706433` / `0x7f000001` / `127.1`                                                                                               |
| OpenAPI version default     | ✅ Complete | `createOpenApiDocument` requires the runtime version at the call site instead of a hardcoded default                                                              |
| Redirect / data impact      | ✅ None      | Redirect evaluation, query forwarding, analytics scheduling, D1/KV ownership, migrations, secrets, and stored data contracts are unchanged                         |
| Production state            | ✅ Live     | Production `35355841144`, Demo `35355826954`, project site `35355847328`; `go.uukk.de`, `admin.uukk.de`, `demoapi.linketry.com`, and `linketry.com` report v0.31.5 |
| Approval path               | ✅ Recorded | Authenticated `workflow_dispatch` supplied `expected_release=0.31.5` / `expected_commit=53c4b8c…`; GitHub Release `v0.31.5` |

---

## Linketry 0.31.4 Repository Audit Fixes (Exports, CSV Safety, SSRF Bounds, Consistency)

| Area                        | Status      | Notes                                                                                                                                                             |
| --------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Streaming exports           | ✅ Complete | `/export/{visits.csv,links.csv,links.json,backup.json}` stream page-by-page from D1 via keyset pagination; `getAllVisits` removed. Large instances no longer risk Worker OOM |
| CSV formula-injection guard | ✅ Complete | New `utils/csv.ts`; every export cell (visits/links/analytics CSV, bulk-URL and domain-migration rollback CSV, import report) neutralizes `= + - @` / tab / CR leads |
| Bounded metadata fetch      | ✅ Complete | New `utils/htmlInspect.ts` caps `/metadata/*` response bodies at 1 MiB regardless of `Content-Length`; three endpoints share one egress-guarded helper             |
| Shared UA parsing           | ✅ Complete | New `utils/userAgent.ts`; analytics and smart redirect rules classify device/browser identically. Opera is no longer misreported as Chrome; iOS/Android OS labels fixed |
| Reserved-path source        | ✅ Complete | Worker router imports `RESERVED_PATHS` from `@linketry/shared` instead of a second hardcoded list                                                                  |
| Atomic default domain       | ✅ Complete | `setDefaultDomain` clears + sets in one `env.DB.batch()` so a failure cannot leave zero default domains                                                            |
| Dead code removal           | ✅ Complete | Unused `apps/worker/src/db/batch.ts` (406 lines) removed; import/bulk paths already use `createLinksBatch` / bounded `env.DB.batch()`                               |
| Doc accuracy                | ✅ Complete | KV described as a D1-failover cache (re-validated on every hit); "Smart TTL 1h–7d" corrected to the real fixed 24h / `expires_at` compression                        |
| Redirect / data impact      | ✅ None      | Redirect evaluation, analytics scheduling, D1/KV ownership, migrations, secrets, and stored data contracts are unchanged                                            |
| Regression                  | ✅ Complete | 133 Worker tests (was 112) pass; Worker + Admin type-check pass                                                                                                    |
| Production state            | ✅ Live     | Production `33153940731`, Demo `33153100735`, project site `33153713263`; `go.uukk.de`, `admin.uukk.de`, `demoapi.linketry.com`, and `linketry.com` report v0.31.4 |
| Approval path               | ✅ Recorded | The authenticated `workflow_dispatch` supplied `expected_release` / `expected_commit`, which `deployment-release-approval.mjs` writes into `GITHUB_ENV` and the safety gate then enforces — repository approval variables are only consulted on the `push` path |

---

## Linketry 0.31.3 Assistive-Technology Keyboard Evidence

| Area                     | Status      | Notes                                                                                                                        |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Keyboard / axe           | ✅ Complete | Playwright `at-audit.spec.ts` covers skip-to-content, login alert, first-run wizard, and version-center Tab/Escape restore   |
| Existing coverage        | ✅ Complete | 1440×900 / 390×844, en/zh-CN, mobile drawer, reduced motion, light-theme contrast, and Axe serious/critical remain in suite |
| Screen reader            | 🟡 Pending  | NVDA / VoiceOver / TalkBack still needs a human pass against Admin and the official Demo                                     |
| Production state         | ✅ Live     | Production `32271473486`, Demo `32271473392`, site `32271481053`; health and `linketry.com` report v0.31.3                   |

---

## Linketry 0.31.2 Docs, Token Guidance, And Site Encoding

| Area                     | Status      | Notes                                                                                                                        |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Reviewed-token contract  | ✅ Complete | GitHub Actions requires `LINKETRY_ADMIN_TOKEN` before first deploy and never prints it                                       |
| Site Unicode             | ✅ Complete | Homepage titles, arrows, and decorative glyphs restored                                                                      |
| Public beginner docs     | ✅ Complete | README, Quick Start, SELF_HOSTING, deploy assistant prompt, and Admin login help agree                                       |
| Docker claim             | ✅ Complete | README no longer advertises a non-existent Docker image                                                                      |
| Production state         | ✅ Live     | Production `32267662997`, Demo `32267662969`, site `32267694633`; health and `linketry.com` report v0.31.2                   |

---

## Linketry 0.31.1 Hardening Patch (SSRF, Unique Clicks, Admin Resilience)

| Area                     | Status      | Notes                                                                                                                        |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| SSRF title/Shlink        | ✅ Complete | `pageTitle` and Shlink API fetch use egress guards; title reads are byte-bounded                                             |
| Unique daily clicks      | ✅ Complete | `daily_stats.unique_clicks` increments only for a new IP hash on that UTC day                                                |
| Password hash leakage    | ✅ Complete | Overview, lists, and `links.json` export strip `password_hash`                                                               |
| Admin session            | ✅ Complete | 401 auto-logout, `localStorage` memory fallback, login loading `finally`                                                     |
| Redirect-rule picker     | ✅ Complete | Link selector pages through the API 100-item cap (up to 2,000 links)                                                         |
| Deploy safety            | ✅ Complete | No token auto-print; job timeouts; production concurrency does not cancel in-flight deploys                                  |
| Production state         | ✅ Live     | Production and Demo health report v0.31.1                                                                                    |

---

## Linketry 0.31.0 Deep Optimization (Security, Isolation, Deploy UX, Admin IA, Site Docs)

| Area                     | Status      | Notes                                                                                                                        |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Agent/docs truth         | ✅ Complete | AGENTS capability matrix; CLAUDE/ARCHITECTURE/KNOWN_ISSUES/AT checklist                                                      |
| API admin scopes         | ✅ Complete | Backups, import confirm, bulk destroy/replace confirm, metadata, health                                                      |
| SSRF egress              | ✅ Complete | `utils/egress.ts` + webhook/metadata/health usage                                                                            |
| Auth hardening           | ✅ Complete | Rate limits, constant-time compare, PBKDF2 passwords                                                                         |
| Demo misconfig gate      | ✅ Complete | `LINKETRY_DEMO_ALLOW=1` required; preflight/one-click refuse Demo mode                                                       |
| CORS / site version      | ✅ Complete | `LINKETRY_CORS_ORIGINS`; site `softwareVersion` injected from package.json                                                   |
| Admin IA / a11y          | ✅ Complete | Settings sections, nav groups, skip-to-content                                                                               |
| Production state         | ✅ Live     | Production `31125426247` + Demo `31124712930`; health endpoints report v0.31.0                                              |
| Private vuln reporting   | ✅ Enabled  | GitHub API `enabled: true` recorded 2026-08-10                                                                              |

---

## Linketry 0.30.7 Upgrade Target And State Isolation

| Area                     | Status      | Notes                                                                                                                        |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Target binding           | ✅ Complete | Worker resolves branch commit and package version, then dispatches both as protected workflow expectations                  |
| Workflow gate            | ✅ Complete | Expected release and commit must match the workflow package and `GITHUB_SHA` before Cloudflare writes                       |
| Admin operation state    | ✅ Complete | A synchronous lock and operation generation prevent duplicate dispatch and stale async callbacks                           |
| Mobile modal ownership   | ✅ Complete | Opening the version center closes mobile navigation first; Tab/Escape and focus restoration have browser coverage           |
| API contract             | ✅ Complete | OpenAPI requires `expectedVersion` and documents the fail-closed `409` response                                             |
| Redirect/runtime impact  | ✅ None     | Redirect evaluation, analytics, D1/KV ownership, migrations, secrets, and stored data contracts are unchanged              |
| Regression verification  | ✅ Complete | 92 deployment, 112 Worker, 6 Demo API, 64 Admin unit, 26 Admin browser, 1 production browser, and 10 site tests pass        |
| Production state         | 🟡 Pending  | v0.30.6 remains live until the reviewed v0.30.7 protected deployment                                                        |

---

## Linketry 0.30.6 Unified Version Center

| Area                    | Status      | Notes                                                                                                                           |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Version workflow        | ✅ Unified  | Sidebar, update notice, Settings, confirmation, deployment progress, and refresh feedback consume one shared Admin state machine |
| Progress visibility     | ✅ Complete | Protected deployment exposes prepare, queue, Worker/Admin deploy, and dual-readiness verification stages                        |
| Failure recovery        | ✅ Complete | Errors remain visible from the sidebar and version center with retry, dismissal, changelog, and workflow-run access             |
| Responsive behavior     | ✅ Covered  | The centered version dialog stays within desktop and mobile viewports and preserves keyboard focus trapping                     |
| Upgrade safety          | ✅ Preserved | Repository/branch matching, backup, migration, release approval, runtime version, and Admin asset readiness remain mandatory    |
| Rollback scope          | ✅ Unchanged | No release rollback action is exposed without a reviewed commit, migration, backup, and deployment rollback contract            |
| Dependency audit       | ⚠️ Upstream  | npm reports GHSA-qwww-vcr4-c8h2 in React Router 7; the advisory affects only unstable RSC APIs, which this Vite SPA does not use |
| Production state       | ✅ Live     | Protected workflow `30801291225` deployed and verified v0.30.6; repository approval variables now match the deployed release     |

---

## Linketry 0.30.5 Production Readiness Recovery

| Area                     | Status       | Notes                                                                                                                        |
| ------------------------ | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| v0.30.4 publication      | ✅ Live       | Worker, Admin, Pages origin, and canonical initial assets serve v0.30.4 despite run `30784249554` ending at readiness         |
| Readiness diagnosis      | ✅ Confirmed  | `pages.dev` passed immediately, while a different custom-domain edge cached SPA fallback HTML for the new hashed asset        |
| Isolated origin probes   | ✅ Fixed      | Each custom-domain retry uses a unique query cache key and waits for correct resource MIME before touching canonical assets   |
| Canonical verification   | ✅ Preserved  | A query probe cannot pass the gate; the final check still requests exact no-query JS/CSS paths                                |
| Upgrade target           | ✅ Preserved  | Production remains bound to `everett7623/Linketry` `main` and the protected `deploy.yml` workflow                           |
| Safety boundaries        | ✅ Unchanged  | Existing canonical asset, backup, migration digest, target, release, and Cloudflare resource gates remain mandatory          |
| Production state         | ✅ Superseded | The reviewed v0.30.5 recovery is included in the live v0.30.6 production release                                           |

---

## Linketry 0.30.0 Performance Enhancements

| Area                    | Status       | Notes                                                                                                                  |
| ----------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| D1 performance indexes  | ✅ Complete | 10 strategic indexes added for redirect, analytics, and management queries; 50-80% query speed improvement expected |
| Smart KV caching        | ✅ Complete | Dynamic TTL based on link popularity (1h-7d); cache warmup for hot links; 30-50% hit rate improvement expected |
| Admin optimizations     | ✅ Complete | Route preloading, code splitting, build optimizations; 40-50% load time reduction expected |
| Performance monitoring  | ✅ Complete | Metrics collection, performance timers, automatic alerts for redirect/API/DB operations |
| Batch operations        | ✅ Complete | Batch insert/update/delete tools; 10-20x performance improvement for bulk operations |
| Documentation           | ✅ Complete | Troubleshooting, contributing, performance guides added; all documents unified |
| Release state           | ✅ Live      | Performance migrations and runtime optimizations are included in the verified v0.30.6 production deployment |

---

## Linketry 0.29.20 Upgrade Completion Feedback Deduplication

| Area                    | Status       | Notes                                                                                                                  |
| ----------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Completion surface      | ✅ Simplified | The target build clears page-level completion feedback and keeps release status in the existing sidebar version center |
| Stale-build guidance    | ✅ Preserved  | Automatic follow-up refresh and manual refresh notices remain available until the target version loads                 |
| Session cleanup         | ✅ Covered    | Persisted and inferred completed feedback is removed without rendering a duplicate notice                              |
| Redirect/runtime impact | ✅ None       | Redirects, Worker runtime, analytics, D1/KV, migrations, secrets, and Cloudflare resources are unchanged               |
| Release state           | 🟡 Local      | The patch is prepared locally on top of v0.29.19; production and the official Demo remain on v0.29.18                  |

---

## Linketry 0.29.19 Release Hardening

| Area                    | Status      | Notes                                                                                                                                            |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Runtime baseline        | ✅ Pinned   | `.node-version` selects Node.js 24 for local and Cloudflare builds                                                                                |
| Dependency maintenance  | ✅ Updated  | Wrangler 4.115.0, PostCSS 8.5.24, and React Router 7.18.2 replace the audited baseline; unused ESLint is removed                                  |
| Lockfile provenance     | ✅ Hardened | Package artifacts resolve from the official npm registry with integrity metadata and no `npmmirror.com` URLs                                    |
| Admin browser stability | ✅ Focused  | The default eight-worker 25-test browser suite passes with bounded lazy-route cold-start waits and result-scoped assertions                     |
| Security exception      | ✅ Reviewed | The remaining npm advisory affects only unstable React Router RSC APIs, which the declarative Linketry BrowserRouter application does not use    |
| Cloudflare impact       | ✅ None     | No Worker, Pages, D1, KV, DNS, migration, secret, production, or Demo resource was changed                                                       |
| Release gate            | 🟡 External | Local regression is complete; rehearse Quick Deploy in a fresh Cloudflare account before public 1.0 (private vulnerability reporting enabled 2026-08-10) |

---

## Linketry 0.29.18 Admin Readiness Propagation Window

| Area                    | Status      | Notes                                                                                                                     |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------- |
| Production publication  | ✅ v0.29.18  | Run `30375704922` passed the gate, migrations, Worker/Admin deployment, and readiness verification                       |
| Live production parity  | ✅ Verified  | `go.uukk.de/health`, `admin.uukk.de`, and `linketry-admin.pages.dev` all advertise v0.29.18                               |
| Official Demo parity    | ✅ Verified  | Run `30375624947`, `demoapi.linketry.com`, and `demo.linketry.com` all report v0.29.18                                   |
| Readiness diagnosis     | ✅ Complete  | New Admin HTML arrived before its hashed JS asset; the asset became executable after the previous five-minute budget     |
| Readiness budget        | ✅ Extended  | Default polling now permits sixty ten-second attempts, covering ten minutes without weakening asset MIME/version checks  |
| Final verification      | ✅ Complete  | Full local regression and both maintained Cloudflare workflows pass                                                       |

---

## Linketry 0.29.17 Production Config Selection Completion

| Area                    | Status      | Notes                                                                                                                       |
| ----------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| Safety gate             | ✅ Verified  | Production run `30371241109` passed the repaired migration inventory gate                                                  |
| Migration application   | ✅ Fixed     | The write step now explicitly selects `apps/worker/wrangler.toml` instead of resolving the root Quick Deploy template      |
| Worker publication      | ✅ Fixed     | Deployment uses the same explicit production config and secrets file                                                      |
| Official Demo           | ✅ v0.29.16  | Workflow `30371208433` passed migrations, seeding, Worker/Admin deployment, API gateway, and live parity                   |
| Runtime/data impact     | ✅ None      | No migration source, redirect logic, analytics path, D1/KV resource, stored data, or Demo boundary changed                |
| Production verification | ✅ Live      | Worker/Admin reached v0.29.17; the final readiness step timed out before delayed Pages assets propagated                  |

---

## Linketry 0.29.16 Production Upgrade Version Synchronization

| Area                     | Status      | Notes                                                                                                                        |
| ------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Live reproduction        | ✅ Confirmed | `go.uukk.de/health` and `admin.uukk.de` both report v0.29.13 while GitHub `main` reports v0.29.15                            |
| Failure diagnosis        | ✅ Complete  | Production runs reached the safety gate, then queried the root Quick Deploy sentinel D1 ID instead of the configured D1     |
| Production gate          | ✅ Fixed     | Remote migration inventory now explicitly uses `apps/worker/wrangler.toml`                                                  |
| Official Demo gate       | ✅ Fixed     | The corresponding check explicitly uses `apps/worker/wrangler.demo.toml`                                                     |
| Runtime/data impact      | ✅ None      | Redirects, analytics scheduling, migrations, D1/KV ownership, secrets, and stored data are unchanged                        |
| Release verification     | 🟡 Follow-up required | Official Demo deployed successfully; production passed the safety gate but migration application still resolved the root template |

---

## Linketry 0.29.15 Cloudflare Auto-Provisioning Correction

| Area                  | Status       | Notes                                                                                                                               |
| --------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Quick Deploy resources | ✅ Corrected | D1/KV use valid non-account template defaults that Cloudflare replaces with resources owned by each installer                     |
| Pre-merge validation   | ✅ Read-only | Three parallel PR CI jobs cover contracts/site, Worker, and Admin/build matrices without deployment credentials or remote writes  |
| Production boundary   | ✅ Guarded   | Quick Deploy and reviewed production force normal same-origin Admin builds with Demo mode disabled                                |
| Official Demo sync    | ✅ Isolated  | The Demo follows official `main` only in `everett7623/Linketry` and retains its separate account, credentials, data, and read-only gate |
| Official site release | ✅ Singular  | Production tests/builds the site without publishing; one upstream manual exact-commit workflow can deploy only `linketry-site`     |
| Existing instances    | ✅ Preserved | Production Worker/Admin, Demo, D1, KV, DNS, migrations, and stored data are outside this correction                                |
| Verification          | 🟡 PR pass    | Draft PR #13 passes all three read-only CI jobs; merge, fresh-account rehearsal, and maintained production/Demo/site workflow runs remain |

---

## Linketry 0.29.14 Production-Only Cloudflare Quick Deploy

| Area                     | Status        | Notes                                                                                                                         |
| ------------------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Resource profile         | ✅ Production | Cloudflare provisions one normal Worker, one fresh D1 database, and one KV cache namespace in the installing user's account   |
| Admin delivery           | ✅ Bundled    | The normal authenticated Admin is built as Worker static assets under `/admin/`; D1 migrations run after deployment           |
| Secret surface           | ✅ Minimal    | The launcher requests only `LINKETRY_ADMIN_TOKEN`; scanned environment examples contain no `LINKETRY_DEMO_*` values           |
| Demo boundary            | ✅ Isolated   | Quick Deploy never enables Demo mode, creates Demo resources, or seeds synthetic data; the official Demo workflow is separate |
| Existing deployment path | ✅ Preserved  | Reviewed GitHub Actions still deploys Worker + Pages with its release, migration, backup, and target gates                    |
| Redirect/data impact     | ✅ Preserved  | Redirect evaluation is unchanged; D1 remains authoritative, KV remains cache only, and analytics stays asynchronous           |
| GEO discovery            | ✅ Grounded   | Visible facts, JSON-LD, `llms.txt`, sitemap dates, and AI-aware robots directives use the same reviewed product claims        |
| Local verification       | ✅ Complete   | 87 deployment, 110 Worker, 64 Admin unit, 25 Admin browser, 6 Demo API, and 10 site tests pass; builds, Wrangler dry-run, and desktop/mobile checks pass |

---

## Linketry 0.29.13 Public Site Language Icon

| Area                | Status      | Notes                                                                                                                              |
| ------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Language trigger    | ✅ Complete | The header now uses a compact translation icon instead of visible locale text and a chevron                                        |
| Visual consistency  | ✅ Complete | GitHub and language actions share stable 40 px icon-button dimensions without increasing navigation width                          |
| Section labels      | ✅ Repaired | Decorative eyebrow rules target only the leading line; English and Chinese labels retain natural width and cannot overlap headings |
| Accessible state    | ✅ Complete | The trigger exposes the localized current language through its `aria-label` and tooltip while menu radio states remain unchanged   |
| Responsive behavior | ✅ Complete | Desktop and mobile checks cover all 10 eyebrow/heading pairs, menu states, console errors, and horizontal overflow                 |
| Release baseline    | ✅ Verified | Production v0.29.12 and Demo v0.29.12 are live through workflows `30075595234` and `30072730389`                                   |
| Runtime/data impact | ✅ None     | Redirects, Admin behavior, APIs, D1/KV ownership, migrations, stored data, secrets, and Cloudflare resources are unchanged         |

---

## Linketry 0.29.12 Public Site Visual And Language Navigation

| Area                | Status      | Notes                                                                                                                                 |
| ------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Visual hierarchy    | ✅ Complete | The public site uses solid surfaces, restrained accent colors, stable typography, and a clearer two-action homepage hero              |
| GitHub navigation   | ✅ Complete | The primary navigation uses a compact icon-only GitHub action with an accessible repository name and native tooltip                   |
| Language menu       | ✅ Complete | Homepage and deployment page share a custom English/Simplified Chinese menu with checked state, outside click, Escape, and arrow keys |
| Responsive behavior | ✅ Complete | Desktop and mobile browser checks confirm bounded navigation, menu placement, hero layout, and no horizontal overflow                 |
| Release baseline    | ✅ Complete | Production workflow `30075595234` and Demo workflow `30072730389` successfully deployed v0.29.12 from commit `f32e86e`                |
| Runtime/data impact | ✅ None     | Redirects, Admin behavior, APIs, D1/KV ownership, migrations, stored data, secrets, and Cloudflare resources are unchanged            |

---

## Linketry 0.29.11 Sidebar Version Center

| Area                | Status       | Notes                                                                                                                                                         |
| ------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sidebar information | ✅ Complete  | The product mark, installed version, and availability state use one compact, scannable Admin shell region                                                     |
| Release panel       | ✅ Complete  | A contextual panel exposes installed/latest status, explicit refresh, changelog access, and the existing protected upgrade action                             |
| Responsive behavior | ✅ Complete  | The panel anchors beside expanded/collapsed desktop navigation and stays bounded inside mobile viewports                                                      |
| Upgrade safety      | ✅ Preserved | Existing confirmation, repository, backup, migration, target, and release gates remain the only upgrade path                                                  |
| Verification        | ✅ Complete  | Desktop and mobile browser checks plus the full 25-test Admin browser suite pass; unit, Worker, deployment, site, type-check, and build regressions also pass |
| Runtime/data impact | ✅ None      | Redirects, Admin API behavior, D1/KV ownership, migrations, stored data, and Cloudflare resource configuration are unchanged                                  |

---

## Linketry 0.29.10 Documentation Reconciliation And Mainstream Tool Gap Audit

| Area                   | Status       | Notes                                                                                                                                                 |
| ---------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Release reconciliation | ✅ Complete  | Remote `main`, both GitHub Actions workflows, and production/Demo HTTP checks confirm the completed v0.29.9 release                                   |
| Version status         | ✅ Corrected | V7 is complete for its tracked scope; V9 and Pre-1.0 validation remain in progress                                                                    |
| Market gap audit       | ✅ Complete  | Official Bitly, Short.io, Dub, Rebrandly, and Shlink documentation was compared against the documented Linketry surface                               |
| Bounded priorities     | ✅ Recorded  | Multi-segment URL semantics, mobile deep links, and branded QR assets follow Pre-1.0 validation; cloaking and link-in-bio remain deliberate deferrals |
| Runtime/data impact    | ✅ None      | This maintenance release changes documentation, examples, metadata, and release fixtures only                                                         |

---

## Linketry 0.29.9 GitHub Variable Inventory Cleanup And Deployment Script Size Refactor

| Area                 | Status        | Notes                                                                                                                                  |
| -------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Dependency audit     | ✅ Complete   | Every repository and `linketry-demo` environment variable was traced through workflows, gates, scripts, and docs                       |
| Fresh-install output | ✅ Simplified | Helpers emit `LINKETRY_WORKER_DOMAINS` and package-derived versions; legacy `SHORT_DOMAIN` remains read-compatible                     |
| Production safety    | ✅ Preserved  | Release, commit, migration, backup, target, resource, and isolation approvals are unchanged                                            |
| Remote inventory     | ✅ Complete   | Removed 8 current-upgrade repository and 3 Demo default-backed variables; inventories are 27 and 17 with required safety inputs intact |
| Source-size audit    | ✅ Improved   | Bootstrap and GitHub configuration entries are now below 300 lines; 32 unrelated files remain for separate bounded refactor batches    |
| Deployment evidence  | ✅ Complete   | Production run `29898513486` and isolated Demo run `29898513182` deployed the approved `ba27982` commit and passed                     |
| Runtime/data impact  | ✅ None       | Redirects, Admin behavior, APIs, migrations, D1/KV/R2/Queue ownership, secrets, DNS, and stored data are unchanged                     |

---

## Linketry 0.29.7 Public Deployment Page And Localization

| Area                    | Status      | Notes                                                                                                                          |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Dedicated deployment UI | ✅ Complete | `/deploy/` separates the Cloudflare Quick Deploy launcher from the reviewed repository workflow                                |
| Cloudflare boundary     | ✅ Explicit | The quick launcher starts the authenticated Cloudflare flow but never claims to choose account, D1/KV, Pages/Admin, or secrets |
| Public localization     | ✅ Complete | English is the default; Simplified Chinese is complete, persists locally, accepts `?lang=`, and has a single locale registry   |
| GitHub identifier       | ✅ Complete | Navigation uses a filled GitHub mark with a visible label and accessible repository name                                       |
| Discoverability         | ✅ Complete | Homepage, primary navigation, sitemap, self-hosting docs, and deployment docs link to the dedicated route                      |
| Runtime impact          | ✅ None     | Worker, redirects, Admin, APIs, D1/KV ownership, migrations, credentials, and production resources are unchanged               |
| Verification            | ✅ Complete | Site contract/build and live local desktop/mobile locale checks pass without console warnings                                  |

---

## Linketry 0.29.6 Beginner-Friendly Project Site Deployment

| Area                 | Status       | Notes                                                                                                                         |
| -------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Reference review     | ✅ Complete  | Adapted EdgeEver's clear action hierarchy and guided deployment choices without copying its brand, wording, or runtime claims |
| Hero actions         | ✅ Complete  | Live Demo, AI-assisted deployment, and GitHub source are visible as the first actions                                         |
| Beginner route       | ✅ Complete  | A copyable prompt guides coding assistants through the maintained Linketry dry-run and confirmation workflow                  |
| Operator route       | ✅ Complete  | The existing npm, Wrangler, GitHub CLI, and protected workflow sequence remains visible and links to the complete guide       |
| Honest prerequisites | ✅ Complete  | The site states the required account, hostname, core Cloudflare services, and automatic Pages Admin URL                       |
| Credential boundary  | ✅ Preserved | The prompt prohibits tokens in chat, source files, logs, and command arguments                                                |
| Runtime impact       | ✅ None      | Worker, redirects, Admin behavior, APIs, D1/KV ownership, migrations, and production data are unchanged                       |
| Verification         | ✅ Complete  | Site tests/build, full deployment/Worker/Admin regression, Worker type-check, and normal/Demo production builds pass          |

---

## Linketry 0.29.5 Admin Hashed Cache Readiness

| Area                 | Status      | Notes                                                                                                           |
| -------------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| Live evidence        | ✅ Captured | Production and Demo authenticated Overview pages render v0.29.4 without blank roots or invalid-hook-call errors |
| Hashed cache policy  | ✅ Fixed    | Long-lived caching is accepted only for canonical Vite content-hashed JavaScript and CSS paths                  |
| Identity safety      | ✅ Retained | Query/fragment identities and non-hashed entry paths fail build and live readiness                              |
| Transport safety     | ✅ Retained | Missing assets, HTML fallbacks, and incorrect executable MIME types still fail closed                           |
| Workflow convergence | ✅ Complete | Production run `29886864268` and isolated Demo run `29886793473` both passed readiness                          |
| Redirect/data impact | ✅ None     | Redirect handlers, D1/KV ownership, migrations, analytics, and stored production/Demo data are unchanged        |

---

## Linketry 0.29.4 Admin Module Identity Recovery

| Area                 | Status      | Notes                                                                                                                                |
| -------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Root cause           | ✅ Captured | Versioned document imports and canonical lazy-chunk imports evaluated the same Vite entry twice and triggered React error 321        |
| Canonical assets     | ✅ Fixed    | Initial JavaScript and CSS use only Vite content-hashed paths; build and live readiness reject query/fragment identities             |
| Cache safety         | ✅ Fixed    | Content-hashed assets remain identity-safe under long-lived caching and still pass executable MIME checks                            |
| Browser regression   | ✅ Added    | Both deployment tracks render an authenticated lazy Overview from the built Admin before Cloudflare writes                           |
| Render recovery      | ✅ Added    | Localized root fallback exposes a reload action instead of leaving an empty root after unexpected render failures                    |
| Live recovery        | ✅ Verified | Production and Demo authenticated Overview pages render v0.29.4; production readiness exposed a separate cache-policy false positive |
| Redirect/data impact | ✅ None     | Redirect handlers, D1/KV ownership, migrations, analytics, and stored production/Demo data are unchanged                             |

---

## Linketry 0.29.3 Production Readiness Completion

| Area                    | Status       | Notes                                                                                                                                                |
| ----------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Release asset readiness | ✅ Complete  | Initial JS/CSS must carry the exact release cache key and return executable MIME types; long cache lifetime is safe for that versioned key           |
| DNS permission handling | ✅ Complete  | A dedicated DNS token remains strict; a main-token fallback without zone permission emits an actionable warning instead of hiding a valid deployment |
| Live production         | ✅ Rendered  | `admin.uukk.de` renders the v0.29.2 login page with versioned JS/CSS after the cache-key rollout                                                     |
| Final verification      | 🔴 Regressed | Production and Demo deployed v0.29.3, then lazy Overview rendering exposed duplicate React module identities; v0.29.4 supersedes this approach       |
| Redirect/data impact    | ✅ None      | Redirect handlers, D1/KV ownership, migrations, analytics, and stored production data are unchanged                                                  |

---

## Linketry 0.29.2 Admin Cache-Key And DNS Convergence Hardening

| Area                 | Status      | Notes                                                                                                                       |
| -------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| Asset cache keys     | ✅ Complete | Built Admin entry JavaScript and CSS URLs include the release version, preventing reuse of stale custom-domain edge entries |
| DNS automation       | ✅ Complete | Production can use the dedicated DNS token or the configured Cloudflare API token to enforce an Admin DNS-only CNAME        |
| Readiness gate       | ✅ Complete | Canonical asset checks still reject HTML fallbacks, incorrect MIME types, and unsafe cache headers                          |
| Verification         | 🟡 Pending  | Full regression and owner-approved production rollout are required after the `v0.29.2` push                                 |
| Redirect/data impact | ✅ None     | Redirect handlers, D1/KV ownership, migrations, analytics, and stored production data are unchanged                         |

---

## Linketry 0.29.1 Post-Deployment Status Reconciliation

| Area                    | Status      | Notes                                                                                                                                       |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository and Demo     | ✅ Verified | `main` and every workspace were v0.29.0; Demo Worker/Admin live parity passed on v0.29.0 after workflow `29843142149`                       |
| Production baseline     | ✅ Verified | `go.uukk.de` and `admin.uukk.de` serve v0.28.8, preserving the intended owner-controlled update-notification and upgrade test               |
| Update discovery        | ✅ Verified | Admin reads the configured repository branch's `package.json`; GitHub Release/tag creation is not required for a newer-version notification |
| Optional Demo resources | 🟡 Pending  | Queue is configured, but R2 bucket variables remain unset until the isolated Cloudflare account enables the optional R2 capability          |
| Production Admin cache  | ✅ Fixed    | Canonical assets are checked without cache bypass, long-lived custom caching is rejected, and the Admin CNAME is maintained as DNS-only     |
| Public 1.0 gates        | 🟡 Pending  | Independent fresh-account, remote-D1 scale, and assistive-technology evidence remain; private vulnerability reporting enabled 2026-08-10 |
| Redirect/data impact    | ✅ None     | Admin delivery and DNS proxy mode change; redirect logic, migrations, D1/KV ownership, production records, and stored data remain unchanged |

---

## Linketry 0.29.0 Demo Sync, Upgrade Feedback, And Global Distribution

| Area                       | Status         | Notes                                                                                                                                    |
| -------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Official Demo              | ✅ Live        | Workflow `29843142149` synchronized v0.29.0 from `main`; live Admin/Worker parity and the read-only boundary pass                        |
| Self-hosted upgrades       | ✅ Implemented | Each instance dispatches its configured repository/branch; workflow polling is 2s and combined release-readiness polling is 1s           |
| Completion feedback        | ✅ Implemented | Worker/Admin dual readiness, accessible result notifications, earliest reload, and persistent post-refresh confirmation coexist          |
| Global access distribution | ✅ Implemented | World traffic uses ten intensity colors; per-link countries use ten categorical colors; Demo seed covers ten countries                   |
| Full verification          | ✅ Complete    | 79 deployment, 110 Worker, 64 Admin unit, 25 browser, 6 Demo API, and 4 site tests plus builds, type-check, overflow, and npm audit pass |
| Redirect/data impact       | ✅ None        | Redirect logic, analytics ingestion, D1/KV ownership, migrations, production data, and isolation boundaries are unchanged                |

---

## Linketry 0.28.8 Online Upgrade Readiness State

| Area                   | Status      | Notes                                                                                                                        |
| ---------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Production evidence    | ✅ Captured | Workflow `29811494912` deployed Worker/Admin, then failed while the Admin entry asset returned HTML during Pages propagation |
| Combined readiness     | ✅ Complete | Reload requires target Worker health, target Admin metadata, and executable initial JavaScript/CSS                           |
| Real dispatch contract | ✅ Complete | The normal GitHub `204` response and `runId: null` path use the same bounded readiness state machine                         |
| Browser recovery       | ✅ Complete | Visibility, focus, and online events wake one existing poll without creating a second polling loop                           |
| Feedback continuity    | ✅ Complete | Every successful path records the target release before reload                                                               |
| Verification           | ✅ Complete | Full Worker, deployment, Admin, Demo API, and site regression passes; builds and official npm audit pass                     |
| Redirect/data impact   | ✅ None     | Redirect handlers, deployment permissions, D1/KV, migrations, analytics, and production data are unchanged                   |
| Live rollout           | ✅ Complete | Production Worker/Admin now serve v0.28.8; the isolated Demo subsequently advanced to v0.29.0 through its separate workflow  |

---

## Linketry 0.28.7 Analytics Comparison And Heatmap

| Area                 | Status      | Notes                                                                                                                                     |
| -------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Period comparison    | ✅ Complete | The selected range and immediately preceding equal-length range reuse every active filter                                                 |
| Trend context        | ✅ Complete | A dashed previous total is aligned by day position without removing current total, human, bot, or unique series                           |
| Activity heatmap     | ✅ Complete | Exactly 168 local weekday/hour buckets include total, human, and bot visits                                                               |
| Query envelope       | ✅ Complete | Three fixed aggregate queries keep cost independent of visit volume and populated buckets                                                 |
| Compatibility        | ✅ Complete | Existing fields remain additive; older responses degrade to lightweight empty comparison views instead of a blank page                    |
| Verification         | ✅ Complete | 110 Worker, 58 Admin unit, 25 browser, 78 deployment, 6 Demo API, and 4 site tests pass; builds and npm audit pass                        |
| Redirect/data impact | ✅ None     | Redirect handlers, asynchronous visit recording, D1/KV ownership, migrations, production data, and Demo isolation unchanged               |
| Live Demo            | ✅ 0.28.7   | Workflow `29806272912` passed; live today, comparison, three trend modes, heatmap, map, localization, and responsive states were verified |

---

## Linketry 0.28.6 Analytics Visual Depth

| Area                   | Status      | Notes                                                                                                                                          |
| ---------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Today boundary         | ✅ Complete | Overview and Analytics use the browser's explicit UTC offset and keep UTC storage                                                              |
| Trend analysis         | ✅ Complete | Zero-filled daily rows expose total, human, bot, and approximate unique visitors through three chart modes                                     |
| Geography              | ✅ Complete | A locally bundled interactive world map uses a bounded 250-country aggregation and preserves unknown traffic                                   |
| Audience composition   | ✅ Complete | Device donut and browser bars complement existing detailed attribution lists                                                                   |
| Contract compatibility | ✅ Complete | Existing Analytics fields remain; explicit range, daily metrics, and geography fields are additive                                             |
| Redirect/data impact   | ✅ None     | Redirect handlers, asynchronous visit recording, D1/KV ownership, migrations, production data, and Demo isolation unchanged                    |
| Verification           | ✅ Complete | 109 Worker, 58 Admin unit, 25 browser, 78 deployment, 6 Demo API, and 4 site tests pass; production builds and the official npm audit pass     |
| Live Demo              | ✅ 0.28.6   | Workflow `29803326084` passed parity and read-only checks; live Analytics shows non-empty local today traffic, trend, map, and audience panels |

---

## Linketry 0.28.5 Admin Deployment Readiness

| Area                 | Status       | Notes                                                                                                                        |
| -------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Production evidence  | ✅ Captured  | `admin.uukk.de` advertised v0.28.4 while its entry module returned the HTML fallback and left an empty `#root`               |
| Readiness contract   | ✅ Complete  | The configured Admin origin must advertise the target release and serve initial JS/CSS with executable MIME types            |
| Upgrade coordination | ✅ Complete  | The GitHub run remains active until Pages propagation succeeds, so an older Admin does not refresh into a partial deployment |
| Credential boundary  | ✅ Preserved | The readiness probe is anonymous and never sends Admin, GitHub, or Cloudflare credentials                                    |
| Redirect/data impact | ✅ None      | Redirect handlers, Worker runtime behavior, D1/KV ownership, migrations, production data, and Demo isolation are unchanged   |

---

## Linketry 0.28.4 Asynchronous Signed Click Webhook

| Area                  | Status      | Notes                                                                                                                  |
| --------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| Click event           | ✅ Complete | `link.clicked` is available as an explicit opt-in event and is excluded from default subscriptions                     |
| Async boundary        | ✅ Complete | Delivery runs only from Queue/`ctx.waitUntil()` visit post-processing after core D1 accounting and KV work             |
| Privacy               | ✅ Complete | Payload excludes IP/IP hash, User-Agent, Referer, country, target URLs, credentials, and raw visitor identity          |
| Signing and retry     | ✅ Complete | Transient failures receive at most three attempts with one stable event ID, timestamp, body, and HMAC-SHA256 signature |
| Failure observability | ✅ Complete | Structured warnings contain event/status/error/attempt count without URL, payload, or secret                           |
| Dependency audit      | ✅ Complete | Official npm registry reports zero known vulnerabilities; transitive dev-only `brace-expansion` is updated to 1.1.16   |
| Redirect/data impact  | ✅ None     | Redirect handlers/decisions, D1/KV ownership, migrations, production data, and Demo isolation are unchanged            |

---

## Linketry 0.28.3 Support And Compatibility Policy

| Area                 | Status      | Notes                                                                                                                      |
| -------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| Security reporting   | ✅ Enabled  | Policy and advisory URL complete; GitHub private vulnerability reporting enabled 2026-08-10 (`enabled: true`)               |
| Compatibility        | ✅ Complete | Patch/minor pre-1.0 behavior, `/api/v1`, and forward-only migration expectations are explicit                              |
| Supported toolchain  | ✅ Complete | Node 24, npm 10+, Wrangler 4.111+ within major 4, current browsers, and protected workflows form the maintained contract   |
| Backup and rollback  | ✅ Complete | One operator checklist covers backups, post-upgrade evidence, migration-aware rollback, and D1/KV ownership                |
| Contract automation  | ✅ Complete | Deployment tests prevent security links, package engines, compatibility, and rollback language from drifting               |
| Redirect/data impact | ✅ None     | Redirects, Worker runtime behavior, D1/KV semantics, migrations, production data, and Demo isolation are unchanged         |

---

## Linketry 0.28.2 Data Scale Contract

| Area                 | Status      | Notes                                                                                                                  |
| -------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| Stable pagination    | ✅ Complete | Links and Audit use ID tie-breakers when timestamps, clicks, or other primary sort values match                        |
| Input boundaries     | ✅ Complete | Shared policy accepts only positive integers, caps pages at 100,000 and page sizes at 100, and preserves safe defaults |
| Scale fixtures       | ✅ Complete | Maintained migrations seed 20k Links, 100k Visits, 20k Audit rows, and 10k raw Health History entries in memory        |
| Response budgets     | ✅ Complete | Executable budgets cover Links/Audit pages, representative Analytics queries, and Health History parsing               |
| Remote D1 validation | 🟡 External | Owner-controlled remote rehearsal is still required to measure network and platform variance                           |
| Redirect/data impact | ✅ None     | Redirects, analytics ingestion, D1/KV semantics, migrations, production data, and Demo isolation are unchanged         |

---

## Linketry 0.28.1 Import Operating Envelope

| Area                 | Status      | Notes                                                                                                                  |
| -------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------- |
| Shared limits        | ✅ Complete | Admin and Worker use one 10 MiB UTF-8 content limit and 50,000-item normalization limit                                |
| Worker enforcement   | ✅ Complete | Preview/confirm reject oversized content before parsing/job creation; queued jobs stop before D1 writes on item excess |
| Shlink API fetch     | ✅ Complete | Worker-generated exports use the content boundary; API pulls fail explicitly above 5,000 items or 100 pages            |
| Admin UX             | ✅ Complete | Upload control shows the limit, rejects before reading, reports accessibly, and clears stale state                     |
| Remaining scale work | ✅ Advanced | Local D1-compatible fixtures and response budgets are delivered in v0.28.2; remote D1 rehearsal remains external       |
| Redirect/data impact | ✅ None     | Redirects, analytics, D1/KV semantics, migrations, production data, and Demo isolation are unchanged                   |

---

## Linketry 0.28.0 Mainstream File Imports

| Area                 | Status      | Notes                                                                                                                                    |
| -------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Bitly CSV            | ✅ Complete | Preserves documented short/custom links, case-sensitive slugs, destinations, titles, engagements, creation dates, source IDs, and status |
| Short.io CSV         | ✅ Complete | Preserves documented IDs, short domains/paths, destinations, titles, tags, clicks, timestamps, and expiry                                |
| Detection            | ✅ Complete | Requires multiple platform-specific headers before Generic CSV; unrelated partial files are not claimed                                  |
| CSV parser           | ✅ Complete | Handles quoted commas, escaped quotes, CRLF, and multiline quoted values for named and Generic CSV imports                               |
| Preview/conflicts    | ✅ Complete | Shared tested policy keeps `skip` as default and `rename`/`overwrite` explicit                                                           |
| Admin UX             | ✅ Complete | Localized source choices are available and Shlink credential fields render only for explicit Shlink selection                            |
| Phase 2              | 🟡 Gated    | Rebrandly waits for a current redacted response and verified cursor pagination                                                           |
| Redirect-path impact | ✅ None     | Redirect handlers, async analytics, D1/KV semantics, migrations, production data, and Demo isolation are unchanged                       |

---

## Linketry 0.27.8 Beginner Deployment Automation

| Area                         | Status       | Notes                                                                                                                            |
| ---------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Cloudflare bootstrap         | ✅ Complete  | Existing idempotent D1/KV dry-run/apply path remains the only required resource-creation step                                    |
| GitHub configuration         | ✅ Complete  | `deploy:configure` derives, writes, and verifies the complete minimum repository plan with no token values in arguments/logs     |
| First deployment             | ✅ Complete  | The guarded workflow creates a missing Pages project and uploads generated Worker secrets with the first Worker deployment       |
| Existing-instance capability | ✅ Complete  | A manual-only workflow syncs the protected online-upgrade secret without code deployment or migrations                           |
| Beginner documentation       | ✅ Complete  | README, self-hosting, deployment, and fresh-account rehearsal use one recommended path and correct Cloudflare token permissions  |
| Deployment regression        | ✅ Complete  | 72 deployment tests pass, including workflow ordering, fail-closed inventories, repository boundaries, and documentation         |
| Live rollout                 | ✅ Published | GitHub publishes 0.27.8 with CI deployment skipped; production Worker/Admin stay on 0.27.7 for the owner-controlled upgrade test |
| Redirect-path impact         | ✅ None      | Redirect handlers, asynchronous analytics, D1/KV behavior, migrations, production data, and Demo isolation are unchanged         |

---

## Linketry 0.27.7 Online Upgrade Bootstrap Continuity

| Area                    | Status       | Notes                                                                                                                |
| ----------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------- |
| Production evidence     | ✅ Verified  | Run `29728335970`, deployment `5518928695`, Worker health, and cache-bypassed Admin HTML confirm v0.27.6             |
| Source/target boundary  | ✅ Confirmed | v0.27.5 could not execute session-feedback code first introduced by the v0.27.6 target build                         |
| Loaded-build tracking   | ✅ Complete  | Admin records only the last loaded semantic version and never stores credentials                                     |
| Bootstrap fallback      | ✅ Complete  | A real reload plus a fresh exact target cache can infer completion when the explicit session marker is unavailable   |
| False-positive boundary | ✅ Complete  | Fresh navigation, fresh installs, unchanged builds, and ordinary update checks do not display upgrade completion     |
| Regression verification | ✅ Complete  | 58 Admin unit, 25 browser, 84 Worker, 64 deployment, 6 Demo API, and 4 site tests pass; affected builds pass         |
| Redirect/data impact    | ✅ None      | Redirects, analytics, D1, KV, migrations, secrets, deployment gates, and production data are unchanged               |
| Release status          | ✅ Published | v0.27.7 is published to `main` with `[skip ci]`; production remains on v0.27.6 for the owner-controlled upgrade test |

---

## Linketry 0.27.6 Online Upgrade Refresh Feedback

| Area                    | Status       | Notes                                                                                                                     |
| ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Production evidence     | ✅ Verified  | Run `29728335970`, deployment `5518928695`, Worker health, and fresh Admin assets confirm v0.27.6                         |
| Root cause              | ✅ Confirmed | Upgrade phase existed only in component memory and was lost when a stale Pages response reloaded the previous Admin build |
| Tab-scoped feedback     | ✅ Complete  | A validated 30-minute `sessionStorage` record retains only target version, timestamp, and bounded-refresh state           |
| Propagation handling    | ✅ Complete  | A stale build suppresses duplicate deployment, explains propagation, and receives one follow-up refresh                   |
| Completion confirmation | ✅ Complete  | The target build displays a dismissible upgrade-complete notice and clears the tab-scoped record on dismissal             |
| Regression verification | ✅ Complete  | 54 Admin unit, 24 browser, 84 Worker, 64 deployment, 6 Demo API, and 4 site tests pass; affected builds pass              |
| Redirect/data impact    | ✅ None      | Redirects, analytics, D1, KV, migrations, secrets, deployment gates, and production data are unchanged                    |
| Release status          | ✅ Deployed  | v0.27.6 is live after owner-controlled run `29728335970`; deployment `5518928695` is recorded under `production`          |

---

## Linketry 0.27.5 Cross-Origin Upgrade Verification

| Area                    | Status       | Notes                                                                                                              |
| ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| Production evidence     | ✅ Verified  | Run `29723961805`, deployment `5518104020`, Worker health, and Admin HTML all confirm v0.27.4                      |
| Browser evidence        | ✅ Verified  | The still-open v0.27.3 SPA remained stale while production was already v0.27.4                                     |
| Root cause              | ✅ Confirmed | `/api/*` allowed CORS but the cross-origin `/health` version endpoint did not return `Access-Control-Allow-Origin` |
| Public health CORS      | ✅ Complete  | `/health` permits credential-free GET/OPTIONS reads for separately hosted Admin instances                          |
| Failure semantics       | ✅ Complete  | Runtime verification failure is distinct from workflow failure and workflow timeout                                |
| Reload behavior         | ✅ Preserved | Exact version matches use the fast reload; finalizing retains the bounded fallback reload                          |
| Regression verification | ✅ Complete  | 50 Admin unit, 22 browser, 84 Worker, 64 deployment, 6 Demo API, and 4 site tests pass; affected builds pass       |
| Redirect/data impact    | ✅ None      | Redirects, analytics, D1, KV, migrations, secrets, deployment gates, and production data are unchanged             |
| Release status          | ✅ Deployed  | v0.27.5 is live after owner-controlled run `29725992523`; deployment `5518487300` is recorded under `production`   |

---

## Linketry 0.27.4 Online Upgrade Auto Reload

| Area                    | Status       | Notes                                                                                                            |
| ----------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------- |
| Live upgrade evidence   | ✅ Verified  | Run `29718967204`, deployment `5517191479`, Worker health, and a new Admin page all confirm v0.27.3              |
| Stale-page root cause   | ✅ Confirmed | The old SPA depended exclusively on its in-memory runtime poll and had no bounded finalizing reload fallback     |
| Runtime verification    | ✅ Preserved | Exact `/health` version matching still performs the normal fast success reload                                   |
| Finalizing fallback     | ✅ Complete  | A replaceable 10-second timer refreshes an old page and restarts normal version discovery                        |
| Failure boundary        | ✅ Preserved | Failed workflows never enter finalizing and therefore never schedule the fallback                                |
| Version placement       | ✅ Complete  | Version and update status now sit below the Logo instead of between footer preferences and logout                |
| Regression verification | ✅ Complete  | 48 Admin unit, 21 browser, 82 Worker, 64 deployment, 6 Demo API, and 4 site tests pass; affected builds pass     |
| Release status          | ✅ Deployed  | v0.27.4 is live after owner-controlled run `29723961805`; deployment `5518104020` is recorded under `production` |

---

## Linketry 0.27.3 Sidebar Footer Controls

| Area                    | Status        | Notes                                                                                                                     |
| ----------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Footer placement        | ✅ Complete   | Interface mode, language, theme, and owner-support controls now live together in the bottom-left Sidebar footer           |
| Previous presentation   | ✅ Restored   | Expanded and mobile Sidebars show three utility icons in one row followed by a separate full-width interface-mode status  |
| Collapsed navigation    | ✅ Preserved  | The 80px Sidebar keeps icon-only controls, update status, and logout/Demo state without changing stored collapse behavior |
| Main content toolbar    | ✅ Simplified | Desktop content chrome now contains only navigation collapse/expand and current-page context                              |
| Production environment  | ✅ Live       | Run `29718967204` produced deployment `5517191479` under the GitHub `production` environment                              |
| Regression verification | ✅ Complete   | 48 Admin unit, 20 browser, 82 Worker, 64 deployment, 6 Demo API, and 4 site tests pass; affected builds pass              |
| Redirect/data impact    | ✅ None       | Redirect handlers, analytics scheduling, D1/KV behavior, migrations, production data, and Demo isolation are unchanged    |
| Release status          | ✅ Deployed   | v0.27.3 is live after the owner-controlled production online-upgrade test                                                 |

---

## Linketry 0.27.2 Online Upgrade Production Validation

| Area                   | Status         | Notes                                                                                                                           |
| ---------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Repository secret      | ✅ Configured  | Fine-grained token is limited to `everett7623/Linketry` with Actions read and write only                                        |
| Worker secret delivery | ✅ Complete    | Production workflow run `29715930612` completed successfully and configured the optional online-upgrade Worker secret           |
| Current production     | ✅ 0.27.2 live | Online-upgrade workflow run `29717446925` deployed Worker and Admin successfully; `/health` reports v0.27.2                     |
| Discovery target       | ✅ Published   | Repository metadata exposes v0.27.2 through a `[skip ci]` commit, so no push deployment is triggered                            |
| Admin discovery        | ✅ Verified    | Authenticated production Admin shows running v0.27.1, available v0.27.2, release details, and the enabled online-upgrade action |
| Owner confirmation     | ✅ Complete    | The owner confirmed the in-app upgrade; the workflow completed and the production Admin now reports v0.27.2                     |
| Deployment tracking    | ✅ Live        | Online-upgrade run `29718967204` is recorded under the GitHub `production` environment                                          |
| Credential exposure    | ✅ None        | The GitHub token is not returned by APIs, embedded in Admin assets, logged, or committed                                        |
| Redirect/data impact   | ✅ None        | Redirect handlers, D1 records, KV cache behavior, migrations, production domains, and Demo isolation are unchanged              |

---

## Linketry 0.27.1 Accessibility And Fresh-account UX

| Area                     | Status        | Notes                                                                                                                                           |
| ------------------------ | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Automated accessibility  | ✅ Complete   | Axe covers Login, Overview, Links, Create/Edit, Analytics, Settings, dialogs, light theme, and mobile navigation                                |
| Keyboard and focus       | ✅ Complete   | Modals and the mobile drawer enter, trap, dismiss, and restore focus; background scrolling is contained                                         |
| Forms and controls       | ✅ Complete   | Errors, hints, busy state, notifications, icon actions, filters, and template controls expose localized semantics                               |
| Motion and contrast      | ✅ Verified   | Reduced-motion preferences suppress nonessential transitions and tested dark/light surfaces meet the contrast baseline                          |
| Fresh-account owner path | ✅ Documented | One exact checklist covers scoped credentials, bootstrap, GitHub environments, DNS-only CNAMEs, R2, smoke, and rollback                         |
| Deployment contract      | ✅ Complete   | Automated checks keep repository-scoped GitHub commands, both Demo domains, DNS mode, and both optional R2 bindings                             |
| Toolchain security       | ✅ Clean      | Admin/site use Vite 6.4.3 and the official npm registry reports zero full-tree vulnerabilities                                                  |
| Admin performance        | ✅ Preserved  | The Vite 6 entry is 315.06 KB before gzip, about 45% below the 573.7 KB pre-route-splitting baseline                                            |
| Test verification        | ✅ Complete   | 64 deployment, 82 Worker, 48 Admin unit, 20 Admin browser, 6 Demo API, and 4 site tests pass; all builds pass                                   |
| Redirect-path impact     | ✅ None       | Redirect handlers, async analytics, D1/KV behavior, migrations, production domains, and Demo isolation are unchanged                            |
| Live rollout             | ✅ Complete   | Production run `29692860714` and isolated Demo run `29692906598` deployed v0.27.1 successfully                                                  |
| Live parity              | ✅ Verified   | Three health origins report v0.27.1, both Admin assets carry the v0.27.1 key, production rejects unauthenticated reads, and Demo rejects writes |

---

## Linketry 0.27.0 Product Quality And Conversion UX

| Area                          | Status      | Notes                                                                                                                    |
| ----------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| Progressive Analytics filters | ✅ Complete | Date range stays visible; fourteen attribution fields expand on demand and saved views restore the required state        |
| Conversion semantics          | ✅ Complete | Human clicks, events, Event Rate, goals, and value are separated; event rate is not presented as session attribution     |
| Conversion value              | ✅ Complete | API, Admin, per-link Analytics, rolling-version fallback, and CSV keep values separated by currency                      |
| Mobile layout                 | ✅ Verified | Compact actions, two-column metrics, collapsed advanced filters, and expanded filters avoid horizontal overflow          |
| Admin performance             | ✅ Complete | Route-level page chunks reduce the entry bundle from about 573.7 KB to 298.0 KB before gzip                              |
| Product gap audit             | ✅ Complete | `docs/PRODUCT_GAP_AUDIT.md` prioritizes pre-1.0, core enhancement, optional, and non-goal work                           |
| Dependency security           | ✅ Clean    | Official npm production audit reports zero known vulnerabilities                                                         |
| Test verification             | ✅ Complete | 63 deployment, 82 Worker, 48 Admin unit, 20 Admin browser, 6 Demo API, and 4 site tests pass; all builds pass            |
| Live rollout                  | ✅ Complete | Production run `29688775610` and Demo run `29688826084` deployed v0.27.0 successfully                                    |
| Live parity                   | ✅ Verified | Both health endpoints and both Admin favicon cache keys report v0.27.0; project-site Demo and coffee links remain active |
| Redirect-path impact          | ✅ None     | Redirect handlers, asynchronous visit writes, D1/KV behavior, migrations, and production domains are unchanged           |

---

## Linketry 0.26.7 Sidebar Version And Update Status

| Area                    | Status       | Notes                                                                                                                          |
| ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Footer placement        | ✅ Complete  | Running version and update state live at the bottom-left on expanded, collapsed, and mobile navigation                         |
| Automatic discovery     | ✅ Preserved | Admin checks on open, refreshes visible sessions every 15 minutes, and never requires the operator to visit Settings           |
| Persistent notice       | ✅ Complete  | Available-version status remains visible after the release banner is dismissed; clicking it rechecks and resurfaces the action |
| Toolbar alignment       | ✅ Complete  | The duplicate top-right update control and the version text under the Logo were removed                                        |
| Responsive verification | ✅ Complete  | Desktop, collapsed, and 390px mobile layouts have no horizontal overflow or footer overlap                                     |
| Test verification       | ✅ Complete  | 63 deployment, 81 Worker, 48 Admin unit, 20 Admin browser, 6 Demo API, and 4 site tests pass; builds pass                      |
| Live rollout            | ✅ Complete  | Demo run `29655669311` and production run `29655669485` deployed v0.26.7 successfully                                          |
| Live parity             | ✅ Verified  | Both health endpoints and both Admin favicon cache keys report v0.26.7                                                         |
| Release action boundary | ✅ Preserved | Applying an update still requires an explicit click; one-click mode still depends on the protected GitHub token                |
| Redirect-path impact    | ✅ None      | Redirect handlers, asynchronous analytics, D1/KV data, migrations, and production domains are unchanged                        |

---

## Linketry 0.26.6 Demo Gateway Repeat Deployment

| Area                 | Status      | Notes                                                                                                        |
| -------------------- | ----------- | ------------------------------------------------------------------------------------------------------------ |
| Wrangler inventory   | ✅ Fixed    | Both `name` and Wrangler 4.111's `Project Name` JSON fields identify an existing API Pages project           |
| Duplicate protection | ✅ Complete | Repeat deployments no longer attempt to recreate `linketry-demo-api`                                         |
| Failure containment  | ✅ Verified | Run `29646559998` stopped before Worker secrets, migrations, seed writes, Worker deploy, and Admin deploy    |
| Verification         | ✅ Local    | 63 deployment, 81 Worker, 48 Admin unit, 20 Admin browser, 6 gateway, and 4 site tests pass; builds pass     |
| Live rollout         | ✅ Complete | Demo run `29647646987` and production run `29647646808` deployed v0.26.6 successfully                        |
| Branded API          | ✅ Active   | `demoapi.linketry.com` reports v0.26.6, Admin compiles that origin, 18 read APIs pass, and writes return 403 |
| Redirect-path impact | ✅ None     | Redirect handlers, asynchronous analytics, D1/KV data, and production domains are unchanged                  |

---

## Linketry 0.26.5 Branded Demo API Gateway

| Area                       | Status       | Notes                                                                                                                   |
| -------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Product namespace          | ✅ Decided   | `linketry.com`, `demo.linketry.com`, and `demoapi.linketry.com` serve the project/Demo; production remains on `uukk.de` |
| Isolated gateway           | ✅ Complete  | A Demo-account Pages Function proxies only `/health` and `/api/*` through a Service Binding to the Demo Worker          |
| Data/resource ownership    | ✅ Preserved | D1, KV, Queue, optional R2, redirect handling, and the read-only policy remain exclusively on the Demo Worker           |
| Deployment gate            | ✅ Complete  | Public API, Worker origin, gateway project, custom domain, protected resources, and write ordering are validated        |
| Custom-domain registration | ✅ Active    | `demoapi.linketry.com` is associated with `linketry-demo-api` and serves a valid Pages certificate                      |
| DNS activation             | ✅ Complete  | DNS-only CNAME `demoapi` points to `linketry-demo-api.pages.dev`; the Demo Admin uses the branded API                   |
| Verification               | ✅ Local     | 6 gateway and 60 deployment-policy tests pass; Wrangler compiles the Pages Function successfully                        |
| Live rollout               | ✅ Complete  | Demo run `29641004812` and production run `29641004768` deployed v0.26.5; both Admins report the same version           |
| Redirect-path impact       | ✅ None      | Production/Demo redirect handlers and asynchronous analytics code were not changed                                      |

---

## Linketry 0.26.4 Release Readiness Diagnostics

| Area                    | Status         | Notes                                                                                                           |
| ----------------------- | -------------- | --------------------------------------------------------------------------------------------------------------- |
| Shared update state     | ✅ Complete    | Toolbar, banner, and Settings consume one check result, error state, and timestamp                              |
| Release status          | ✅ Complete    | Settings shows installed/latest versions, last check time, and whether an update is available                   |
| Upgrade readiness       | ✅ Complete    | One-click, manual, invalid, and unavailable Worker capability states are visible without secret values          |
| Refresh accuracy        | ✅ Fixed       | Cached checks retain their original timestamp; overlapping checks retain an accurate busy state                 |
| Verification            | ✅ Complete    | 53 deployment, 81 Worker, 48 Admin unit, 20 Admin browser, and 4 site tests passed; builds passed               |
| Live Demo rollout       | ✅ Complete    | Run `29636513938` deployed v0.26.4 and passed the isolated Demo production-parity gate                          |
| Production rollout      | ✅ Complete    | Run `29636582863` deployed v0.26.4 Worker, Admin, and project site from commit `7e56405`                        |
| Live release status     | ✅ Verified    | Demo Settings reports installed/latest v0.26.4 and accurately identifies manual deployment mode                 |
| Version parity          | ✅ Verified    | Both Workers report v0.26.4; both Admins return 200 and expose the v0.26.4 favicon cache key                    |
| Fresh-account rehearsal | ✅ Complete    | The new isolated Demo account completed core D1/KV/Queue/Worker/Pages deployment and live smoke checks          |
| Demo R2 activation      | 🟡 External    | Run `29639154619` still returns account-level code `10042`; every Cloudflare write step was skipped             |
| One-click upgrade token | 🟡 External    | `LINKETRY_GITHUB_UPDATE_TOKEN` is absent; creating the fine-grained GitHub token requires owner action          |
| Branded Demo API        | ✅ Implemented | v0.26.5 adds `demoapi.linketry.com` through a Demo-account Pages Function; live DNS activation is tracked above |
| Redirect-path impact    | ✅ None        | Redirect handlers, analytics scheduling, D1/KV data, migrations, and production resources are unchanged         |

---

## Linketry 0.26.3 Brand Cache And Update Discovery

| Area                   | Status       | Notes                                                                                                   |
| ---------------------- | ------------ | ------------------------------------------------------------------------------------------------------- |
| Canonical Logo         | ✅ Verified  | Production Admin, project site, and repository dark Logo files have identical SHA256 content            |
| Logo cache refresh     | ✅ Fixed     | BrandMark and Admin browser favicon URLs include the exact running version                              |
| Automatic discovery    | ✅ Improved  | Visible Admin sessions refresh GitHub metadata every 15 minutes instead of caching for six hours        |
| Manual discovery       | ✅ Complete  | Desktop and mobile toolbars can force an immediate check and show current/new/error feedback            |
| Upgrade action clarity | ✅ Corrected | Automatic capability shows Online upgrade; otherwise the protected manual fallback says Open deployment |
| Credential boundary    | ✅ Preserved | Anonymous version checks never send Admin or GitHub credentials                                         |
| Verification           | ✅ Complete  | 53 deployment, 81 Worker, 48 Admin unit, 19 Admin browser, and 4 site tests passed; builds passed       |
| Live Demo rollout      | ✅ Complete  | Run `29634990846` deployed v0.26.3 and passed the isolated Demo production-parity gate                  |
| Production rollout     | ✅ Complete  | Run `29635088591` deployed v0.26.3 Worker, Admin, and project site from commit `ffc7d51`                |
| Version parity         | ✅ Verified  | Both Workers report v0.26.3; both Admins return 200 and expose the v0.26.3 favicon cache key            |
| Redirect-path impact   | ✅ None      | Redirects, Worker routes, D1/KV data, migrations, and production resources were not changed             |

---

## Linketry 0.26.2 GitHub Actions Node.js 24 Runtime

| Area                  | Status       | Notes                                                                                                           |
| --------------------- | ------------ | --------------------------------------------------------------------------------------------------------------- |
| Checkout action       | ✅ Updated   | Production and Demo workflows use `actions/checkout@v6`                                                         |
| Node setup action     | ✅ Updated   | Production and Demo workflows use `actions/setup-node@v6` with explicit Node.js 24 and npm caching              |
| Regression policy     | ✅ Complete  | Workflow contract tests require both v6 actions and reject the deprecated Node.js 20 v4 actions                 |
| Deployment boundaries | ✅ Preserved | Permissions, credentials, release approvals, Cloudflare gates, migrations, and write ordering are unchanged     |
| Verification          | ✅ Complete  | 53 deployment, 81 Worker, 47 Admin unit, 18 Admin browser, and 4 project-site tests passed; builds passed       |
| Live Demo rollout     | ✅ Complete  | Run `29604677229` used both v6 actions with no annotations, deployed v0.26.2, and passed the 18-API parity gate |
| Production rollout    | ✅ Complete  | Run `29625316532` used both v6 actions with no annotations and deployed v0.26.2 Worker, Admin, and project site |
| Version parity        | ✅ Verified  | Production and Demo Worker/Admin report v0.26.2; production `401`/`404` and Demo `403` boundaries passed        |
| Runtime impact        | ✅ None      | Redirects, Worker code, D1/KV data, migrations, and deployed Cloudflare resources were not changed              |

---

## Linketry 0.26.1 Optional Cloudflare Capability Preflight

| Area                       | Status         | Notes                                                                                                                                 |
| -------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| R2 capability check        | ✅ Complete    | Configured R2 bindings trigger a read-only bucket inventory before any migration, resource creation, or deployment write              |
| Queue capability check     | ✅ Complete    | Configured Visit Queue bindings trigger a read-only Queue inventory in the same fail-closed gate                                      |
| Missing optional resources | ✅ Guarded     | Successful inventory with missing names warns and permits the later guarded creation step                                             |
| R2 account error           | ✅ Explained   | Cloudflare code `10042` identifies R2 as unavailable in the exact selected account and blocks before writes                           |
| Live Demo core             | ✅ 0.26.1 live | Run `29602948600` passed; D1, KV, Queue, Worker, Pages, Analytics, 18 read APIs, and the read-only boundary are healthy               |
| Live Demo R2               | 🟡 External    | The Demo account still returns Cloudflare `10042`; R2 variables remain disabled until that account accepts R2 API access              |
| Live R2 gate               | ✅ Verified    | Run `29602738195` stopped at read-only preflight with no mutations; all resource, migration, seed, and deployment writes were skipped |
| Verification               | ✅ Complete    | 53 deployment, 81 Worker, 47 Admin unit, 18 Admin browser, and 4 project-site tests passed; type-checks and builds passed             |
| Redirect-path impact       | ✅ None        | Redirect handlers, asynchronous analytics, D1/KV ownership, migrations, and deployed runtime code were not changed                    |

---

## Linketry 0.26.0 Admin Shell And Analytics Accuracy

| Area                     | Status       | Notes                                                                                                                                                  |
| ------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Desktop shell            | ✅ Complete  | Sidebar brand and main toolbar share a 64px height; utilities and mode controls are grouped in the toolbar                                             |
| Version visibility       | ✅ Complete  | The exact running version appears beneath the Logo and links to the changelog                                                                          |
| Near-real-time Analytics | ✅ Complete  | Aggregate and per-link pages support manual refresh and saved 5/10/30 second polling that pauses in hidden tabs                                        |
| Conversion rate          | ✅ Corrected | Events are divided by eligible human clicks, with classified bot clicks excluded                                                                       |
| Filter attribution       | ✅ Guarded   | Visit-only country/device/browser/referrer filters make conversion metrics unavailable until visit-level attribution exists                            |
| Conversion ingestion     | ✅ Hardened  | Optional `event_id` supports idempotent server retries and values are separated by currency                                                            |
| Verification             | ✅ Complete  | Admin unit/build, Worker type/test, and 18-test Admin browser smoke coverage pass                                                                      |
| Production/Demo rollout  | ✅ Complete  | Protected production run `29594282900` and isolated Demo run `29594530129` completed successfully                                                      |
| Live smoke checks        | ✅ Complete  | Health/version, Admin metadata, auth `401`, missing-link `404`, Demo write `403`, conversion filters, desktop/mobile layout, and manual refresh passed |
| Redirect-path impact     | ✅ None      | Redirect handlers, KV cache behavior, D1 link records, and asynchronous visit recording were not changed                                               |

---

## Linketry 0.25.10 Main Toolbar Navigation Toggle

| Area                    | Status      | Notes                                                                                 |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------- |
| Desktop shell           | ✅ Complete | Collapse/expand is positioned at the left edge of the main content toolbar            |
| Sidebar                 | ✅ Complete | Branding, navigation, and utility actions no longer contain the desktop toggle        |
| Responsive verification | ✅ Complete | Expanded, collapsed, mobile, dark, and light layouts were verified                    |
| Redirect-path impact    | ✅ None     | Worker redirects, KV cache behavior, D1 data, and production domains were not changed |

---

## Linketry 0.25.9 Sidebar Toggle Placement

| Area                    | Status      | Notes                                                                                    |
| ----------------------- | ----------- | ---------------------------------------------------------------------------------------- |
| Brand area              | ✅ Complete | The desktop Logo row contains only the Linketry brand                                    |
| Navigation toggle       | ✅ Complete | Collapse/expand remains available in a dedicated navigation row and persists per browser |
| Responsive verification | ✅ Complete | Expanded, collapsed, mobile, dark, and light layouts were verified                       |
| Redirect-path impact    | ✅ None     | Worker redirects, KV cache behavior, D1 data, and production domains were not changed    |

---

## Linketry 0.25.8 Cross-platform Demo Parity Verification

| Area                 | Status      | Notes                                                                                                      |
| -------------------- | ----------- | ---------------------------------------------------------------------------------------------------------- |
| SVG comparison       | ✅ Complete | Canonical dark/light Logo validation normalizes `CRLF` and `LF` while preserving strict content comparison |
| Windows regression   | ✅ Complete | Local parity tests cover Windows checkout line endings against Pages-deployed assets                       |
| v0.25.7 rollout      | ✅ Complete | Production and isolated Demo deployments completed with all release and live parity gates passing          |
| Redirect-path impact | ✅ None     | Redirect handlers, KV cache behavior, D1 production data, and production domains were not changed          |

---

## Linketry 0.25.7 Demo Production Parity

| Area                    | Status      | Notes                                                                                                                      |
| ----------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- |
| Live drift diagnosis    | ✅ Complete | `demo.linketry.com` was confirmed on v0.25.1 with no deployed light Logo asset while the repository was already on v0.25.6 |
| Brand source parity     | ✅ Complete | Admin and project site dark/light SVG assets must remain byte-identical                                                    |
| Production route parity | ✅ Complete | Demo and production use the same complete `App.tsx` route inventory                                                        |
| Advanced synthetic data | ✅ Complete | UTM, notes, notification, webhook, anomaly, groups, analytics, backup, token, audit, and health read surfaces have samples |
| Post-deployment gate    | ✅ Complete | Version meta, two Logo hashes, 18 read APIs, and write rejection are verified against the live Demo                        |
| Redirect-path impact    | ✅ None     | Redirect handlers, KV cache behavior, D1 production data, and production domains were not changed                          |
| Production/Demo rollout | ✅ Complete | v0.25.7 is live in production and the isolated Demo; the public parity gate completed successfully                         |

---

## Linketry 0.25.6 Demo Access And Workspace Layout

| Area                   | Status       | Notes                                                                                                                 |
| ---------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------- |
| Demo preview entry     | ✅ Complete  | The isolated Demo uses a public preview access code and stores only a local browser grant                             |
| Demo API boundary      | ✅ Preserved | Worker reads remain synthetic, read-only, rate-limited, and write requests are rejected before routing                |
| Cloudflare credentials | ✅ Isolated  | Demo deployment permissions belong to the Demo account and are not exposed through the Admin or reused for production |
| Desktop navigation     | ✅ Complete  | Sidebar collapse state is persisted per browser; mobile navigation remains an overlay drawer                          |
| Workspace width        | ✅ Complete  | Main content and operational banners use the available desktop width up to 1600px                                     |
| Language roadmap       | ✅ Recorded  | Additional locales will land in reviewed batches with catalog, formatting, and browser coverage gates                 |
| Redirect-path impact   | ✅ None      | Redirect handlers, KV cache behavior, D1 link data, and visit recording were not changed                              |
| Production rollout     | 🟡 Pending   | v0.25.6 is implemented locally; production activation requires commit, push, and a successful protected deployment    |

---

## Linketry 0.25.5 In-App One-Click Upgrade

| Area                  | Status       | Notes                                                                                                                     |
| --------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Admin upgrade flow    | ✅ Complete  | Available updates can be confirmed in the Admin, tracked through GitHub Actions, verified against `/health`, and reloaded |
| Credential boundary   | ✅ Complete  | The optional fine-grained GitHub token remains a Worker secret and is never returned to or embedded in the browser        |
| Deployment target     | ✅ Fixed     | The Worker can trigger only `deploy.yml` for the configured repository and branch                                         |
| Existing safety gates | ✅ Preserved | Release approval, migration digest, backup, target, destructive-operation, and remote-resource checks still apply         |
| Manual fallback       | ✅ Preserved | Installations without the optional token continue to open the protected GitHub Actions workflow                           |
| Redirect-path impact  | ✅ None      | Redirect handlers, KV cache behavior, D1 link data, and visit recording were not changed                                  |
| Production rollout    | 🟡 Pending   | v0.25.5 is implemented locally; production activation requires the optional repository secret and a successful deploy     |

---

## Linketry 0.25.4 Safe Online Upgrade

| Area                    | Status       | Notes                                                                                                     |
| ----------------------- | ------------ | --------------------------------------------------------------------------------------------------------- |
| Production recovery     | ✅ Complete  | v0.25.3 approval variables were synchronized and Worker/Admin/site deployment completed successfully      |
| Admin upgrade entry     | ✅ Complete  | Update notices link to the deployment repository changelog and protected production workflow              |
| Manual release approval | ✅ Complete  | Authenticated workflow dispatch approves only the selected branch's exact package version and commit      |
| Existing safety gates   | ✅ Preserved | Migration digest, backup, review, target, destructive-operation, and remote-resource checks remain active |
| Browser credential risk | ✅ None      | GitHub and Cloudflare credentials never enter Admin browser code                                          |
| Redirect-path impact    | ✅ None      | Redirect handlers, KV cache behavior, D1 link data, and visit recording were not changed                  |

---

## Linketry 0.25.3 Brand Logo Refresh

| Area                 | Status      | Notes                                                                                            |
| -------------------- | ----------- | ------------------------------------------------------------------------------------------------ |
| Canonical logo       | ✅ Complete | GitHub README, Admin, and project-site surfaces use the `linketry.com` SVG mark                  |
| Day logo             | ✅ Complete | Matching `favicon-light.svg` assets exist for light displays                                     |
| Default presentation | ✅ Complete | Admin and the project site keep dark/night presentation as the default when no preference exists |
| Runtime impact       | ✅ None     | Redirect handlers, API contracts, D1, KV, R2, Queue, and production data were not changed        |

---

## Linketry 0.25.2 Demo Rollout Record

| Area                    | Status       | Notes                                                                                                              |
| ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| Core Demo rollout       | ✅ Live      | D1, KV, Worker, Pages, migrations, synthetic data, and all 17 Admin routes are live                                |
| Responsive verification | ✅ Passed    | The 390x844 layout has no horizontal overflow and exposes the complete navigation drawer                           |
| Read-only enforcement   | ✅ Passed    | A live create attempt is rejected by the public Demo client guard                                                  |
| R2 and Queue runtime    | 🟡 Partial   | The rotated token and Queue are active; R2 remains disabled after the selected account returned Cloudflare `10042` |
| API custom domain       | ↪ Superseded | The original pending decision was resolved by the isolated Pages gateway implemented in v0.26.5                    |
| Production impact       | ✅ None      | Production Cloudflare resources, DNS, credentials, data, and redirects were not changed                            |

---

## Linketry 0.25.1 Demo Deployment Compatibility

| Area               | Status       | Notes                                                                                        |
| ------------------ | ------------ | -------------------------------------------------------------------------------------------- |
| Resource discovery | ✅ Fixed     | R2 and Queue existence checks use current Wrangler text output instead of removed JSON flags |
| Deployment safety  | ✅ Preserved | The isolation gate still passes before any Cloudflare resource creation or deployment        |
| Production impact  | ✅ None      | Production resources, credentials, workflow triggers, and redirect behavior remain unchanged |

---

## Linketry 0.25.0 Demo Parity And Responsive Admin

| Area                    | Status       | Notes                                                                                                      |
| ----------------------- | ------------ | ---------------------------------------------------------------------------------------------------------- |
| Complete Demo surface   | ✅ Complete  | Fresh Demo sessions start in Advanced mode and expose all 17 production Admin routes                       |
| Mobile Admin layout     | ✅ Fixed     | Narrow viewports use an accessible overlay drawer instead of a fixed sidebar that crushes page content     |
| Advanced synthetic data | ✅ Complete  | Rules, imports, tokens, health history, saved views, reports, backups, and audit records are populated     |
| Demo capabilities       | 🟡 Partial   | The Demo Queue is live; R2 names remain safety-gated while the selected account returns Cloudflare `10042` |
| Setup guidance          | ✅ Corrected | Public Demo Setup explains read-only isolation instead of production Admin-token recovery                  |
| Redirect-path impact    | ✅ None      | Redirect handlers, KV cache behavior, D1 ownership, and production deployment behavior are unchanged       |

---

## Linketry 0.24.0 Public Demo And Coffee Entry Points

| Area                 | Status      | Notes                                                                                          |
| -------------------- | ----------- | ---------------------------------------------------------------------------------------------- |
| Official site Demo   | ✅ Live     | `linketry.com` links to `https://demo.linketry.com` in the header, hero, and footer            |
| Visitor access       | ✅ No token | Public reads open directly; the internal Admin token remains a random, unexposed Worker secret |
| Demo data boundary   | ✅ Enforced | The public instance is read-only, synthetic-only, rate-limited, and isolated from production   |
| Coffee destination   | ✅ Active   | Project-site and Admin support actions use `https://everettlabs.dev/coffee/`                   |
| Redirect-path impact | ✅ None     | No redirect handler, D1, KV, migration, or production Worker behavior changed                  |

---

## Linketry 0.23.0 Official Site And Public Read-Only Demo

| Area                    | Status            | Notes                                                                                                                      |
| ----------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Official project site   | ✅ Live           | `https://linketry.com` resolves through `linketry-site` Pages and passed DNS, TLS, HTTP, and canonical metadata checks     |
| Repository model        | ✅ One repository | Site, self-hosted product, and Demo share this repository; Demo Cloudflare resources and credentials remain fully isolated |
| Public Admin            | ✅ Read only      | No login token is exposed; the UI shows an EN/ZH Demo banner and blocks browser-side mutations                             |
| Worker enforcement      | ✅ Read only      | Mutating Demo API requests return 403, while safe reads can bypass owner authentication only in explicit Demo mode         |
| Synthetic-only boundary | ✅ Enforced       | Redirects still work, but public visits do not change Demo analytics; deploys refresh an idempotent synthetic dataset      |
| Abuse control           | ✅ Implemented    | Demo API reads use Cloudflare's native Rate Limiting binding with a hashed client key and 120 requests/minute              |
| Live Demo resources     | ✅ Live           | Separate-account D1/KV/Worker/Pages resources and scoped credentials are active and smoke tested                           |

---

## Linketry 0.22.0 Privacy-Safe Traffic Anomaly Alerts

| Area                 | Status      | Notes                                                                                                    |
| -------------------- | ----------- | -------------------------------------------------------------------------------------------------------- |
| Detection window     | ✅ Complete | Latest 24 hours compared with the bounded previous 7-day daily baseline                                  |
| Explainable signals  | ✅ Complete | Volume multiplier and bot-rate percentage-point evidence with a configurable minimum sample              |
| Alert lifecycle      | ✅ Complete | Opt-in daily Cron evaluation, manual run, repeat suppression, active state, and recovery notifications   |
| Admin and API        | ✅ Complete | EN/ZH Analytics controls plus authenticated status, config, and run endpoints in OpenAPI                 |
| Privacy boundary     | ✅ Verified | Only aggregate counts/rates are persisted; no new visitor, IP, session, referrer, or country identifiers |
| Redirect-path impact | ✅ None     | Redirect handler, redirect rules, D1 link ownership, and KV cache behavior are unchanged                 |

---

## Linketry 0.21.0 Admin Utility Actions

| Area              | Status       | Notes                                                                                     |
| ----------------- | ------------ | ----------------------------------------------------------------------------------------- |
| Sidebar utilities | ✅ Complete  | Language, light/dark theme, and support are three equal icon controls                     |
| Language          | ✅ Preserved | Sidebar cycles registered locales; Login and Settings retain the full selector            |
| Theme             | ✅ Complete  | Quick action switches the resolved light/dark theme; Settings still supports system mode  |
| Support           | ✅ Active    | Canonical project-support link is https://everettlabs.dev/coffee/                         |
| Refactor safety   | ✅ Verified  | All 17 routes and four navigation groups retain their original order and visibility flags |
| Runtime impact    | ✅ None      | Worker, redirects, API, D1, KV, and deployment behavior are unchanged                     |

---

## Linketry 0.20.2 Development Documentation

| Area                      | Status      | Notes                                                                                         |
| ------------------------- | ----------- | --------------------------------------------------------------------------------------------- |
| Architecture              | ✅ Complete | Current redirect, D1/KV, async, data, and failure boundaries documented from code             |
| Development workflow      | ✅ Complete | Code placement, verification matrix, deployment tracks, and release hygiene documented        |
| Original-plan integration | ✅ Complete | Useful import, analytics, fallback, and lifecycle ideas were routed into maintained documents |
| Obsolete guidance         | ✅ Excluded | Historical names, domains, unversioned APIs, and stale schema assumptions were not copied     |
| Runtime impact            | ✅ None     | Redirect behavior, API contracts, migrations, bindings, and production data are unchanged     |

---

## Linketry 0.11 Identity Cutover

| Area              | Status                   | Notes                                                                                                                                         |
| ----------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Product identity  | ✅ Complete              | Linketry; author `everettlabs`; website `linketry.com`; repository `everett7623/Linketry`; image `everett7623/linketry`                       |
| API namespace     | ✅ Complete              | `/api/v1` is canonical; compatibility aliases remain limited to the API deprecation policy                                                    |
| Existing data     | ✅ Preserved             | All 14 production D1 tables retained exact row counts; all 10 R2 backup objects copied and verified                                           |
| Configuration     | ✅ Complete              | Worker and GitHub Actions use only canonical `LINKETRY_*` configuration and secret names                                                      |
| Admin session     | ✅ Complete              | Admin uses only canonical Linketry browser-storage keys                                                                                       |
| Cache and backup  | ✅ Complete              | D1 remains the source of truth; canonical cache keys and backup markers are enforced                                                          |
| Cloudflare        | ✅ Complete              | Worker, Pages, D1, KV, R2, and Queue use canonical Linketry resource names                                                                    |
| Deployment tracks | 🟡 Rehearsal in progress | Guided D1/KV provisioning, production enforcement, and the isolated live Demo are complete; only the beginner fresh-account rehearsal remains |

---

## V1 Feature Checklist

### Core

| Feature                         | Code | Tested |
| ------------------------------- | ---- | ------ |
| `GET /health`                   | ✅   | ✅     |
| `GET /:slug` redirect           | ✅   | ✅     |
| KV cache (read / write / clear) | ✅   | ✅     |
| D1 fallback on KV miss          | ✅   | ✅     |
| 404 HTML page                   | ✅   | ✅     |
| Disabled link HTML page         | ✅   | ✅     |
| Async visit recording           | ✅   | ✅     |

### Admin API

| Endpoint                            | Code | Tested |
| ----------------------------------- | ---- | ------ |
| `POST /api/v1/auth/login`           | ✅   | ✅     |
| `GET  /api/v1/auth/me`              | ✅   | ✅     |
| `GET    /api/v1/links`              | ✅   | ✅     |
| `POST   /api/v1/links`              | ✅   | ✅     |
| `GET    /api/v1/links/:id`          | ✅   | ✅     |
| `PUT    /api/v1/links/:id`          | ✅   | ✅     |
| `DELETE /api/v1/links/:id`          | ✅   | ✅     |
| `POST   /api/v1/links/:id/disable`  | ✅   | ✅     |
| `POST   /api/v1/links/:id/enable`   | ✅   | ✅     |
| `POST   /api/v1/links/:id/archive`  | ✅   | ✅     |
| `POST   /api/v1/links/:id/restore`  | ✅   | ✅     |
| `GET    /api/v1/tags`               | ✅   | ✅     |
| `POST   /api/v1/tags`               | ✅   | ✅     |
| `PUT    /api/v1/tags/:id`           | ✅   | ✅     |
| `DELETE /api/v1/tags/:id`           | ✅   | ✅     |
| `GET    /api/v1/settings`           | ✅   | ✅     |
| `PUT    /api/v1/settings`           | ✅   | ✅     |
| `GET    /api/v1/export/links.csv`   | ✅   | ✅     |
| `GET    /api/v1/export/links.json`  | ✅   | ✅     |
| `GET    /api/v1/export/backup.json` | ✅   | ✅     |
| `GET    /api/v1/export/visits.csv`  | ✅   | ✅     |
| Pre-import backup download          | ✅   | ⏳     |
| `POST   /api/v1/import/preview`     | ✅   | ✅     |
| `POST   /api/v1/import/confirm`     | ✅   | ✅     |
| `GET    /api/v1/import/jobs`        | ✅   | ✅     |

### Import Adapters

| Adapter      | Code | Tested |
| ------------ | ---- | ------ |
| Shlink JSON  | ✅   | ✅     |
| Shlink JSONL | ✅   | ⏳     |
| Shlink CSV   | ✅   | ⏳     |
| Generic CSV  | ✅   | ⏳     |
| Generic JSON | ✅   | ⏳     |

### Admin Frontend Pages

| Page            | Code | Tested |
| --------------- | ---- | ------ |
| Login           | ✅   | ✅     |
| Overview        | ✅   | ✅     |
| Links list      | ✅   | ✅     |
| Create Link     | ✅   | ✅     |
| Edit Link       | ✅   | ✅     |
| Import / Export | ✅   | ✅     |
| Settings        | ✅   | ✅     |
| Tags            | ✅   | ⏳     |

---

## Next Steps

1. Complete deployment Bootstrap with a fresh-account first-link rehearsal; guided provisioning, three-track preflight, production enforcement, and the separate Demo workflow are complete
2. Keep the isolated Demo Worker on its synthetic-only `workers.dev` origin; no additional branded redirect hostname is required
3. Design optional Cloudflare Access without weakening bearer-token recovery; the asynchronous signed click Webhook is already complete
4. Keep social preview customization, new reviewed locale catalogs, real-time visuals, optional AI, and external clients behind the foundational work
5. Keep Shlink retirement operations deferred until their external prerequisites are ready

---

## Known Issues

| Issue                                               | Status          | Notes                                                                                                                                             |
| --------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Browser plugin instability                          | ℹ️ Not blocking | API and production smoke checks completed; browser plugin not required for remaining cutover                                                      |
| Admin custom-domain asset convergence               | 🟡 Follow-up    | Production serves v0.29.10, but GitHub Runner repeatedly received a cached HTML fallback for a canonical JS path; direct Pages origin was healthy |
| Admin API on `workers.dev` unavailable              | ℹ️ Not blocking | Admin should be built with the configured Worker/API origin                                                                                       |
| Wrangler v3 update warning                          | ✅ Fixed        | Project toolchain upgraded to Wrangler 4.111.0 in v0.13.0                                                                                         |
| KV stale active entry after admin changes           | ✅ Fixed        | Redirect handler now re-checks D1 on KV hits and preserves active KV only if D1 is unavailable                                                    |
| API Origin override cleared after transient failure | ✅ Fixed        | Admin only persists fallback to the build-time API after that origin authenticates successfully                                                   |
| Large Shlink import confirm timeout                 | ✅ Fixed        | v0.9.13 returns a pending job before background parsing and reports failed jobs correctly                                                         |
| Large import stops after about 73 links             | ✅ Fixed        | v0.9.16 batches D1 writes; actual 195-row CSV passed first-import and duplicate-import checks                                                     |
| Admin remains in importing state after completion   | ✅ Fixed        | v0.9.17 uses immediate non-cached polling and clears completed import state                                                                       |

## Migration Status

| Source                           | Status      | Notes                                                             |
| -------------------------------- | ----------- | ----------------------------------------------------------------- |
| Shlink API                       | ✅ Imported | 195 links imported into production Linketry, 0 failed, 0 skipped  |
| Duplicate import safety          | ✅ Verified | Re-preview after import reports 195 conflicts and 0 valid imports |
| Imported redirect spot-check     | ✅ Verified | Sample slugs return 302 from production Worker                    |
| Legacy short-domain cutover plan | ✅ Prepared | See `CUTOVER.md`; cutover not executed yet                        |

---

## Version Status

| Version | Status          |
| ------- | --------------- |
| V2      | ✅ Done         |
| V3      | ✅ Done         |
| V4      | ✅ Done         |
| V5      | ✅ Done         |
| V6      | ✅ Done         |
| V7      | ✅ Done         |
| V8      | ✅ Done         |
| V9      | In Progress     |
| V10     | Future optional |

Database columns for V2–V4 are already present in `migrations/0001_init.sql` to avoid future migration complexity.

### V2 Progress

| Feature                             | Status  | Notes                                                                                                          |
| ----------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------- |
| QR code generation                  | ✅ Done | Links table action opens QR preview and downloads PNG                                                          |
| Bulk actions                        | ✅ Done | Links table supports multi-select disable, enable, archive, restore, and delete                                |
| Bulk tag assignment                 | ✅ Done | Links table supports multi-select add, replace, remove, and clear tag modes                                    |
| Expiry / max clicks                 | ✅ Done | Create/Edit forms support `expires_at` and `max_clicks`; redirects return expired page when limits are reached |
| Auto-fetch page title               | ✅ Done | Create/Edit forms can fetch the target page title through an authenticated Worker metadata endpoint            |
| Visits CSV export                   | ✅ Done | `/api/v1/export/visits.csv` and Admin download button added; local API smoke test passed                       |
| Tags management page                | ✅ Done | Admin page supports tag create, edit, search, color, description, and delete                                   |
| Link tag catalog sync               | ✅ Done | Link tags auto-create catalog entries; local rename/delete sync smoke test passed                              |
| Link form tag picker                | ✅ Done | Create/Edit forms load Tags catalog and offer clickable tag chips                                              |
| Password-protected links            | ✅ Done | Create/Edit forms set password hashes; redirect requires password and does not cache protected links           |
| Safety warning page                 | ✅ Done | Links can show a confirmation page before redirecting                                                          |
| UTM templates                       | ✅ Done | Create/Edit forms include newsletter, social, ads, affiliate, and custom UTM builder                           |
| Audit logs page                     | ✅ Done | Admin page lists link and import audit events                                                                  |
| Shlink API pull import              | ✅ Done | Admin Import / Export can fetch Shlink links via URL + API key without storing the key                         |
| Sink importer adapter               | ✅ Done | JSON / JSONL-style payloads supported; local smoke test passed                                                 |
| YOURLS importer adapter             | ✅ Done | JSON / JSONL-style payloads supported; local smoke test passed                                                 |
| Dub importer adapter                | ✅ Done | JSON / JSONL-style payloads supported; local smoke test passed                                                 |
| Import conflict strategies          | ✅ Done | `skip`, `rename`, and `overwrite` implemented; local smoke test passed                                         |
| Linketry backup.json restore import | ✅ Done | Restores backup links and tag catalog entries; local smoke test passed                                         |
| Bulk create links                   | ✅ Done | Admin page and `POST /api/v1/links/bulk-create` create up to 100 links at a time                               |
| Links advanced filters              | ✅ Done | Links list filters by source, domain, password, warning, limits, and created date range                        |
| Generic CSV field mapping           | ✅ Done | Generic CSV import accepts explicit field mapping for non-standard headers                                     |
| Generic JSON / JSONL field mapping  | ✅ Done | Generic JSON import accepts mapped fields and common wrapped arrays                                            |
| V2 production regression            | ✅ Done | 49 production checks passed; temporary `lk-v2-reg-*` links cleaned up                                          |

### V3 Progress

| Feature                           | Status  | Notes                                                                                                                                                                                    |
| --------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Advanced analytics dashboard      | ✅ Done | Admin Analytics page shows click totals, approximate unique visitors, daily trend, top links, countries, referrers, browsers, devices, operating systems, bot metrics, and recent visits |
| Daily stats aggregation           | ✅ Done | Visit recording updates `daily_stats` asynchronously via `ctx.waitUntil()` alongside raw visits                                                                                          |
| Auto-backup to Cloudflare R2      | ✅ Done | Worker creates full backup snapshots in R2 through Admin and scheduled cron                                                                                                              |
| Cron Triggers for daily backup    | ✅ Done | Wrangler cron runs daily at 18:00 UTC / 02:00 Asia/Shanghai                                                                                                                              |
| API Token management page         | ✅ Done | Admin can create/revoke scoped tokens; Worker stores hashes and authorizes API requests by scope                                                                                         |
| Cloudflare Queues for async stats | ✅ Done | Redirects enqueue visit snapshots when `VISITS_QUEUE` exists; max-click links and queue failures fall back to direct `ctx.waitUntil()` recording                                         |
| Multi-domain support              | ✅ Done | Admin can manage short domains; links store a selected domain; redirects resolve by request host plus slug with legacy domainless fallback                                               |
| Webhook notifications             | ✅ Done | Admin configures signed webhook deliveries for link, import, and backup events; delivery runs asynchronously and never blocks primary flows                                              |

### V4 Progress

| Feature                      | Status  | Notes                                                                                                                                                                                                                                                                                  |
| ---------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Smart redirect evaluator     | ✅ Done | Redirects can resolve country, device, browser, referer, language, and weighted/A-B rules with default long URL fallback on any rule failure                                                                                                                                           |
| Redirect Rules API           | ✅ Done | `/api/v1/redirect-rules` supports list, create, update, and delete with auth and audit logs                                                                                                                                                                                            |
| Admin Redirect Rules page    | ✅ Done | Admin can create, edit, filter, and delete rules by link                                                                                                                                                                                                                               |
| Backup / restore for rules   | ✅ Done | `backup.json` includes `redirectRules`; Linketry backup restore reattaches rules to restored or overwritten links                                                                                                                                                                      |
| V4 production validation     | ✅ Done | 21-check production smoke plus backup restore smoke passed; temporary `lk-v4-*` links cleaned up                                                                                                                                                                                       |
| Campaign / project grouping  | ✅ Done | Admin Groups page and `/api/v1/groups` manage `campaign:*` / `project:*` tags; 15-check production smoke passed and temporary groups cleaned up                                                                                                                                        |
| Local smart link suggestions | ✅ Done | Authenticated `/api/v1/metadata/suggestions` suggests slugs, title, description, and tags from URL/page metadata; Create/Edit forms can apply suggestions; 8-check production smoke plus 10-check core regression passed and temporary `lk-v4-ai-*` / `lk-v4-final-*` links cleaned up |
| Link health checker          | ✅ Done | Manual URL, single-link, and capped active-link batch checks; 15-check production smoke passed and temporary `lk-v4-health-*` links cleaned up                                                                                                                                         |

### V6 Progress

| Feature                    | Status               | Notes                                                                                                                                                                                                 |
| -------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Single-link analytics page | ✅ Done              | `/analytics/links/:id` shows per-link trend, referrers, devices, targets, UTM, and conversions                                                                                                        |
| Analytics filters          | ✅ Done              | API/Admin filters cover link, slug, domain, tag, campaign, project, country, device, browser, referer, and UTM values                                                                                 |
| UTM breakdown              | ✅ Done              | Summary includes top UTM sources, mediums, campaigns, terms, and contents                                                                                                                             |
| A/B target statistics      | ✅ Done              | Redirect target decisions are stored in `visit_targets` without changing redirect behavior                                                                                                            |
| Conversion events          | ✅ Done              | `POST /api/v1/conversions` records authenticated goal events                                                                                                                                          |
| Analytics report export    | ✅ Done              | `/api/v1/export/analytics.csv` exports summary report sections                                                                                                                                        |
| Raw analytics retention    | ✅ Done              | `analytics_retention_days` setting is enforced by scheduled Worker cleanup                                                                                                                            |
| Traffic anomaly alerts     | ✅ Done              | Daily aggregate 24-hour/7-day baseline checks cover volume and bot-rate spikes with minimum samples, suppression, recovery, and existing notification channels                                        |
| V6 validation              | ✅ Production passed | GitHub Actions migration/deploy passed; production smoke covered health, auth rejection, redirects, filters, single-link analytics, conversions, Analytics CSV export, retention setting, and cleanup |

### V7 Progress

| Feature                      | Status  | Notes                                                                                                                                                                                           |
| ---------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R2 restore preview           | ✅ Done | `POST /api/v1/backups/:id/restore-preview` returns create, overwrite, rename, skip, invalid, and redirect-rule counts                                                                           |
| R2 one-click restore         | ✅ Done | Admin Backups page can restore completed R2 snapshots with `skip`, `rename`, or `overwrite`                                                                                                     |
| Pre-restore backup           | ✅ Done | Restore creates a fresh `pre-restore` R2 snapshot before mutating D1                                                                                                                            |
| Restore report               | ✅ Done | Restore result includes created, overwritten, renamed, skipped, failed, redirect-rule counts, and a CSV-style report                                                                            |
| Factory reset                | ✅ Done | Admin Settings danger zone previews affected rows, requires `RESET LINKETRY`, creates optional `pre-reset` R2 backup, clears KV cache, and preserves backup records plus `LINKETRY_ADMIN_TOKEN` |
| Backup retention             | ✅ Done | Advanced Settings configures 1-3650 days (default 30); Cron deletes expired R2 objects before their D1 records and preserves records when R2 is unavailable                                     |
| Target monitoring and alerts | ✅ Done | Cron rotates through active links with thresholds, suppression, complete failure/recovery notifications, signed Webhooks, persisted notices, and a bounded 200-record target history            |
| Fallback URL editing         | ✅ Done | Create/Edit Link can set or clear a validated HTTP(S) fallback URL for monitoring and future workflows; public redirect behavior remains unchanged                                              |
| Operations dashboard         | ✅ Done | Advanced Admin combines backup freshness, monitoring settings, Queue/R2 deployment capabilities, and manually requested current target failures                                                 |
| Bot classification           | ✅ Done | Boundary-aware classifier covers major crawlers and automation clients while preserving real browser traffic, including CUBOT Android devices                                                   |
| Public status page templates | ✅ Done | Advanced Settings supports escaped plain-text messages for 404, disabled, expired, and warning pages with safe localized defaults                                                               |

### V7-V10 Planning

| Version                                           | Scope                                                                                                                                                                     | Status          |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| V7 Operations, Recovery, And Monitoring           | R2 restore, backup retention, periodic target monitoring, alerts, fallback URL UI, custom status pages, operations dashboard, better bot classification                   | In progress     |
| V9 Growth Tools, Reporting, And Link Intelligence | Public stats sharing, reporting, campaign tools, previews, notes, privacy-safe traffic alerts, attribution, and lifecycle automation                                      | In progress     |
| V8 Usability Modes And Internationalization       | Simple / Advanced mode, deployment capability reporting, first-run wizard, full-page EN/ZH localization, browser smoke coverage, and locale-aware formatting              | Complete        |
| V9 Growth Tools, Reporting, And Link Intelligence | Bulk URL and UTM operations, link notes, OpenGraph previews, public stats pages, scheduled reports, saved analytics views, conversion attribution, long-idle auto-archive | Planned         |
| V10 Collaboration And Governance                  | Multi-user, roles, teams, token governance, audit retention, per-project access, optional managed services                                                                | Future optional |
