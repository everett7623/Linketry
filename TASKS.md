# TASKS.md — Active Task List

Track active work items here. Move items between sections as they progress.
One item in "In Progress" at a time whenever possible.

**Active:** see [Next — Remaining work after v0.35.0](#-next--remaining-work-after-v0350-updated-2026-11-12) below. Completed sections are a journal.

---

## ✅ Completed — Brand icons, dashboard polish & security updates (v0.36.0)

- [x] Upgrade `hono` `4.13.14 → 4.13.24` (`npm audit --omit=dev` 0) and in-range compatible dependencies (`tailwindcss` 4.3.5, `vite` 6.4.6, `react-router-dom` 7.18.7, `lucide-react` 0.577.0, `@playwright/test` 1.65.2, `@axe-core/playwright` 4.14.1, `prettier` 3.10.2)
- [x] Redesign dark/light brand favicons across Admin and site; remove `BrandMark` outer glow; improve mobile icon touch targets
- [x] Optimize Overview KPI cards (`2+1` mobile grid, clickable navigation, `tabular-nums`), collapse empty UTM cards on Link Analytics, add Sidebar bottom nav padding
- [x] Fix 3 drifted Playwright smoke assertions from v0.35.0/v0.35.2 and exclude password links from `getPopularLinksForWarmup`
- [x] Synchronize v0.36.0 release metadata and verify full 3-track local CI mirror
- [x] Merge PR #19 (`2f70dc2`); production `48243852099`, Demo `48243156858`, site `48244409918`; GitHub Release `v0.36.0` (Latest)

---

## ✅ Completed — Developer documentation consolidation (v0.35.4)

- [x] Doc map + delete duplicate/stale guides; merge deploy / Shlink / gap audits
- [x] Slim `CONTRIBUTING.md`; archive PERFORMANCE locally; gitignore internal agent/design MD
- [x] Release metadata 0.35.4 + CHANGELOG
- [x] Commit/push `6ea298d`; production `44756087913`, Demo `44756060838`, site `44756119755`; Release `v0.35.4`

---

## ✅ Completed — Admin Operator Console UX critique pass (v0.35.2)

- [x] `/impeccable init` + `document` for `apps/admin`
- [x] `/impeccable critique` (26/40); live review on `admin.uukk.de`
- [x] P0–P3 fixes: distill / quieter / brand shell / nav Create / Login+Overview primitives
- [x] Release metadata 0.35.2 + CHANGELOG
- [x] Commit/push `ba4246e` + pin fix `743aa2d`; Demo `44562423882`, production `44562490108`, site `44562498421`; Release `v0.35.2`

---

## ✅ Completed — R2 backup known-length put + 3-day schedule (v0.35.1)

- [x] Diagnose all-failed Backups list (scheduled 02:00 CST): R2 `put` rejects TransformStream
- [x] Buffer paged backup JSON to ArrayBuffer before `put`; keep export streaming
- [x] Gate scheduled backups on `backup_interval_days` (default 3); keep other daily Cron work daily
- [x] Tests + 0.35.1 release metadata
- [x] Commit/push `88b2439`; Demo `43120202413`, production `43120221853`, site `43120253737`; Release `v0.35.1`
- [ ] Owner: click Create Backup once in Admin to confirm a `completed` row (or wait for next daily Cron eligibility)

Task record: `.codex/tasks/r2-backup-known-length-2026-11-12.md`

---

## ✅ Completed — Tailwind CSS v4 OKLCH palette (v0.35.0)

- [x] Replace v3 hex/rgb colour pins in `apps/admin/src/index.css` with Tailwind v4 OKLCH (slate/brand + framework defaults)
- [x] Keep light-theme slate inversion and status contrast; map overrides to OKLCH tokens
- [x] Align `analyticsPalette` world-map colours; unit tests + Admin build
- [x] Synchronize release metadata to 0.35.0
- [x] Owner: validate (local + contracts; CI Admin apt DNS flake), deploy tracks, GitHub Release `v0.35.0`

Task record: `.codex/tasks/tailwind-v4-oklch-palette-2026-11-12.md`

---

## ✅ Completed — Patch updates and release checklist (v0.34.1)

- [x] Fetch remote and record the baseline (`origin/main` and local `main` at `cc3e75d`, v0.34.0 on all tracks; two owner-dispatched production redeploys of `cc3e75d` at 06:17/06:18 UTC, `41175993899` and `41176027902`, left `/health` and the Admin build unchanged)
- [x] Publish GitHub Release `v0.34.0` on `a3cc818`, marked Latest, covering v0.32.1–v0.34.0
- [x] Release checklist in `docs/DEVELOPMENT.md` with the GitHub Release step; `AGENTS.md` and `CLAUDE.md` require a Release for every deployed version (owner decision, 2026-10-31)
- [x] In-range updates: `hono` 4.13.14 (Worker), `react-router-dom` 7.18.5 (Admin); redirect-path Hono comparison over 792 requests (one change, encoded duplicate `linketry_confirm`)
- [x] Re-check H7 on Wrangler 4.156.0 (still failing; no-keep-alive proxy not reliable); Wrangler stays on 4.151.1
- [x] Synchronize v0.34.1 release metadata
- [x] Local verification of all three CI jobs: deployment 92, Demo API 6, site 10, Worker 187, Admin unit 74, Admin browser 45 (first run), production/Demo/Quick Deploy builds and Worker dry run (484.80 KiB; bundle differs from v0.34.0 only in the two Hono fixes and the version)
- [x] Commit on local `main` with the owner's approval (2026-10-31)
- [x] `ci.yml` dispatch `41177855838` on a temporary `release/v0.34.1` branch (deleted afterwards), push `main` and deploy with the owner's approval: production `41180555668`, Demo `41180549568`, site `41180558132` (2026-10-31); every track reports 0.34.1
- [x] Publish GitHub Release `v0.34.1` on `e3b2201`, marked Latest

Task record: `.codex/tasks/patch-updates-release-checklist-2026-10-31.md`

---

## 📋 Next — Remaining work after v0.35.0 (updated 2026-11-12)

Nothing here is scheduled yet; each item needs its own go-ahead.

- [ ] **Admin browser suite cold-start flakes on many-core machines.** With Playwright's default worker count (8 on a 16-thread machine) the first tests to run, mostly locale switches and first-paint checks, can time out while a cold Vite dev server transforms modules for every worker (v0.33.1: 42/45 and 43/45 locally, 45/45 with `--workers=2`, as on CI). Options: `server.warmup` in the Admin Vite config, a worker cap in `playwright.config.ts`, or longer first-render timeouts for the on-demand zh-CN catalog. Record: `.codex/tasks/openapi-auth-scope-2026-10-20.md`.
- [ ] **Production `LINKETRY_IP_HASH_SECRET` (owner action).** v0.33.0 keys stored IP hashes with HMAC-SHA256 only when this Worker secret exists. Generate a value (`openssl rand -hex 32`), keep it in a password manager and run `npx wrangler secret put LINKETRY_IP_HASH_SECRET` in `apps/worker` against the production Worker; GitHub Actions deployments preserve it. Unique-visitor counts restart for date ranges that span the change (`docs/ANALYTICS.md`).
- [ ] **Wrangler upgrade blocked by a Windows dev-proxy regression (KNOWN_ISSUES H7).** Every Wrangler from 4.152.0 on resets requests that the Admin Vite dev server proxies to `wrangler dev` on Windows, so v0.34.0 keeps Wrangler 4.151.1 with an npm override for `miniflare > undici 7.30.1`. Re-checked for v0.34.1 on 4.156.0, the latest release on 2026-10-31: still failing, and a proxy without keep-alive only makes the resets rare. Before each Wrangler upgrade, re-run the proxied check (240 authenticated requests through Vite); once it passes, upgrade, raise the `SUPPORT.md` minimum and remove the override. No upstream issue exists yet. Records: `.codex/tasks/tailwind-4-migration-2026-10-31.md`, `.codex/tasks/patch-updates-release-checklist-2026-10-31.md`.
- [ ] **Visual audit P3 (Admin).** Mobile touch targets (26 px icon actions, 13–16 px checkboxes, 28 px view toggle and page actions), the sidebar footer covering the last nav entries at 900 px height, Overview stat cards taking about 1.5 screens on phones, and six empty UTM cards on Link Analytics. Also the Links "Short Link" header, which wraps to two lines at 1440 px with long slugs (accepted in v0.32.3 to keep the table inside its container). Sources: `.codex/tasks/admin-visual-audit-2026-10-17.md`, `.codex/tasks/links-layout-repo-cleanup-2026-10-19.md`.
- [ ] **D1 timeout on the redirect path (investigate first; needs explicit redirect-path approval).** The KV fallback covers D1 errors but not D1 hangs, because the redirect path's D1 lookups have no deadline. On 2026-10-21 three unknown-slug probes timed out within about two minutes while D1-free requests on the same host were normal (cause unconfirmed: local proxy or D1). Check Workers observability for slow D1 queries around 2026-10-21 before deciding on a bounded D1 re-check for KV hits. Details: `docs/KNOWN_ISSUES.md` H4.
- [ ] **Redirect fallback visit queueing (needs explicit redirect-path approval).** Since v0.33.0 the KV-hit fallback forwards query parameters and runs only when the D1 lookup fails, but it still skips smart rules and visit recording. With a Queue binding the visit could be enqueued for the consumer to write once D1 is back. Details: `docs/KNOWN_ISSUES.md` H4.
- [ ] **Worker module size (no behaviour change).** Split `apps/worker/src/db/index.ts` (1142 lines), `routes/links.ts` (980) and `routes/importRoutes.ts` (883) the way the v0.31.11 Links page split worked, keeping SQL under `apps/worker/src/db` (and updating the CLAUDE.md rule that names `db/index.ts`).

Also open further down: Branded QR Phase 2 and 3 (Admin upgrades section) and the Pre-1.0 evidence gates — screen-reader AT pass, fresh-account Quick Deploy rehearsal, remote-D1 scale evidence, optional Demo R2 (Residual Hardening section).

---

## ✅ Completed — Tailwind CSS 4 migration (v0.34.0)

- [x] Fetch remote and record the baseline (`origin/main` `b75183f`, v0.33.1 on all tracks; local `main` at the H5 commit `d963caa` plus its record `5901116`, not pushed)
- [x] Independent full CI mirror on H5 and fast-forward into local `main` with the owner's approval (2026-10-31)
- [x] Screenshot baseline on v0.33.2: 82 full-page captures (18 routes and login × dark/light × desktop/mobile, plus QR dialog, drawer and expanded filters), stable on re-run
- [x] Migrate the Admin to Tailwind CSS 4.3.3 with `@tailwindcss/vite`: official codemod, theme rewrite (full-colour slate/brand tokens, light overrides), v3 palette, sans stack, line heights and preflight defaults pinned, v4 `hover:` semantics
- [x] Fix the two v4 `space-y` effects (webhook events label gap, Modal overlay `m-0`)
- [x] Screenshot comparison: 60/82 identical; 22 explained (date inputs aligned with text inputs, `divide-x` 1 px, QR dialog centred)
- [x] `npm audit` 0: Tailwind 3 chain gone, vite 6.4.5, Wrangler kept on 4.151.1 with the undici 7.30.1 override (H7); Worker bundle byte-identical
- [x] `SUPPORT.md` browser baseline (Chrome/Edge 111, Firefox 128, Safari 16.4)
- [x] Local verification of all three CI jobs: deployment 92, Demo API 6, site 10, Worker 187, Admin unit 74, Admin browser 45 (first run), production/Demo/Quick Deploy builds and Worker dry run
- [x] Synchronize v0.34.0 release metadata
- [x] Commit on local `main` with the owner's approval (2026-10-31)
- [x] `ci.yml` dispatch `41167348996` on a temporary `release/v0.34.0` branch (deleted afterwards), push `main` and deploy with the owner's approval: production `41167592333`, Demo `41167582220`, site `41167595220` (2026-10-31); every track reports 0.34.0

Task record: `.codex/tasks/tailwind-4-migration-2026-10-31.md`

---

## ✅ Completed — Interstitial query parameters (v0.33.2, deployed with v0.34.0)

- [x] Fetch `origin/main` (`91a172f`, v0.33.0) and reinstall with `npm ci`; baseline Worker tests 175/175
- [x] Warning and password pages carry the visitor's query string, without `linketry_*` control parameters, into the Continue link and both forms, including the KV-hit fallback's warning page (owner-approved redirect-path scope, KNOWN_ISSUES H5)
- [x] 8 new Worker tests (5 route-level, 3 page rendering), mutation-checked against the previous code and seven broken variants; differential run for links without a warning or password (212 identical requests)
- [x] Rebase onto v0.33.1 (`d8f7007`, H6 took that version) and synchronize v0.33.2 release metadata
- [x] Local verification of all three CI jobs
- [x] Commit on the review branch `claude/intelligent-hypatia-45c163`
- [x] Independent full CI mirror on `d963caa` (2026-10-31): deployment 92, Demo API 6, site 10, Worker 187, Admin unit 74, Admin browser 45, production/Demo/Quick Deploy builds and Worker dry run; fast-forwarded into local `main` with the owner's approval and the task record committed
- [x] Pushed, validated and deployed with v0.34.0 (`a3cc818`, 2026-10-31)

Task record: `.codex/tasks/interstitial-query-2026-10-20.md`

---

## ✅ Completed — OpenAPI auth middleware scope (v0.33.1)

- [x] Reproduce KNOWN_ISSUES H6 locally through the real Worker entry: `/api/v1/auth/login` answered 401 `Unauthorized` without a bearer header and an API token was looked up twice
- [x] Scope the OpenAPI router's `requireAuth` to `/openapi.json` and `/docs`
- [x] Add `src/routes/api.test.mjs` (all-routes anonymous access, sign-in reachability and rate limiting on both prefixes, single API-token verification, protected OpenAPI document); mutation-checked
- [x] Synchronize v0.33.1 release metadata
- [x] Local verification of all three CI jobs (Admin browser 45/45 at CI parallelism; the 8-worker cold-start flakes are tracked in Next)
- [x] `ci.yml` dispatch `39379316617` on a temporary `release/v0.33.1` branch (deleted afterwards), fast-forward `main` and deploy: production `39379574281`, Demo `39379571712`, site `39379578165` (2026-10-20); live parity and sign-in behaviour verified 2026-10-21

Task record: `.codex/tasks/openapi-auth-scope-2026-10-20.md`

---

## ✅ Completed — Security hardening and dependency updates (v0.33.0)

- [x] Fetch remote and fast-forward this clone's `main` from `58ea539` (v0.32.0) to `dba6eef` (v0.32.3); clean reinstall from the official registry
- [x] Baseline mirror of the three CI jobs: everything green except one cold-start Admin browser timeout (44/45; 16/16 when repeated in isolation), after installing the Chromium build Playwright 1.62 expects
- [x] Rate-limiter failure policy: admin login fails open, password-protected links fail closed with 503 (owner decision)
- [x] Redirect path (owner-approved scope): the KV-hit fallback runs only when the D1 lookup fails and forwards query parameters (H4 partly resolved); record H5 for the interstitials
- [x] Optional `LINKETRY_IP_HASH_SECRET`: HMAC-SHA256 IP hashes for visits, conversions and audit logs, documented in ANALYTICS, SECURITY and SELF_HOSTING
- [x] Shlink API 10 s per-page timeout with a 60 s Admin allowance; four SQL `""` literals → `''`
- [x] Root `.npmrc` (official registry) and seven in-range dependency updates (vite, react-router-dom, dayjs, postcss, autoprefixer, Playwright, axe-core)
- [x] Fix the WCAG 2.5.3 label-in-name violations axe-core 4.14 reported on every page (sidebar version button, interface-mode switch)
- [x] 24 new Worker tests, mutation-checked against the previous code; 15 s first-render allowance in `links-layout.spec.ts`
- [x] Synchronize v0.33.0 release metadata
- [x] Local verification of all three CI jobs
- [x] Commit `3195a47`, validate with `ci.yml` dispatch `39375966815` on a temporary `release/v0.33.0` branch (deleted afterwards), fast-forward `main` and deploy: production `39376326219`, Demo `39376287317`, site `39376331365`; live parity verified 2026-10-20
- [ ] Set `LINKETRY_IP_HASH_SECRET` on production *(owner action, tracked in Next)*
- [x] Scope the OpenAPI router's auth middleware to its own routes *(found by the post-deploy login probe; fixed in v0.33.1)*

Task record: `.codex/tasks/security-hardening-deps-2026-10-20.md`

---

## ✅ Completed — Links layout and repository cleanup (v0.32.3, deployed)

- [x] Fast-forward local `main` to the v0.32.2 commit `d5f2f1a` (approved 2026-10-19) and reinstall from the merged lockfile
- [x] Pin the Links table Actions column, wrap short-link badges, cap destinations at 16rem and keep created dates on one line (1440 px overflow 144 → 0 px on the audit-like dataset)
- [x] Default to card view on phones without a stored view and collapse Advanced Filters below `md` with an active-filter count (first result 876 → 479 px)
- [x] Add `tests/links-layout.spec.ts` (fails against the previous layout) and a linkView unit test
- [x] Remove 15 PR #18 leftovers from the repository root (root PR template, `deploy.sh`, rollback guide with remote `DROP INDEX`, reports, `worktree.diff`); refresh `docs/PRODUCT_GAP_AUDIT.md`
- [x] Local cleanup (stale branches, July stash, Syncthing conflict copies, over-long Codex refs) and five merged remote branches deleted
- [x] Synchronize v0.32.3 release metadata
- [x] Local verification of all three CI jobs on the merged state: deployment 92, Demo API 6, site 10, Worker 151, Admin unit 74, Admin browser 45 (first run), production/Demo/Quick Deploy builds and Worker dry run
- [x] Commit locally (approved 2026-10-19; not pushed)
- [x] Push v0.32.1–v0.32.3 (`9de314c`) and deploy: production `39181219300`, Demo `39181207795`, site `39181221970`; live parity verified 2026-10-19
- [ ] Remaining audit P3 items: mobile touch targets and layout polish *(tracked in Next)*

Task record: `.codex/tasks/links-layout-repo-cleanup-2026-10-19.md`

---

## ✅ Completed — Dev/build toolchain advisories (v0.32.2, deployed with v0.32.3)

- [x] Fetch remote and record the baseline (`origin/main` `58ea539` at v0.32.0; built with approval on the local, unpushed v0.32.1 commit `00caf43`; production, Demo, Admin and site live at v0.32.0)
- [x] Upgrade Worker `wrangler` 4.115.0 → 4.151.1 (Miniflare 5 beta with sharp 0.35.5 and undici 7.29.1) and Admin `postcss` 8.5.24 → 8.5.30 (nanoid 3.3.20, source-map-js 1.2.2) from the official registry; raise both declared floors and the `SUPPORT.md` Wrangler minimum
- [x] Show the toolchain change ships nothing new: byte-identical Worker dry-run bundle and Quick Deploy Admin build on the 0.32.1 sources, every workflow Wrangler command still supported, registry signatures verified
- [x] `npm audit` 13 → 7 (production 0); the remaining seven are the Tailwind CSS 3 build-time chain
- [x] Synchronize v0.32.2 release metadata
- [x] Local verification of all three CI jobs: deployment 92, Demo API 6, site 10, Worker 151, Admin unit 73, Admin browser 41, production/Demo/Quick Deploy builds and Worker dry run
- [x] Commit on `claude/funny-cray-3062ea` (approved 2026-10-19; not pushed)
- [x] Pushed with v0.32.1 and v0.32.3 (`9de314c`)
- [x] Deployed with v0.32.3: production `39181219300`, Demo `39181207795`, site `39181221970`
- [x] Separate task: Tailwind CSS 4 migration, which clears the remaining seven advisories — done in v0.34.0

Task record: `.codex/tasks/toolchain-advisories-2026-10-18.md`

---

## ✅ Completed — Dependency and docs hygiene (v0.32.1, deployed with v0.32.3)

- [x] Fetch remote and record the baseline (`58ea539`; production, Demo, Admin and site at v0.32.0)
- [x] Upgrade Worker `hono` 4.12.32 → 4.13.13 from the official registry (CORS middleware ReDoS and related advisories)
- [x] Point the `jsqr` lockfile entry back to `registry.npmjs.org` (integrity matches the official tarball)
- [x] Sync the Quick Deploy `wrangler.jsonc` `LINKETRY_VERSION` (stuck at 0.31.0) and guard it in the one-click contract test
- [x] Correct production version stamps, ARCHITECTURE golden rules, KNOWN_ISSUES H2 and the PROGRESS status table
- [x] Synchronize v0.32.1 release metadata
- [x] Local verification of all three CI jobs: deployment 92, Demo API 6, site 10, Worker 151, Admin unit 73, Admin browser 41 (rerun after two load timeouts), production/Demo/Quick Deploy builds and Worker dry run
- [x] Commit (`00caf43` on local `main`)
- [x] Pushed with v0.32.2 and v0.32.3 (`9de314c`)
- [x] Deployed with v0.32.3: production `39181219300`, Demo `39181207795`, site `39181221970`
- [x] Separate task: dev/build-time advisories — the non-major fixes (wrangler/miniflare, nanoid, source-map-js) are done in v0.32.2; the Tailwind CSS 4 migration stays open there

Task record: `.codex/tasks/dependency-docs-hygiene-2026-10-18.md`

---

## Admin upgrades — batches 1–3 deployed (v0.31.8–v0.31.12), batch 4 design proposed

- [x] Split Simplified Chinese catalogs into an on-demand chunk and load stored locales before first render
- [x] Report a reload hint when the on-demand QR module cannot be fetched
- [x] Add production-build regression for Chinese first paint; full Admin unit and browser suites pass
- [x] Synchronize v0.31.8 release metadata
- [x] Commit/push `53c8067`; production `39011511790` and site `39011514606` succeeded
- [x] Fix the Demo build-test failure from run `39011483517` (v0.31.9)
- [x] Base v0.31.9 on fetched remote v0.31.8 (`53c8067` → `2e9f59f`)
- [x] Deploy v0.31.9: production `39012101980`, Demo `39012101897`, site `39012103848`; verify version/asset/auth parity
- [x] Re-review against remote `969c548`: fix blank Admin when the locale catalog request stalls (v0.31.10)
- [x] Deploy v0.31.10: production `39018888232`, Demo `39018879375`, site `39018890140`; verify version/asset/auth parity
- [x] Batch 2: split `Links.tsx` without behaviour changes (v0.31.11; 1282 → 507 lines, nine components, new dialog browser test)
- [x] Deploy v0.31.11: production `39021671862`, Demo `39021667389`, site `39021674098`; verify version/asset/auth parity
- [x] Batch 3: local page-by-page visual audit report (dark/light/mobile) — `.codex/tasks/admin-visual-audit-2026-10-17.md`; 100 captures, findings P1 (per-link Daily Clicks bars never render) to P3
- [x] v0.31.12: fix audit P1 chart, unlabelled selects, audit log scroll region, light-theme contrast, dev proxy; deployed (production `39044243842`, Demo `39044226848`, site `39044246580`)
- [x] Links table Actions clipping at 1440 px and mobile Links layout (collapsed filters, card default) — v0.32.3
- [x] Batch 4: branded QR design document — `.codex/tasks/branded-qr-design-2026-10-17.md` (decisions recorded 2026-10-17)
- [x] v0.31.13: QR quiet zone 2 → 4 modules (standalone patch)
- [x] v0.32.0: branded QR Phase 1 (style panel, D1 default style with 48 kB logo cap, PNG/SVG export, decode check)
- [ ] Branded QR Phase 2: Worker SVG endpoint for API tokens, PDF export
- [ ] Branded QR Phase 3: scan attribution (needs explicit redirect-path approval)

Task record: `.codex/tasks/admin-locale-split-2026-10-17.md`

---

## ✅ Completed — Admin UI/performance audit (v0.31.7, deployed)

- [x] Fetch and inspect remote main; fast-forward README-only upstream change
- [x] Fix pending confirmation dismissal and notification layout/contrast
- [x] Split QR generation out of the shared utility bundle and stabilize toast context
- [x] Synchronize release metadata and add focused browser regressions
- [x] Commit/push source 784691f; production 38927722943, Demo 38927721791 and site 38927729041 succeeded
- [x] Verify live health, Admin assets, site/llms version, production 401/404 and Demo write 403

Task record: `.codex/tasks/audit-ui-performance-2026-10-16.md`

---

## ✅ Completed — Audit Optimization (v0.31.6, deployed)

- [x] Fix same-second R2 backup object collisions
- [x] Apply consumer backpressure and cancellation to link/visit exports and backup streams
- [x] Rebuild renamed restore short URLs
- [x] Atomically update domain flags and the default-domain setting
- [x] Add behavioural regression coverage and synchronize release metadata
- [x] Commit and push source `98cfef7`; protected production `38419840592`, Demo `38419794782`, site `38419847844` succeeded
- [x] Verify live v0.31.6 health, Admin canonical assets, site/llms versions, production 401 and Demo write 403

Task record: `.codex/tasks/audit-optimization-2026-10-13.md`

---

## ✅ Completed — Residual Hardening (v0.31.5)

Shipped hardening items below are done. Remaining Pre-1.0 evidence bullets stay tracked under [Next](#-next--remaining-work-after-v0350-updated-2026-11-12).

- [x] Cap PBKDF2 iterations / hex size on the public password gate; reject hostile hashes on import/restore
- [x] Stream R2 backups with the same paged JSON as `/export/backup.json`
- [x] Share `toCacheEntry` across redirect, links, import, and restore
- [x] CSV formula guard for restore reports and bulk-UTM CSVs
- [x] Webhook URL egress check at save; integer/hex IPv4 egress tests
- [x] Admin `downloadFile` 401 + error body + long timeout; Settings nav ARIA
- [x] Log silent visit-accounting failures; OpenAPI version required at call site
- [x] Synchronize v0.31.5 release metadata
- [x] Deploy v0.31.5 via protected production (`35355841144`), Demo (`35355826954`), and project-site (`35355847328`) workflows
- [x] Verify v0.31.5 parity: `go.uukk.de`, `admin.uukk.de`, `demoapi.linketry.com`, and `linketry.com`

---

## ✅ Completed — Pre-1.0 Validation Evidence (post v0.31.4)

- [x] Repository audit fixes + release metadata (v0.31.4): streaming exports, CSV-injection guard, bounded metadata fetch, shared UA parsing, reserved-path source, atomic default domain, dead-code removal, KV/TTL doc accuracy
- [x] Deploy v0.31.4 via protected production (`33153940731`), Demo (`33153100735`), and project-site (`33153713263`) workflows
- [x] Verify v0.31.4 parity: `go.uukk.de`, `admin.uukk.de`, `linketry-admin.pages.dev`, `demoapi.linketry.com`, and `linketry.com`
- [x] Phase 0–5 deep optimization code + release metadata (v0.31.0)
- [x] Update GitHub release approval variables and deploy via protected production workflow (`31125426247`)
- [x] Deploy isolated Demo via protected Demo workflow (`31124712930`)
- [x] Verify production/Demo Worker health parity (`go.uukk.de` / `demoapi.linketry.com` → 0.31.2)
- [x] Hardening patch v0.31.1 (SSRF title/Shlink, unique clicks, Admin 401/storage, redirect-rule paging)
- [x] Align public deploy docs, Admin token help, site Unicode, and the AI deploy prompt (v0.31.2)
- [x] Deploy v0.31.2 via protected production (`32267662997`), Demo (`32267662969`), and project-site (`32267694633`) workflows; GitHub Release `v0.31.2`
- [x] Verify production online-upgrade gate: unauthenticated `/api/v1/system/upgrade` returns `401`; deploy prepared `LINKETRY_GITHUB_UPDATE_TOKEN`; Demo reports `not_configured`
- [x] Archive keyboard/axe AT evidence (`apps/admin/tests/at-audit.spec.ts`, v0.31.3)
- [x] Deploy v0.31.3 via protected production (`32271473486`), Demo (`32271473392`), and project-site (`32271481053`) workflows; GitHub Release `v0.31.3`
- [x] Enable GitHub private vulnerability reporting
- [ ] Complete screen-reader AT pass *(tracked in v0.31.5 in-progress)*
- [ ] Archive fresh-account Quick Deploy rehearsal evidence in PROGRESS *(tracked in v0.31.5 in-progress)*
- [ ] Optional: Demo R2 (`10042`) *(tracked in v0.31.5 in-progress)*
- [ ] Optional: remote-D1 scale evidence for public 1.0 *(tracked in v0.31.5 in-progress)*

Task records: `.codex/tasks/repo-audit-fixes-2026-08-28.md`, `.codex/tasks/deep-optimization-2026-08-07.md`, `.codex/tasks/docs-deploy-truth-2026-08-19.md`, `.codex/tasks/at-audit-2026-08-19.md`

---

## ✅ Completed — Online Upgrade Target And State Isolation (v0.30.7)

- [x] Bind the Admin-confirmed version to the configured GitHub branch release before dispatch
- [x] Resolve the exact target commit and pass release/commit expectations into the protected workflow
- [x] Reject branch movement or mismatched workflow inputs before any Cloudflare write
- [x] Require `expectedVersion` in the Worker route, Admin API client, and OpenAPI contract
- [x] Add synchronous operation locking and generation checks around Admin upgrade polling
- [x] Close mobile navigation before opening the version center and restore focus deterministically
- [x] Cover duplicate confirmation, request payload, mobile modal ownership, Tab trapping, and focus restoration
- [x] Synchronize v0.30.7 workspace versions, runtime examples, CI fallbacks, CHANGELOG, PROGRESS, and task records
- [x] Complete the full affected regression suite
- [ ] Update GitHub release approval variables and deploy through the protected production workflow *(superseded by 0.31.0 ship task)*
- [ ] Verify production Worker/Admin parity, canonical assets, and authenticated online-upgrade capability *(superseded by 0.31.0 ship task)*

Task record: `.codex/tasks/online-upgrade-target-binding-2026-08-06.md`

---

## ✅ Completed — Unified Version Center And Production Readiness (v0.30.6)

- [x] 同步并确认本地 `main` 与远程 `origin/main` 一致
- [x] 从 GitHub Actions 日志复现 v0.30.2 部署预检失败
- [x] 让 Demo/Admin parity 从根 `package.json` 读取版本，避免发布版本硬编码漂移
- [x] 修复侧栏在生产 capability 加载期间误报升级状态不可用的竞态
- [x] 覆盖 `everett7623/Linketry` `main` capability 延迟返回的浏览器回归
- [x] 同步 v0.30.3 release metadata 并发布生产 Worker/Admin
- [x] 确认 run `30783158533` 仅因自定义域名边缘缓存错误的 SPA fallback HTML 而在 readiness 失败
- [x] 改为先严格验证 `pages.dev` 源站，再验证生产自定义域名
- [x] 保留 canonical URL、目标版本和 JS/CSS MIME 校验，不使用 cache bypass
- [x] 同步 v0.30.4 release metadata
- [x] 完成 v0.30.4 本地 release regression
- [x] 确认 run `30784249554` 的 `pages.dev` 已立即就绪，但自定义域名的另一边缘仍缓存 fallback HTML
- [x] 为自定义域名每次源站重试使用独立 query cache key，避免污染 canonical asset
- [x] 保留最终无 query canonical URL、目标版本和 JS/CSS MIME 严格验证
- [x] 同步 v0.30.5 release metadata
- [x] 完成 v0.30.5 本地 release regression
- [x] 将在线升级 capability、确认、执行、错误和刷新反馈提升为共享 Admin 状态
- [x] 用统一版本中心替代侧栏 DOM 查询桥接和分散的升级操作组件
- [x] 增加桌面、移动端、capability 延迟、升级进度和自动刷新浏览器回归
- [x] 同步 v0.30.6 release metadata、部署示例、CHANGELOG、PROGRESS 和任务记录
- [x] 完成 v0.30.6 全量本地 release regression
- [x] 核对 React Router RSC advisory；当前 Vite SPA 不使用受影响的 unstable RSC APIs，等待非破坏性上游修复
- [x] 通过受保护工作流 `30801291225` 部署生产，并确认安全门禁、迁移、Worker/Admin 发布和双域 readiness 全部通过
- [x] 验证生产 Worker、Admin 文档和 canonical JS/CSS 静态资产均为 v0.30.6
- [x] 确认线上受保护 system capability 路由未授权返回 `401`，且生产部署保留已配置的在线升级 GitHub secret
- [x] 将 GitHub 发布审批变量同步至 `0.30.6`、提交 `6a7d3ba64c6e0d594fe3764b785852931516fd30` 和已复核迁移摘要

Task record: `.codex/tasks/online-upgrade-readiness-state-2026-07-21.md`

---

## ✅ Completed — Performance Optimization And Security Hardening (v0.30.0)

- [x] 新增 D1 性能索引（`migrations/0003_performance_indexes.sql`）
- [x] 实现 KV 缓存过期感知 TTL 和键格式安全校验（`apps/worker/src/cache/index.ts`）
- [x] 添加缓存预热功能（`apps/worker/src/cache/warmup.ts`）
- [x] 新增性能监控系统（`apps/worker/src/utils/metrics.ts`）
- [x] ~~实现批量操作工具（`apps/worker/src/db/batch.ts`）~~ — 该通用模块从未被路由引用，v0.31.4 已删除；批量写入实际通过 `createLinksBatch` 和 `env.DB.batch()` 完成
- [x] Admin 路由预加载 + Vite 代码分割（`apps/admin/src/App.tsx`，`vite.config.ts`）
- [x] 修复 deploy.sh 命令注入漏洞；修复 vite.config 依赖配置问题
- [x] 新增 `docs/QUICK_START.md`（小白三步一键部署指南）
- [x] 新增 `docs/TROUBLESHOOTING.md`、`docs/CONTRIBUTING.md`、`docs/PERFORMANCE.md`
- [x] 版本化为 v0.30.0，同步所有版本文件

---

## ✅ Completed - Upgrade Completion Feedback Deduplication (v0.29.20)

- [x] Keep completed upgrade status in the existing sidebar version center
- [x] Remove the duplicate page-level completion notice after the target build loads
- [x] Clear persisted and inferred completed feedback without a transient success banner
- [x] Preserve stale-build automatic and manual refresh guidance
- [x] Add focused browser regression coverage and synchronize release metadata

Task record: `.codex/tasks/release-hardening-2026-07-29.md`

---

## ✅ Completed - Local Release Hardening (v0.29.19)

- [x] Reproduce the dependency-audit and default parallel Admin browser failures from the v0.29.18 release baseline
- [x] Pin Node.js 24 for Cloudflare and local builds
- [x] Upgrade Wrangler, Miniflare/Sharp, PostCSS, and React Router to the maintained compatible versions
- [x] Remove the unused, unconfigured ESLint dependency
- [x] Rebuild `package-lock.json` from the official npm registry with integrity metadata
- [x] Stabilize concurrent lazy-route checks without changing Admin behavior
- [x] Pass the Admin production build and default eight-worker 25-test browser suite
- [x] Complete the full deployment, Worker, Admin, Demo API, and site release regression
- [ ] Rehearse Quick Deploy in a fresh Cloudflare account before beginner-stable publication
- [ ] Enable GitHub private vulnerability reporting before public 1.0

Task record: `.codex/tasks/release-hardening-2026-07-29.md`

---

## ✅ Completed - Production Upgrade Version Synchronization (v0.29.18)

- [x] Reproduce the production Worker and Admin remaining on v0.29.13
- [x] Inspect failed push and manual GitHub production deployments
- [x] Identify the migration gate selecting the root Quick Deploy template D1 binding
- [x] Confirm the explicit production Worker config reads the real D1 migration inventory
- [x] Fix production and official Demo migration gate config selection
- [x] Confirm the v0.29.16 gate passes and the official Demo deploys successfully
- [x] Fix production migration application and Worker publication to use the same explicit config
- [x] Verify production Worker/Admin and official Demo are live on v0.29.17
- [x] Extend Admin Pages readiness verification to cover observed six-minute propagation
- [x] Add regression coverage and synchronize v0.29.18 release metadata
- [x] Run the full affected regression suite
- [x] Deploy v0.29.18 through the reviewed production workflow and verify green workflow plus Worker/Admin parity

Task record: `.codex/tasks/production-upgrade-version-sync-2026-07-28.md`

---

## ✅ Completed - Cloudflare Auto-Provisioning Correction (v0.29.15)

- [x] Verify the public v0.29.14 Wrangler and environment files
- [x] Reproduce Wrangler rejecting empty D1/KV resource IDs
- [x] Confirm the current official automatic-provisioning contract
- [x] Replace empty IDs with valid non-account template defaults for Cloudflare automatic provisioning
- [x] Force Quick Deploy and reviewed production Admin builds to disable Demo mode
- [x] Restrict automatic Demo synchronization to the official upstream repository
- [x] Add a manual, exact-commit GitHub Actions path that deploys only `linketry-site`
- [x] Remove the duplicate project-site write from the reviewed production workflow
- [x] Add read-only pull-request CI with no deployment credentials or Cloudflare writes
- [x] Add regression coverage and synchronize v0.29.15 release metadata
- [x] Validate configuration, complete tests/builds, production/Demo isolation probes, and Wrangler dry-run
- [x] Push `codex/linketry-0.29.15-release`, open Draft PR #13, and pass all three read-only PR CI jobs
- [x] Merge source and pass PR validation; the production gate failure is repaired in v0.29.16, while the empty-account Quick Deploy rehearsal remains a release-operations follow-up

Task record: `.codex/tasks/cloudflare-autoprovisioning-correction-2026-07-25.md`

---

## ✅ Completed - Production-Only Cloudflare Quick Deploy (v0.29.14)

- [x] Synchronize local `main` with remote and reconstruct the v0.29.13 release breakpoint
- [x] Confirm Cloudflare Deploy Button was scanning Demo variables from the root environment example
- [x] Add a production-only Worker/D1/KV deployment profile with bundled `/admin/`
- [x] Remove Demo variables from Cloudflare-scanned environment examples
- [x] Preserve the reviewed Worker + Pages workflow and official isolated Demo workflow
- [x] Add grounded GEO facts, JSON-LD, `llms.txt`, sitemap metadata, and AI-aware crawler directives
- [x] Complete deployment, Worker, Admin, site, build, browser, and local Wrangler dry-run regression without external writes

Task record: `.codex/tasks/cloudflare-production-quick-deploy-2026-07-25.md`

---

## ✅ Completed - Public Site Language Icon (v0.29.13, superseded by v0.29.14)

- [x] Verify the v0.29.12 production, Demo, and public-site release baseline
- [x] Replace visible locale text and chevron with a compact translation icon
- [x] Preserve dynamic localized accessible names and existing menu interaction
- [x] Repair translated eyebrow labels that overlapped homepage and deployment headings
- [x] Verify desktop/mobile icon sizing, menu anchoring, and overflow behavior
- [x] Check all 10 eyebrow/heading pairs in English and Simplified Chinese with no runtime errors
- [x] Carry affected coverage into the v0.29.14 full local regression; no standalone v0.29.13 publication was made

Task record: `.codex/tasks/site-language-icon-2026-07-24.md`

---

## ✅ Completed - Public Site Visual And Language Navigation (v0.29.12)

- [x] Review the live site, supplied screenshots, frontend guidance, and current release state
- [x] Refine the public visual hierarchy and remove decorative hero glow/gradient treatment
- [x] Replace the native locale selector with a responsive keyboard-accessible language menu
- [x] Reduce primary-navigation GitHub controls to an accessible icon-only action
- [x] Run project-site tests/build and local desktop/mobile browser verification
- [x] Complete full Worker, deployment, Demo API, Admin, project-site, type-check, and build regression
- [x] Commit and push `f32e86e`; production workflow `30075595234` and Demo workflow `30072730389` passed

Task record: `.codex/tasks/site-visual-navigation-2026-07-24.md`

---

## ✅ Completed - Sidebar Version Center (v0.29.11, shipped in v0.29.12)

- [x] Audit the current Linketry Admin shell and the supplied Sub2API reference states
- [x] Add a compact sidebar version trigger and contextual release-status panel
- [x] Reuse the protected online-upgrade action and retain the existing top-level fallback
- [x] Run Admin browser coverage, responsive screenshots, and full affected regression
- [x] Push `main`; Demo workflow `30068332458` completed successfully
- [x] Production approval was updated and the feature shipped through successful v0.29.12 workflow `30075595234`

Task record: `.codex/tasks/sidebar-update-center-2026-07-23.md`

---

## ✅ Completed - Documentation Reconciliation And Mainstream Tool Gap Audit (v0.29.10)

- [x] Verify the remote `main` commit, production/Demo workflows, and public v0.29.9 runtime
- [x] Reconcile release documentation, V7 status, version examples, and maintenance metadata
- [x] Compare official Bitly, Short.io, Dub, Rebrandly, and Shlink capability documentation
- [x] Add bounded URL semantics, deep-linking, and QR branding priorities without expanding current scope
- [x] Push `main`; isolated Demo run `29982497745` passed and public production/Demo endpoints report v0.29.10

Task record: `.codex/tasks/documentation-reconciliation-market-gap-audit-2026-07-23.md`

---

## ✅ Completed - Deployment Configuration Script Size Refactor (v0.29.9)

- [x] Read the complete bootstrap/configuration scripts, tests, callers, and source-size inventory
- [x] Split CLI/report/input responsibilities while preserving public exports and CLI behavior
- [x] Complete release metadata and full regression
- [x] Push `main` and verify production workflow `29898513486` plus isolated Demo workflow `29898513182`

Task record: `.codex/tasks/deployment-script-size-refactor-2026-07-22.md`

---

## ✅ Completed - GitHub Variable Inventory Cleanup (v0.29.9)

- [x] Inventory repository and `linketry-demo` environment variables against every workflow and gate
- [x] Classify canonical, conditional, default-backed, legacy, and unused values
- [x] Stop fresh-install helpers from generating ignored version and duplicate short-domain variables
- [x] Keep production approvals, Cloudflare bindings, and Demo isolation inputs unchanged
- [x] Complete full regression and remove the reviewed remote variables
- [x] Verify the reduced inventories and finalize the task record

Task record: `.codex/tasks/github-variables-cleanup-2026-07-22.md`

---

## ✅ Completed - Public Deployment Page And Localization (v0.29.7)

- [x] Read the live site, deployment documentation, bootstrap behavior, and Cloudflare launch boundary
- [x] Add a dedicated `/deploy/` route with Cloudflare Quick Deploy and reviewed repository workflow paths
- [x] Add English-default and Simplified-Chinese public-site localization with future locale registration
- [x] Replace the ambiguous GitHub icon with a recognizable labeled identifier
- [x] Complete release metadata, full site regression, and desktop/mobile verification record

Task record: `.codex/tasks/site-deploy-localization-2026-07-22.md`

---

## Completed - Beginner-Friendly Site Deployment (v0.29.6)

- [x] Review the current Linketry project site and the EdgeEver reference structure
- [x] Keep the Linketry identity while surfacing Demo, AI deployment, and GitHub actions
- [x] Add beginner-recommended AI-assisted deployment with a safe copyable prompt
- [x] Add the maintained guarded command-line path and honest prerequisites
- [x] Add accessible copy feedback, responsive styles, and site contract coverage
- [x] Replace the primary-navigation GitHub text control with an accessible icon
- [x] Complete regression and synchronize v0.29.6 release metadata

Task record: `.codex/tasks/site-beginner-deployment-2026-07-22.md`

---

## Completed - Admin Hashed Cache Readiness (v0.29.5)

- [x] Deploy v0.29.4 and verify production and Demo authenticated Overview rendering
- [x] Capture the production readiness false positive after all Cloudflare uploads succeeded
- [x] Require canonical Vite content-hashed JavaScript and CSS paths
- [x] Permit long-lived caching for canonical content-hashed assets
- [x] Reject query/fragment identities and non-hashed entry paths
- [x] Complete regression and synchronize v0.29.5 release metadata
- [x] Deploy v0.29.5 and verify production run `29886864268` and Demo run `29886793473`

Task record: `.codex/tasks/admin-hashed-cache-readiness-2026-07-22.md`

---

## Completed - Admin Module Identity Recovery (v0.29.4)

- [x] Reproduce the production and Demo blank page after authentication
- [x] Capture React error 321 and the versioned/unversioned entry module pair
- [x] Remove post-build query cache keys from initial Admin assets
- [x] Reject query/fragment identities and non-canonical initial assets in build/live checks
- [x] Add production-build browser smoke coverage to both deployment tracks
- [x] Add a localized root render fallback
- [x] Complete full regression and synchronize v0.29.4 release metadata
- [x] Deploy v0.29.4 and verify production and Demo Overview rendering

Task record: `.codex/tasks/admin-module-identity-recovery-2026-07-22.md`

---

## Completed - Production Admin Cache Recovery (v0.29.3, superseded)

- [x] Reproduce the empty production Admin and isolate HTML, canonical asset, MIME, cache, and Pages-origin behavior
- [x] Stop bypassing the user-facing asset cache key during deployment readiness checks
- [x] Prefer DNS-only Pages Admin CNAMEs and require release-keyed executable Admin assets
- [x] Preserve Admin security headers while moving the pre-paint theme initializer to a CSP-compatible external script
- [x] Keep the isolated Demo Worker on `workers.dev` and remove a branded redirect hostname from the public 1.0 gates
- [x] Add release-version cache keys to the Admin entry JavaScript and CSS assets
- [x] Allow the production workflow to reuse the configured Cloudflare API token for DNS convergence when the dedicated DNS token is absent
- [x] Verify production v0.29.2 renders through `admin.uukk.de` with versioned JS/CSS assets
- [x] Treat a missing Zone DNS scope on the main-token fallback as an actionable warning while retaining strict dedicated-token behavior
- [x] Deploy v0.29.3 and transfer the discovered module-identity regression to the v0.29.4 recovery task

Task record: `.codex/tasks/production-admin-cache-recovery-2026-07-21.md`

---

## Completed - Post-Deployment Status Reconciliation (v0.29.1)

- [x] Verify repository, Demo, and production versions against live endpoints and GitHub workflow state
- [x] Record that Demo core parity passes while optional R2 bucket bindings remain unset
- [x] Confirm update discovery reads the configured repository branch instead of requiring a GitHub Release or tag
- [x] Reconcile V7, Pre-1.0, Demo, production, and upgrade status across public planning documents
- [x] Synchronize v0.29.1 release metadata and run the release/document verification gates

Task record: `.codex/tasks/post-deployment-status-reconciliation-2026-07-21.md`

---

## ✅ Completed - Online Upgrade Readiness State (v0.28.8)

- [x] Capture the production workflow, Worker, Admin HTML, and asset MIME evidence
- [x] Require Worker and Admin asset readiness before automatic reload
- [x] Recover polling immediately after tab focus, visibility, or network restoration
- [x] Cover the real no-run-ID dispatch path and delayed Pages propagation
- [x] Synchronize v0.28.8 metadata, complete regression, and deploy the isolated Demo through workflow `29817579157`

Task record: `.codex/tasks/online-upgrade-readiness-state-2026-07-21.md`

---

## ✅ Completed - Analytics Comparison And Heatmap (v0.28.7)

- [x] Add an immediately preceding equal-length comparison period
- [x] Add a browser-local 7 x 24 activity heatmap
- [x] Add comparison metrics and a previous-period trend overlay
- [x] Add fixed-query scale, export, responsive, and accessibility coverage
- [x] Complete isolated Demo deployment and verification through workflow `29806272912`

Task record: `.codex/tasks/analytics-comparison-heatmap-2026-07-21.md`

---

## ✅ Completed - Analytics Visual Depth (v0.28.6)

- [x] Correct Overview and Analytics local-day boundaries
- [x] Add zero-filled multi-series daily analytics and bounded geography aggregation
- [x] Add line, area, stacked-bar, world-map, device, and browser views
- [x] Add focused Worker, scale, Admin, responsive, and accessibility coverage
- [x] Complete release metadata and full regression

Task record: `.codex/tasks/analytics-visual-depth-2026-07-21.md`

---

## ✅ Completed - Admin Deployment Readiness (v0.28.5)

- [x] Capture the production blank-page DOM, HTML, asset MIME, and deployment evidence
- [x] Verify the configured Admin origin advertises the target release
- [x] Verify initial JavaScript and CSS assets before completing the deployment run
- [x] Retry transient Pages propagation mismatches without exposing credentials
- [x] Add regression coverage and synchronize release metadata

Task record: `.codex/tasks/admin-deployment-readiness-2026-07-21.md`

---

## ✅ Completed - Asynchronous Signed Click Webhook (v0.28.4)

- [x] Add an opt-in `link.clicked` event without enabling it by default
- [x] Deliver only after core visit accounting in Queue/`waitUntil()` post-processing
- [x] Minimize the payload and exclude visitor identifiers and destination URLs
- [x] Add bounded transient retries with stable event identity and signing
- [x] Add focused coverage and synchronize release metadata

Task record: `.codex/tasks/asynchronous-click-webhook-2026-07-21.md`

---

## ✅ Completed - Demo Sync, Upgrade Feedback, And Global Distribution (v0.29.0)

- [x] Restrict automatic Demo synchronization to isolated pushes from `main`
- [x] Keep Demo-only release pushes out of the production deployment job
- [x] Accelerate online-upgrade polling and make completion feedback immediate and persistent
- [x] Keep self-hosted production upgrades bound to each instance owner's repository and branch
- [x] Expand the world traffic map to ten intensity colors, per-link countries to ten categorical colors, and Demo data to ten countries
- [x] Complete full regression, responsive visual QA, release metadata, and security audit

Task record: `.codex/tasks/demo-sync-upgrade-feedback-global-distribution-2026-07-21.md`

---

## ✅ Completed - Support And Compatibility Policy (v0.28.3)

- [x] Add private vulnerability-reporting guidance
- [x] Define pre-1.0 compatibility and supported toolchain boundaries
- [x] Define backup, upgrade, and minimum rollback expectations
- [x] Add an automated documentation contract test
- [x] Link public documentation and complete release verification

Task record: `.codex/tasks/support-compatibility-policy-2026-07-21.md`

---

## ✅ Completed - Data Scale Contract (v0.28.2)

- [x] Stabilize Links and Audit pagination with deterministic ID tie-breakers
- [x] Normalize malformed page and page-size inputs through one bounded policy
- [x] Add representative SQLite fixtures and response-time budgets
- [x] Run the complete regression and synchronize release metadata

Task record: `.codex/tasks/data-scale-contract-2026-07-21.md`

---

## External Prerequisites

- [ ] Activate/configure optional R2 bindings in the isolated Demo account
- [ ] Enable GitHub private vulnerability reporting before the public 1.0 launch (read-only API check on 2026-07-21 returned `enabled: false`)
- [x] Configure the fine-grained `LINKETRY_GITHUB_UPDATE_TOKEN` for one-click upgrades

---

## ✅ Completed - Import Operating Envelope (v0.28.1)

- [x] Define one shared 10 MiB UTF-8 content limit and 50,000-item normalization limit
- [x] Enforce content limits before preview parsing, confirm job creation, and Shlink API export responses
- [x] Make Shlink API pulls over the lower 5,000-item/100-page boundary fail explicitly instead of silently truncating
- [x] Fail asynchronous jobs before D1 writes when normalized item count exceeds the limit
- [x] Display the limit in Admin, reject oversized files before reading, and clear stale import state
- [x] Add localized errors plus UTF-8 boundary and browser regressions
- [x] Preserve redirect, analytics, D1/KV, migration, production, and Demo boundaries

Task record: `.codex/tasks/import-operating-envelope-2026-07-21.md`

---

## ✅ Completed - Mainstream File Import Adapters (v0.28.0)

- [x] Verify the current official Bitly, Short.io, and Rebrandly export/API contracts
- [x] Add representative redacted Bitly and Short.io CSV contract fixtures with reserved example data
- [x] Add fixture-backed Bitly CSV detection, normalization, preview, and confirm-policy coverage
- [x] Add fixture-backed Short.io CSV detection, normalization, preview, and confirm-policy coverage
- [x] Preserve source slugs, short domains, titles, tags, click totals, timestamps, expiry, and verified status fields when supplied
- [x] Keep default conflicts on `skip` and cover `rename`, explicit `overwrite`, invalid rows, and downloadable failure-report behavior
- [x] Add conservative source auto-detection and explicit Admin source choices without claiming unrelated Generic files
- [x] Keep Rebrandly JSON/API as phase 2 until a real redacted payload and cursor pagination are confirmed
- [x] Keep Kutt, TinyURL, BL.INK, and Cuttly behind Generic import until their current export contracts are fixture-backed
- [x] Preserve redirects, asynchronous analytics, D1/KV ownership, migrations, secrets, and production data

Task record: `.codex/tasks/mainstream-import-adapters-2026-07-20.md`

---

## ✅ Completed - Online Upgrade Bootstrap Continuity (v0.27.7)

- [x] Capture production run `29728335970`, deployment `5518928695`, Worker/Admin v0.27.6, and source/target code evidence
- [x] Detect a just-loaded target build when the source build predates session feedback
- [x] Require an actual reload and fresh exact target cache for the one-time bootstrap fallback
- [x] Keep explicit upgrade feedback primary and avoid duplicate polling or refresh loops
- [x] Preserve normal navigation, fresh installs, unchanged builds, and manual update checks
- [x] Add unit and real-browser coverage for the first-transition boundary
- [x] Synchronize v0.27.7 release metadata, deployment guidance, progress, task, and comprehensive development documentation
- [x] Pass 58 Admin unit, 25 Admin browser, 84 Worker, 64 deployment, 6 Demo API, and 4 project-site tests plus affected builds
- [x] Publish v0.27.7 to `main` with `[skip ci]` while production remains on v0.27.6 for the owner-controlled upgrade test

---

## ✅ Completed - Online Upgrade Refresh Feedback (v0.27.6)

- [x] Preserve the successful deployment target across same-tab Admin refreshes
- [x] Show waiting-for-propagation, one bounded follow-up refresh, and upgrade-complete feedback
- [x] Prevent stale Pages assets from offering a duplicate online-upgrade action
- [x] Add an explicit manual refresh action after the bounded retry
- [x] Add unit and real-browser regressions for stale and current post-refresh builds
- [x] Record production run `29725992523`, deployment `5518487300`, and the refresh-state root cause
- [x] Synchronize v0.27.6 package, runtime, workflow, example, changelog, progress, task, deployment, and comprehensive development documentation
- [x] Pass 54 Admin unit, 24 Admin browser, 84 Worker, 64 deployment, 6 Demo API, and 4 project-site tests plus affected builds

---

## ✅ Completed - Online Upgrade Health CORS (v0.27.5)

- [x] Add credential-free GET/OPTIONS CORS support to the public `/health` runtime-version endpoint
- [x] Separate runtime-version verification failure from deployment failure and workflow-timeout messaging
- [x] Add Worker, Admin unit, and browser regressions for successful deployment plus cross-origin verification
- [x] Record workflow run `29723961805`, production deployment `5518104020`, and live v0.27.4 evidence
- [x] Synchronize v0.27.5 package, runtime, workflow, example, changelog, progress, task, and deployment documentation
- [x] Pass 50 Admin unit, 22 Admin browser, 84 Worker, 64 deployment, 6 Demo API, and 4 project-site tests plus affected builds
- [x] Publish v0.27.5 to `main` with `[skip ci]` while production remains on v0.27.4 for the owner-controlled upgrade test

---

## ✅ Completed - Online Upgrade Auto Reload (v0.27.4)

- [x] Confirm workflow run `29718967204`, deployment `5517191479`, and production Worker/Admin v0.27.3 state
- [x] Preserve exact runtime-version verification and fast success reload
- [x] Add a bounded 10-second finalizing reload fallback for stale old pages
- [x] Add a real-browser regression for successful workflow plus stale runtime polling
- [x] Move version and update status below the Sidebar Logo while keeping the footer focused on preferences and logout
- [x] Add expanded, collapsed, and mobile Sidebar placement assertions
- [x] Synchronize v0.27.4 package, runtime, workflow, example, changelog, progress, task, and deployment documentation
- [x] Pass 48 Admin unit, 21 Admin browser, 82 Worker, 64 deployment, 6 Demo API, and 4 project-site tests plus affected builds
- [x] Publish v0.27.4 to `main` with `[skip ci]` while production remains on v0.27.3 for the owner-controlled upgrade test

---

## ✅ Completed - Sidebar Footer And Production Deployment Tracking (v0.27.3)

- [x] Move interface mode, language, theme, and owner-support controls from the desktop content toolbar to the Sidebar footer
- [x] Restore the three-icon utility row and separate interface-mode status presentation
- [x] Preserve expanded, collapsed, mobile, version/update, logout, and Demo read-only behavior
- [x] Diagnose online-upgrade run `29717446925` as a successful production deployment whose workflow lacked a GitHub environment binding
- [x] Bind the production deploy job to `production` without changing repository secrets, Cloudflare resources, or release gates
- [x] Add workflow-contract and operator-documentation coverage for the production environment
- [x] Pass 48 Admin unit, 20 Admin browser, 82 Worker, 64 deployment, 6 Demo API, and 4 project-site tests plus affected builds
- [x] Synchronize v0.27.3 package, runtime, workflow fallback, example, changelog, progress, roadmap, and task metadata
- [x] Publish v0.27.3 to `main` with `[skip ci]` so production remains on v0.27.2 for the owner-controlled online-upgrade test

---

## ✅ Completed - Online Upgrade Credential And Discovery Validation (v0.27.2)

- [x] Configure the repository-scoped `LINKETRY_GITHUB_UPDATE_TOKEN` with Actions read and write only
- [x] Redeploy production v0.27.1 and confirm workflow run `29715930612` copies the token into the Worker secret store
- [x] Pass 82 Worker, 64 deployment, 48 Admin unit, 6 Demo API, and 4 project-site tests plus all affected builds
- [x] Publish v0.27.2 to `main` with `[skip ci]` while production remains on v0.27.1
- [x] Confirm the authenticated production Admin detects v0.27.2 and exposes the online-upgrade action
- [x] Leave the final upgrade confirmation to the repository owner

---

## ✅ Completed - Beginner Deployment Automation (v0.27.8)

- [x] Add idempotent dry-run/apply GitHub repository configuration with exact confirmation and repository verification
- [x] Configure the account secret through standard input and derive all required variables from bootstrap and clean Git metadata
- [x] Create a missing Admin Pages project only after the production deployment safety gate
- [x] Deploy generated/configured Worker secrets alongside the first Worker deployment instead of requiring Worker pre-creation
- [x] Fail closed when Pages inventory cannot be parsed safely
- [x] Add a protected manual-only online-upgrade secret sync that cannot deploy code or run migrations
- [x] Rewrite the beginner path, Cloudflare permission list, first-login step, Pages URL, and optional KV/R2/Queue boundaries
- [x] Pass 72 deployment contract tests and formatting checks
- [x] Publish v0.27.8 to `main` with `[skip ci]` while production Worker/Admin remain on v0.27.7
- [x] Preserve redirect stability, asynchronous analytics, migrations, D1/KV ownership, production data, and Demo isolation

---

## ✅ Completed - Accessibility And Fresh-account UX (v0.27.1)

- [x] Add automated Axe checks for all core Admin routes, conversion controls, dialogs, themes, and the mobile drawer
- [x] Trap and restore keyboard focus in shared modals and mobile navigation while preserving Escape dismissal
- [x] Associate form hints/errors, expose invalid and busy state, and label icon/filter/template controls in English and Chinese
- [x] Honor reduced-motion preferences and correct tested dark/light muted-text and primary-action contrast
- [x] Upgrade Admin/site Vite to 6.4.3 and confirm zero known full-tree npm vulnerabilities
- [x] Publish one fresh-account checklist for scoped Cloudflare credentials, bootstrap, GitHub environments, DNS, R2, first use, upgrade, and rollback
- [x] Add a deployment-document contract test for repository scoping, DNS-only CNAMEs, and both optional R2 bindings
- [x] Pass 64 deployment, 82 Worker, 48 Admin unit, 20 Admin browser, 6 Demo API, and 4 site tests plus all builds
- [x] Deploy production run `29692860714` and isolated Demo run `29692906598`
- [x] Verify three health origins, two Admin version assets, the project-site links, production `401`, and Demo write `403`
- [x] Preserve redirect stability, asynchronous analytics, migrations, D1/KV ownership, production data, and Demo isolation

---

## ✅ Completed - Product Quality And Conversion UX (v0.27.0)

- [x] Audit all maintained roadmap/gap documents and key Admin routes
- [x] Verify production/Demo layouts at 1440x900 and 390x844 without horizontal overflow
- [x] Move fourteen attribution filters behind a saved-view-aware Advanced control
- [x] Fix Reset so it responds to unapplied draft filters
- [x] Add aggregate and per-link Conversion Overview with human clicks, events, Event Rate, goals, and values
- [x] Keep unlike currencies separate in API responses, Admin presentation, and CSV exports
- [x] Add a rolling-deployment fallback when the new currency summary field is absent
- [x] Split authenticated Admin pages into route-level chunks and reduce the entry bundle by about 48%
- [x] Record pre-1.0, core, optional, and deliberate non-goal product gaps
- [x] Confirm zero known production dependency vulnerabilities through the official npm registry
- [x] Pass 63 deployment, 82 Worker, 48 Admin unit, 20 Admin browser, 6 Demo API, and 4 site tests plus all builds
- [x] Deploy production run `29688775610` and isolated Demo run `29688826084`
- [x] Verify both health endpoints and both Admin assets report v0.27.0
- [x] Preserve redirect stability, asynchronous analytics, migrations, D1/KV ownership, and Demo isolation

---

## ✅ Completed - Sidebar Version And Update Status (v0.26.7)

- [x] Remove the version text from the Logo row and the duplicate top-right update control
- [x] Add one bottom-left version/update control for expanded, collapsed, and mobile navigation
- [x] Preserve the automatic check on Admin open and 15-minute visible-session refresh
- [x] Keep available-version status visible after the release banner is dismissed
- [x] Recheck GitHub and resurface the release action when the footer control is clicked
- [x] Add update-notification, toolbar, desktop, collapsed, and mobile regression coverage
- [x] Verify the local Admin at 1440x900 and 390x844 without horizontal overflow
- [x] Preserve explicit upgrade confirmation, protected credentials, redirect behavior, and Demo isolation
- [x] Deploy Demo run `29655669311` and production run `29655669485`
- [x] Verify both health endpoints and both Admin assets report v0.26.7

---

## ✅ Completed - Demo Gateway Repeat Deployment (v0.26.6)

- [x] Diagnose failed cutover run `29646559998` before any Cloudflare runtime write
- [x] Accept Wrangler 4.111's `Project Name` field when inventorying Pages projects
- [x] Preserve the fail-closed deployment ordering and existing Demo resource names
- [x] Add a workflow contract assertion for repeat-project discovery
- [x] Deploy Demo run `29647646987` and production run `29647646808`
- [x] Verify the branded API, compiled Admin origin, 18 read APIs, `403` write boundary, and production/Demo version parity

---

## ✅ Completed - Branded Demo API Gateway (v0.26.5)

- [x] Keep `linketry.com` as the project/Demo namespace while production remains on `admin.uukk.de` and `go.uukk.de`
- [x] Add a Demo-account Pages Function with a Service Binding to `linketry-demo-worker`
- [x] Proxy only `/health` and `/api/*` and fail closed when the binding is unavailable
- [x] Separate the public Demo API URL from the `workers.dev` origin/fallback in deployment preflight
- [x] Guard API Pages project creation, deployment ordering, and custom-domain registration
- [x] Preserve isolated D1/KV/Queue/R2 ownership and avoid redirect-path changes
- [x] Pass gateway, deployment-policy, Wrangler compile, and release-metadata checks

---

## ✅ Completed - Release Readiness Diagnostics (v0.26.4)

- [x] Share one update result across the toolbar, update banner, and Settings page
- [x] Preserve the actual successful check timestamp and surface optional check failures
- [x] Show installed and latest GitHub versions in Settings
- [x] Show one-click, manual, invalid, and unavailable upgrade capability states
- [x] Refresh GitHub metadata and Worker upgrade readiness together on demand
- [x] Keep all credential values protected and preserve existing deployment gates
- [x] Pass deployment, Worker, Admin, site, type-check, browser, and build regression
- [x] Deploy and verify isolated Demo run `29636513938` on v0.26.4
- [x] Deploy production run `29636582863` and verify production/Demo version parity

---

## ✅ Completed - Brand Cache And Update Discovery (v0.26.3)

- [x] Verify the production Admin Logo content matches the canonical project Logo
- [x] Version BrandMark and Admin browser favicon URLs to prevent stale asset reuse
- [x] Reduce the GitHub version cache from six hours to 15 minutes
- [x] Poll for releases in visible long-running Admin sessions
- [x] Add desktop/mobile manual check controls that bypass cached results
- [x] Resurface a dismissed release when the operator explicitly checks again
- [x] Distinguish automatic Online upgrade from the manual Open deployment fallback
- [x] Keep GitHub metadata checks anonymous and preserve redirect/data behavior
- [x] Deploy and verify isolated Demo run `29634990846` on v0.26.3
- [x] Deploy production run `29635088591` and verify production/Demo version parity

---

## ✅ Completed - GitHub Actions Node.js 24 Runtime (v0.26.2)

- [x] Upgrade production and isolated Demo workflows from `actions/checkout@v4` to `@v6`
- [x] Upgrade both workflows from `actions/setup-node@v4` to `@v6`
- [x] Preserve explicit Node.js 24 and npm cache configuration
- [x] Add workflow policy assertions that prevent a regression to the deprecated Node.js 20 actions
- [x] Preserve deployment permissions, safety gates, Cloudflare write ordering, and runtime behavior
- [x] Live-verify both v6 actions without deprecation annotations in isolated Demo run `29604677229`
- [x] Deploy production run `29625316532` and verify production/Demo Worker/Admin version parity on v0.26.2
- [x] Confirm production Queue/R2 bindings and production/Demo authentication boundaries remain intact

---

## ✅ Completed - Optional Cloudflare Capability Preflight (v0.26.1)

- [x] Check configured R2 and Queue services through read-only Wrangler inventory before every deployment write
- [x] Treat missing optional resource names as warnings so the guarded workflow can create them later
- [x] Fail early with exact guidance when the selected Cloudflare account returns R2 code `10042`
- [x] Keep credentials redacted and preserve redirect, D1/KV, migrations, and deployed runtime behavior
- [x] Record the rotated-token core Demo success and the remaining Cloudflare account-level R2 blocker
- [x] Verify live R2 code `10042` stops before every mutation step in run `29602738195`
- [x] Deploy and verify the Queue-enabled v0.26.1 core Demo in run `29602948600`

---

## ✅ Completed - Admin Shell And Analytics Accuracy (v0.26.0)

- [x] Align the Sidebar brand row and desktop content toolbar
- [x] Show the running version under the Logo with a changelog link
- [x] Move desktop language, theme, support, mode, and Demo status controls into the top toolbar
- [x] Add saved 5/10/30 second near-real-time refresh and manual refresh to aggregate and per-link Analytics
- [x] Calculate conversion event rate against human clicks and exclude classified bots
- [x] Mark conversion metrics unavailable for visit-only attribution filters
- [x] Add idempotent client `event_id` support and separate conversion values by currency
- [x] Prevent long Analytics target/referrer labels from creating mobile horizontal overflow
- [x] Prevent Playwright from attaching to an unrelated service on the configured port
- [x] Verify Admin unit/build, Worker type/test, and complete Admin browser smoke coverage
- [x] Preserve redirect, KV, D1 link, and asynchronous visit-recording behavior

---

## ✅ Completed - Main Toolbar Navigation Toggle (v0.25.10)

- [x] Remove the desktop collapse control from the Sidebar navigation area
- [x] Place collapse/expand at the left edge of the main content toolbar
- [x] Preserve mobile navigation and stored desktop collapse behavior
- [x] Verify expanded, collapsed, mobile, dark, and light layouts

---

## ✅ Completed - Sidebar Toggle Placement (v0.25.9)

- [x] Keep the Linketry Logo row free of the desktop collapse control
- [x] Move collapse/expand into a dedicated navigation control row
- [x] Preserve mobile navigation and stored desktop collapse behavior
- [x] Verify expanded, collapsed, mobile, dark, and light layouts

---

## ✅ Completed - Cross-platform Demo Parity Verification (v0.25.8)

- [x] Normalize SVG line endings before strict canonical brand comparison
- [x] Cover Windows `CRLF` and deployed `LF` assets with a regression test
- [x] Deploy v0.25.7 to production and the isolated Demo with the live parity gate passing

---

## ✅ Completed - Demo Production Parity (v0.25.7)

- [x] Diagnose the live Demo as a stale v0.25.1 Admin build
- [x] Keep Demo and production on one Admin route and component inventory
- [x] Enforce byte-identical canonical dark/light Logo assets for Admin and project site
- [x] Add an exact Admin build version marker and cache-safe public verification
- [x] Verify 18 production read APIs and fail closed when the Demo write boundary is missing
- [x] Seed disabled, synthetic advanced-feature configuration without external delivery
- [x] Keep the isolated Demo workflow manual and preserve production resource separation

---

## ✅ Completed - Demo Access And Workspace Layout (v0.25.6)

- [x] Record the staged multilingual expansion roadmap and translation quality gates
- [x] Add a separate public Demo preview access code without exposing or reusing the Admin token
- [x] Keep Demo API reads public, synthetic, read-only, and rate-limited; reject writes before routing
- [x] Record isolated Cloudflare deployment permission requirements and production credential separation
- [x] Add persistent desktop Sidebar collapse with accessible icon labels and mobile drawer compatibility
- [x] Expand the desktop workspace and shared banners to use available width without changing dense form widths
- [x] Synchronize version metadata, changelog, progress, examples, and workflow configuration
- [x] Verify Demo access, desktop collapse, mobile navigation, builds, and deployment policy regression

---

## ✅ Completed - In-App One-Click Upgrade (v0.25.5)

- [x] Research Sub2API release replacement, checksum verification, restart, and rollback behavior
- [x] Adapt the upgrade experience to immutable Cloudflare Workers and Pages deployments
- [x] Keep the fine-grained GitHub token in a Worker secret and fix repository, branch, and workflow targets server-side
- [x] Add authenticated deployment dispatch and workflow-run polling APIs
- [x] Add Admin confirmation, progress, failure details, runtime-version verification, and automatic refresh
- [x] Preserve the protected manual GitHub Actions fallback when automatic upgrades are not configured
- [x] Synchronize workflow configuration, OpenAPI, self-hosting guidance, version metadata, and changelog
- [x] Preserve all deployment safety gates and leave the redirect path unchanged

---

## ✅ Completed - Safe Online Upgrade (v0.25.4)

- [x] Diagnose the stale v0.22.0 production build and recover the approved v0.25.3 deployment
- [x] Add authenticated manual approval for the selected branch's exact version and commit
- [x] Keep normal push deployments bound to repository approval variables
- [x] Add Admin changelog and online-upgrade actions for the current deployment repository
- [x] Preserve migration, backup, target, destructive-operation, and remote-resource gates
- [x] Add deployment and Admin unit coverage
- [x] Complete browser regression and production rollout readiness verification

---

## ✅ Completed - Brand Logo Refresh (v0.25.3)

- [x] Replace GitHub README logo with the canonical `https://linketry.com/favicon.svg` brand mark
- [x] Replace Admin login and Sidebar raster logo usage with theme-aware SVG assets
- [x] Add matching light-mode SVG logo assets for day display
- [x] Add project-site OpenGraph and Twitter logo metadata
- [x] Keep default project presentation in dark/night mode

---

## 🟡 Next - Operations And UX Planning

- [x] Demo follow-up: rotate the exposed old token, verify isolated Queue access, and rerun the guarded core deployment
- [ ] Demo follow-up: activate the account R2 subscription, resolve error `10042`, restore the two R2 variables, rerun deployment, and verify artifact downloads
- [x] Demo follow-up: implement `demoapi.linketry.com` through a Demo-account Pages Function and Service Binding, retaining `workers.dev` as the fallback origin
- [x] Production follow-up: add a repository-scoped Actions-write token as `LINKETRY_GITHUB_UPDATE_TOKEN`, redeploy, and verify one-click readiness
- [ ] V9+: Add multi-segment slugs and opt-in query/extra-path forwarding with strict, append, and ignore modes while preserving existing redirect defaults
- [ ] V9+: Add iOS/Android mobile deep-link targets with explicit web fallbacks and no redirect-path network dependency
- [ ] V9+: Add branded QR Code assets with safe styling, multiple export formats, and separately labeled scan attribution
- [ ] Production follow-up: correct the proxied `admin.uukk.de` DNS/cache path or add a narrowly scoped cache-purge capability so Pages readiness cannot retain an HTML fallback under a canonical JS asset key

- [x] V7: Add configurable backup retention, starting with a 30-day default
- [x] V7: Add periodic target health monitoring, failure alerts, recovery alerts, and bounded status history
- [x] V7: Add opt-in Cron target monitoring with a configurable 1-50 link batch
- [x] V7: Send signed `health_check.failed` Webhook summaries for scheduled anomalies
- [x] V8: Add Simple / Advanced Admin mode toggle
- [x] V8: Add default-English language switcher and first i18n foundation for global/core Admin UI
- [x] V8: Add required first-run deployment wizard for API, one domain, and the first short link
- [x] V8: Localize Overview, Links basic workflow, Create Link basic workflow, and shared link statuses
- [x] V8: Complete first EN/ZH pass for Edit Link, Import/Export, and Tags
- [x] V8: Localize Import details, Links advanced filters/bulk actions, suggestions, and UTM builder
- [x] V8: Complete first EN/ZH operations pass for Domains, Groups, and Health Checks
- [x] V8: Localize Groups operations details, Health result headings, and Redirect Rules first pass
- [x] V8: Localize Redirect Rules editor, Health statuses, and API Tokens first pass
- [x] V8: Localize API Token dialogs and Backups first pass
- [x] V8: Localize complete restore-preview and overwrite safety workflow
- [x] V8: Localize Audit Logs and prepare Analytics observability messages
- [x] V8: Localize Analytics filters, metrics, charts, visits, exports, and per-link analysis
- [x] V8: Localize Bulk Create, Webhook controls, and complete reset safety workflow
- [x] V8: Audit Admin i18n coverage and add catalog parity/interpolation tests
- [x] V8: Localize public redirect/status templates with redirect regression coverage
- [x] V8: Localize Audit Logs action filters, pagination, Analytics UTM labels, and locale-aware chart formatting
- [x] V8: Add browser smoke tests for English and Simplified Chinese core workflows
- [x] V8: Normalize Admin dates, numbers, status labels, QR labels, placeholders, and API scope labels by selected locale
- [x] V8: Localize redirect rule types, health-check details, group confirmations, and import conflict previews
- [x] V8: Localize remaining long-tail page content, validation wording, and export/report details
- [x] V8: Add per-browser Admin density and instance-level optional-module visibility preferences
- [x] V8: Add accessible per-browser light, dark, and system theme preferences
- [x] V9: Add public read-only stats pages with privacy controls
- [x] V9: Improve bot classification and conversion attribution

---

## ✅ Completed - Demo Live Rollout Record (v0.25.2)

- [x] Record the successful isolated core deployment and exact GitHub Actions run
- [x] Record live verification for all 17 routes, 390px mobile layout, synthetic data, and read-only blocking
- [x] Correct the R2/Queue status from live to pending replacement-token activation
- [x] Record token rotation, advanced capability verification, and `demoapi.linketry.com` as explicit follow-up work
- [x] Confirm that production Cloudflare resources and redirect behavior were not changed

---

## ✅ Completed - Demo Deployment Compatibility (v0.25.1)

- [x] Remove unsupported Wrangler JSON flags from isolated Demo R2 and Queue inventory checks
- [x] Match exact Demo resource names in current Wrangler table output before creating resources
- [x] Add deployment-policy regression coverage and keep the safety gate ahead of every Cloudflare write
- [x] Leave production deployment inputs, resources, redirects, and data unchanged

---

## ✅ Completed - Demo Parity And Responsive Admin (v0.25.0)

- [x] Default fresh public Demo sessions to the complete Advanced navigation without overriding stored user choices
- [x] Replace the fixed mobile Sidebar with an accessible overlay drawer and full-width main content
- [x] Seed synthetic redirect rules, import jobs, API tokens, health history, saved views, reports, backups, and audits
- [x] Bind isolated Demo R2 buckets and Queue only after the fail-closed deployment gate passes
- [x] Upload valid synthetic backup and Analytics report artifacts for Demo downloads
- [x] Replace production token instructions on Demo Setup with public read-only isolation guidance
- [x] Verify the expanded seed against local D1 and add 390px Chromium layout coverage
- [x] Keep redirects, production Cloudflare resources, and production deployment behavior unchanged

---

## ✅ Completed — Public Demo And Coffee Entry Points (v0.24.0)

- [x] Provision and smoke-test isolated D1, KV, Worker, and Pages resources in a separate Cloudflare account
- [x] Activate the read-only Admin at https://demo.linketry.com with synthetic data and no visitor token
- [x] Preserve a random internal Worker Admin token without exposing it in the public frontend
- [x] Add Live Demo entry points to the official site header, hero, and footer
- [x] Activate https://everettlabs.dev/coffee/ as the project and Admin support destination
- [x] Keep redirect logic, production Worker resources, D1, KV, and migrations unchanged

---

## ✅ Completed — Official Site And Public Read-Only Demo Software (v0.23.0)

- [x] Verify `linketry.com` DNS, TLS, HTTP, and canonical metadata on the independent Pages project
- [x] Update GitHub site/runtime variables and create the protected `linketry-demo` environment
- [x] Protect the production Cloudflare account, resource IDs/names, and domains from Demo overlap
- [x] Add no-login public Demo Admin access with an EN/ZH read-only banner
- [x] Reject Demo writes in the Admin API client and Worker middleware
- [x] Preserve redirect responses while suppressing real-visitor analytics writes in Demo mode
- [x] Add hashed-client native Worker rate limiting for Demo API reads
- [x] Seed five synthetic links, 84 visits, 12 conversions, tags, settings, domain, and audit samples
- [x] Extend the manual isolated workflow to migrate, seed, deploy, and summarize Demo targets
- [x] Support the isolated account's `workers.dev` hostname without production DNS access
- [x] Keep live deployment fail-closed until separate-account resources and scoped credentials are supplied

---

## ✅ Completed — Privacy-Safe Traffic Anomaly Alerts (v0.22.0)

- [x] Compare the latest 24 hours with a bounded previous 7-day daily baseline outside the redirect path
- [x] Ignore low-volume samples and explain volume-spike and bot-rate-spike thresholds
- [x] Add opt-in settings for minimum visits, volume multiplier, bot-rate delta, and repeat suppression
- [x] Persist only aggregate alert state and emit recovery-aware notifications through existing channels
- [x] Add authenticated status/config/run endpoints to the published OpenAPI inventory
- [x] Add an EN/ZH Analytics panel and real-browser configuration/manual-check coverage

---

## ✅ Completed — Admin Utility Actions (v0.21.0)

- [x] Group language, light/dark theme, and owner support into three equal Sidebar icon controls
- [x] Keep the complete language selector on Login and Settings
- [x] Centralize the owner-support destination behind one external-link constant
- [x] Open external support without an Admin token and with noopener/noreferrer protection
- [x] Split the 251-line Sidebar into navigation, utility, and Footer modules without changing its 17 routes
- [x] Add EN/ZH accessible labels and Playwright coverage

---

## ✅ Completed — Development Documentation Consolidation (v0.20.2)

- [x] Add a code-backed architecture guide for redirect, cache, async, data, and failure boundaries
- [x] Add a contributor development guide for code placement, verification, deployment tracks, and release hygiene
- [x] Link maintained developer documents from README
- [x] Record Bitly, Rebrandly, and TinyURL as fixture-gated candidate adapters
- [x] Correct completed Analytics documentation and add privacy-safe traffic anomaly detection to future scope
- [x] Preserve automatic fallback_url use as an opt-in, redirect-safe evaluation item rather than current behavior
- [x] Keep historical names, domains, API examples, and obsolete schema assumptions out of current guidance

---

## ✅ Completed — Linketry 0.11 Final Identity Cutover

- [x] Prevent optional password autofill, support edit-then-clear removal, and disable stale Admin API caching
- [x] Set the purchased `linketry.com` domain as the official website in README, package metadata, project records, and GitHub
- [x] Remove superseded product-name compatibility code from Worker, Admin, tests, documentation, and deployment configuration
- [x] Migrate production D1 and R2 data to canonical Linketry resources with complete row/object verification
- [x] Rename KV and Queue resources in place, recreate Worker and Pages projects, and transfer production domains
- [x] Replace all GitHub Actions repository variables with `LINKETRY_*` names and preserve the Admin credential in `LINKETRY_ADMIN_TOKEN`
- [x] Add optionally authenticated Admin custom-domain DNS maintenance without broadening the main deployment token
- [x] Verify production health, authentication, redirect behavior, Admin deployment, and final resource inventory

---

## ✅ Completed — Linketry 0.10 Rebrand And Upgrade Safety

- [x] Rename product, package scope, repository metadata, runtime copy, exports, notifications, and fresh-install resource defaults to Linketry
- [x] Set author `everettlabs`, website `linketry.com`, repository `everett7623/Linketry`, and canonical image name `everett7623/linketry`
- [x] Move the canonical Admin API to `/api/v1` while keeping deprecated `/api/*` aliases for the `0.10.x` compatibility window
- [x] Prefer `LINKETRY_*` Worker/Admin configuration while temporarily accepting superseded repository variables and Worker secrets
- [x] Migrate browser-local auth/API/locale/mode keys without logging users out
- [x] Read old KV cache keys, clear both generations on mutations, and keep D1 as the source of truth
- [x] Export `Linketry Backup` while temporarily retaining the superseded backup import/restore marker
- [x] Add a separate non-destructive pre-0.10 upgrade guide; do not recreate or overwrite existing D1/KV/R2/Queue resources
- [x] Add the Linketry primary Logo to Admin login, navigation, README, and favicon branding

---

## ✅ Completed — V7 R2 Backup Restore

- [x] Add one-click restore from completed R2 backup records in the Backups page
- [x] Add restore dry-run preview with conflict summary
- [x] Add `skip`, `rename`, and `overwrite` restore conflict strategies
- [x] Create a fresh `pre-restore` R2 snapshot before mutating data
- [x] Return restore summary and CSV-style restore report
- [x] Preserve restored link domains and refresh KV cache for restored links
- [x] Document the restore API and operator workflow

---

## ✅ Completed — V7 Instance Reset

- [x] Add reset preview for affected row counts and KV prefix
- [x] Add factory reset API with exact confirmation phrase
- [x] Add pre-reset R2 backup, enabled by default
- [x] Clear short-link KV cache during reset
- [x] Reset links, analytics, tags, domains, imports, API tokens, audit logs, redirect rules, and settings
- [x] Preserve R2 backup records, R2 objects, and environment `LINKETRY_ADMIN_TOKEN`
- [x] Add Admin Settings danger-zone reset panel

---

## ✅ Completed — Project Consistency Cleanup

- [x] Bump Linketry package/runtime version to `0.7.4`
- [x] Add shared version constant for Worker and Admin displays
- [x] Update GitHub Actions version resolution and repository `LINKETRY_VERSION` variable
- [x] Update docs, env examples, wrangler example, changelog, and package lock
- [x] Update GitHub Actions Node runtime to Node 24
- [x] Add release hygiene rule requiring version, changelog, and progress/task updates for every intentional change

---

## ✅ Completed — Domain Split Deployment Safety

- [x] Keep Admin UI, Worker API, and public short-link domains as separate operational roles
- [x] Add `LINKETRY_WORKER_DOMAINS` for comma-separated Worker custom domains
- [x] Preserve legacy `LINKETRY_SHORT_DOMAIN` as a single-domain fallback
- [x] Add Admin login API Origin override for recovery when a build points at the wrong API URL
- [x] Fall back from a stale browser API Origin override to the build-time API URL during Admin auth startup
- [x] Document `admin.example.com`, `go.example.com`, and `s.example.com` deployment roles

---

## ✅ Completed — Shlink Migration Readiness

- [x] Preserve original short domains from Shlink `shortUrl` during import
- [x] Write imported domains to `links.domain`
- [x] Refresh import KV cache using stored link domain instead of API host
- [x] Document reset-then-import cutover safety for `s.y8o.de`

---

## ✅ Completed — Import Async Job Fix (v0.9.11)

- [x] Move heavy import processing out of request handler into background job
- [x] Return `processing` jobId immediately from `POST /api/v1/import/confirm`
- [x] Poll `/api/v1/import/jobs/:id` in Admin UI every 2 s until completion/failure
- [x] Add `importProcessing` EN/ZH i18n messages and disabled button state
- [x] Prevent duplicate confirm clicks while a job is running
- [x] Update `CHANGELOG.md`, package versions, env examples, and docs to `0.9.11`

---

## ✅ Completed — Import Confirm Timeout Follow-up (v0.9.13)

- [x] Create a `pending` import job with total 0 before parsing content
- [x] Move JSON parsing, adapter detection, normalization, validation, and conflict checks behind an asynchronous D1 boundary in `ctx.waitUntil()`
- [x] Update detected source and total count after background parsing
- [x] Persist parsing failures as failed jobs with CSV reports
- [x] Show failed background imports as errors and preserve Admin input for retry
- [x] Add a dedicated 60-second confirm timeout and queue-boundary regression test
- [x] Update `CHANGELOG.md`, package versions, env examples, docs, and task records to `0.9.13`

---

## ✅ Completed — Simplified Deployment Access (v0.9.14)

- [x] Recommend `admin.example.com` for Admin and `go.example.com` for Worker API and basic short links
- [x] Show Admin/API roles and automatic token retrieval steps before login and in the first-run wizard
- [x] Generate `LINKETRY_ADMIN_TOKEN` only on the first deployment and preserve the existing Worker secret later
- [x] Add an explicit repository-secret recovery override for a lost token
- [x] Add Admin/API/token guidance to the GitHub Actions deployment summary
- [x] Document `LINKETRY_ADMIN_URL` and the recommended two-domain setup
- [x] Update release metadata to `0.9.14`

---

## ✅ Completed — Beginner Single-Domain Deployment (v0.9.15)

- [x] Use the automatic `linketry-admin.pages.dev` URL for the beginner Admin flow
- [x] Require only `go.example.com` as the basic custom Worker domain
- [x] Make `admin.example.com` and `LINKETRY_ADMIN_URL` optional advanced configuration
- [x] Update onboarding, deployment summary, smoke checks, README, and self-hosting docs
- [x] Update release metadata to `0.9.15`

---

## ✅ Completed — Large Import Write Cutoff (v0.9.16)

- [x] Reproduce the fixed-count cutoff with the supplied 195-row Linketry CSV
- [x] Confirm Shlink API and CSV imports share the same sequential write bottleneck
- [x] Insert new links in bounded D1 batches while keeping D1 as the source of truth
- [x] Persist import progress after each batch and retry failed batches item by item
- [x] Preserve default `skip` conflict handling and avoid redirect logic changes
- [x] Verify 195/195 links import into a clean local D1 database
- [x] Verify reimport skips 195/195 conflicts without overwriting links
- [x] Update release metadata to `0.9.16`

---

## ✅ Completed — Import Completion UX (v0.9.17)

- [x] Poll the new import job immediately after confirmation
- [x] Avoid overlapping job-status requests
- [x] Stop polling on completed or failed jobs
- [x] Clear the finished file, preview, and importing state after success
- [x] Disable caching for import job status reads
- [x] Add browser regression coverage for pending-to-completed import flow
- [x] Update release metadata to `0.9.17`

---

## ✅ Completed — Aff Target Monitoring Notifications (v0.9.18)

- [x] Confirm scheduled monitoring checks active links' original `long_url` targets
- [x] Split hourly health checks from daily backup/report/cleanup Cron work
- [x] Notify only after configured consecutive failures and on recovery
- [x] Add Telegram, Discord, Slack, Feishu, DingTalk, and WeCom delivery adapters
- [x] Keep the existing signed generic Webhook available
- [x] Add per-channel Advanced Settings configuration and test delivery
- [x] Mask credentials from APIs and exclude them from backup exports
- [x] Restrict Incoming Webhook URLs to official HTTPS endpoints
- [x] Add Worker payload tests and Admin browser coverage
- [x] Leave redirect logic unchanged
- [x] Update release metadata to `0.9.18`

---

## ✅ Completed — Short-Link Domain Migration (v0.9.19)

- [x] Keep destination/Aff URL replacement as a separate bulk tool
- [x] Preview all links stored under one source short-link domain
- [x] Migrate `domain` and generated `short_url` without changing slug or `long_url`
- [x] Re-check the matching count before applying the preview
- [x] Clear old and target KV entries in bounded batches after the D1 update
- [x] Record the audit event and download a migration record CSV
- [x] Add an Advanced Links migration interface with EN/ZH guidance
- [x] Add Worker and Admin regression coverage
- [x] Leave redirect logic unchanged
- [x] Update release metadata to `0.9.19`

---

## ✅ Completed — Default Notification Format (v0.9.20)

- [x] Replace terse target messages with complete built-in failure and recovery formats
- [x] Include short link, target URL, status, HTTP status, response time, and UTC detection time
- [x] Preserve plain-text delivery and existing notification credentials and channel behavior
- [x] Add focused Worker format regression coverage
- [x] Leave redirect logic unchanged
- [x] Update release metadata to `0.9.20`

---

## ✅ Completed — Monitoring Navigation UX (v0.9.21)

- [x] Put scheduled destination/Aff monitoring controls on the Health Checks page
- [x] Link Health Checks directly to Telegram and other notification channel settings
- [x] Group the Advanced sidebar into daily, insights/automation, operations, and system sections
- [x] Use exact route matching so nested link pages do not highlight multiple menu entries
- [x] Mark Shlink key rotation and legacy-domain cutover as deferred while Shlink stays active
- [x] Add Admin browser coverage and update release metadata to `0.9.21`

---

## ✅ Completed — Public Launch And Sink Follow-Up Planning (v0.9.23)

- [x] Keep the bulk UTM workflow as the first implementation priority
- [x] Record an official Linketry project domain for the introduction site and isolated Demo, with domain purchase and DNS deferred until the owner selects the domain
- [x] Keep the future supporter/coffee site on a separate owner-managed domain and do not block Linketry development on it
- [x] Re-audit Sink through v0.2.11 and record the remaining high-value API, deployment, integration, and presentation gaps
- [x] Order the remaining work by dependency so API contracts and deployment safety precede ecosystem clients and visual analytics
- [x] Update release metadata and planning records to `0.9.23`

---

## 🟡 Planned — Ordered Development

### ✅ Priority 1 — Bulk UTM Append And Normalization (v0.9.24)

- [x] Add an Advanced Links bulk UTM tool without changing redirect-path behavior
- [x] Support selection/filter scope and show the exact matching-link count before preview
- [x] Support add-missing, replace-selected, and remove-selected UTM parameter modes
- [x] Preserve unrelated query parameters, URL fragments, credentials safety, and URL encoding
- [x] Preview before/after destination URLs and conflicts before writing
- [x] Update D1 in one bounded 100-link batch and clear affected KV entries only after successful writes
- [x] Download a change-record CSV and provide backup/rollback guidance
- [x] Add Worker policy tests, Admin browser coverage, and maximum-batch regression coverage

### Priority 2 — OpenAPI And Integration Contract

- [x] Inventory authenticated Linketry endpoints, request/response envelopes, pagination, errors, and bearer-token requirements
- [x] Publish a machine-readable OpenAPI document without changing existing API response contracts
- [x] Add an authenticated Swagger documentation view with secrets excluded from examples and logs
- [x] Cover the contract with schema validation and route-declaration drift checks in the Worker test suite
- [x] Document the stable foundation for browser extensions, Raycast, Shortcuts, MCP bridges, and other clients

### Priority 3 — Duplicate Destination Detection (Completed In 0.10.2)

- [x] Detect existing links with the same normalized destination while creating or editing a link
- [x] Show matching short links as a non-blocking warning and preserve the operator's ability to create intentional duplicates
- [x] Reuse current authorization, bounded results, and URL-normalization rules without adding redirect-path work
- [x] Add Worker policy tests and Admin create/edit regression coverage

### Priority 4 — Beginner Deployment Bootstrap

- [x] Define three explicit deployment tracks: existing production upgrade, fresh beginner self-hosting, and isolated official Demo
- [x] Keep the existing owner deployment upgradeable with its current bindings, but require a verified backup, migration-status review, and non-destructive incremental migrations before deploy
- [x] Prohibit production upgrades from running initialization SQL, factory reset, Demo seeding, resource recreation, or automatic binding/domain replacement
- [x] Provide an idempotent guided workflow or script for required D1 and KV provisioning and binding output
- [x] Make the beginner path create brand-new resources in the new user's own Cloudflare account without depending on Linketry maintainer domains, IDs, tokens, databases, or prior deployment state
- [x] Generate or collect unique beginner resource names and confirm the selected account and target resources before the first write
- [x] Keep R2, Queues, extra domains, and advanced Cron resources explicitly optional
- [x] Add permission and configuration preflight checks without printing tokens or secrets
- [x] Reconcile manual and GitHub Actions `LINKETRY_ADMIN_TOKEN` guidance into two clearly separated deployment paths
- [x] Recover the v0.20 deployment through the v0.20.1 workflow fallback fix and exact production release/commit approvals
- [x] Validate the complete basic deployment on the new isolated Demo Cloudflare account and record the smoke-test result
- [x] Add separate upgrade and fresh-install smoke checklists, including existing-link redirect verification for production upgrades and first-link creation for beginners

### Priority 5 — Official Project Site And Safe Demo

- [x] Prepare an official Linketry-domain site with product introduction, feature overview, screenshots, architecture, deployment entry, documentation, roadmap, license, and GitHub links
- [x] Use the owner-supplied `linketry.com` domain while keeping apex-domain activation as an explicit DNS prerequisite
- [x] Deploy the Demo with isolated D1/KV resources and synthetic data only
- [x] Give the Demo unique Worker, Pages, D1, KV, Token, and domain identifiers; never reuse the existing production bindings or project names
- [x] Fail the Demo deployment before migrations or deploy commands when any protected production account, resource identifier, name, or domain matches
- [x] Keep Demo workflows separate from the production `main` deployment workflow and prohibit Demo automation from changing production DNS, bindings, migrations, backups, or data
- [x] Make the Demo read-only and rate-limit abuse-prone API reads
- [x] Use a separate Demo Worker hostname and never expose production credentials or shared writable secrets in the frontend
- [x] Take and verify an independent production backup before any future production deployment change associated with the public launch
- [x] Add deployment and smoke coverage for the project site, Admin Demo, and sample redirect
- [x] Add the supporter link after the owner provided https://everettlabs.dev/coffee/

### Priority 6 — Optional Access And Click Integrations

- [ ] Add optional Cloudflare Access authentication without weakening the existing bearer-token path
- [ ] Define logout, CSRF, JWT verification, and recovery behavior before enabling Access sessions
- [x] Add an opt-in `link.clicked` webhook using the existing signed webhook conventions
- [x] Deliver click events asynchronously so webhook or analytics failures can never delay or break redirects
- [x] Add retry, signature, masking, and failure-observability coverage

### Priority 7 — Admin Display Preferences

- [x] Add compact/comfortable sidebar density as a per-browser preference
- [x] Add compact/comfortable table density as a per-browser preference
- [x] Add instance-level visibility controls for optional Advanced modules
- [x] Keep required recovery, settings, and core link-management routes always reachable
- [x] Preserve Simple/Advanced mode behavior and EN/ZH coverage
- [x] Add unit and browser regression coverage for preference persistence and hidden modules

### Priority 8 — Product Presentation And Ecosystem

- [x] Add light, dark, and system theme preferences with accessible contrast
- [x] Check the canonical GitHub repository when Admin opens and show a cached, dismissible EN/ZH notice for newer versions
- [x] Evaluate and add an optional table/card Links view with existing list fields, compact actions, EN/ZH labels, and per-browser persistence
- [ ] Add privacy-preserving favicon delivery and batched visitor/referrer summaries only after a bounded aggregation and proxy contract is designed
- [ ] Add per-link social preview title, description, and image controls with optional R2 storage outside the redirect hot path
- [x] Expand translations through a typed, community-ready locale registry, catalog gate, contribution guide, and browser regression workflow
- [ ] Consider real-time visit logs, a live globe, and optional Workers AI only after the API and deployment foundations are stable
- [ ] Build browser, Raycast, Shortcuts, MCP, or mobile clients only against the published OpenAPI contract

### Deliberate Non-Goals

- Do not add iframe cloaking as a core Linketry feature
- Do not move primary link storage from D1 to KV
- Do not let real-time visuals, AI, sponsor setup, or external clients block the self-hosted 1.0 path

### Deferred Operations

- [ ] Keep Shlink API-key rotation deferred while Shlink remains active
- [ ] Keep legacy short-domain cutover deferred until no remaining links depend on Shlink

---

## ✅ Completed — Shlink Feature Port (v0.9.12)

- [x] Audit Shlink features and document gap in `docs/SHLINK_FEATURE_GAP.md`
- [x] Port query parameter forwarding: merge short-URL query params into destination URL on redirect
- [x] Exclude internal `linketry_*` query params from forwarding
- [x] Port automatic title resolution: fetch destination page `<title>` when creating a link without a title
- [x] Apply title resolution to single and bulk link creation via `ctx.waitUntil()`
- [x] Add `resolvePageTitle` utility with timeout and HTML entity decoding
- [x] Update `CHANGELOG.md`, package versions, env examples, and docs to `0.9.12`

---

## ✅ Completed — V6 Production Validation

- [x] Apply `migrations/0002_analytics_depth.sql` to production D1
- [x] Deploy Worker and Admin with V6 analytics changes
- [x] Production smoke test Analytics filters and single-link analytics
- [x] Production smoke test `POST /api/v1/conversions`
- [x] Production smoke test `/api/v1/export/analytics.csv`
- [x] Confirm scheduled retention setting is saved
- [x] Clean up temporary `lk-v6-*` smoke links

---

## ✅ Completed — Formal Roadmap Sync

- [x] Compare the private full development document against the public project docs
- [x] Move remaining private-plan gaps into the formal roadmap instead of treating them as completed work
- [x] Add long-term operations, recovery, monitoring, usability, i18n, growth, and collaboration planning
- [x] Keep V1-V6 completion status scoped to the features that are actually implemented

---

## ✅ Completed — V6 Analytics Depth First Pass

- [x] Add per-link analytics detail page
- [x] Add Analytics filters for link, domain, tag, campaign, project, country, device, browser, referer, and UTM values
- [x] Add UTM parameter breakdown
- [x] Add smart redirect rule and A/B target breakdown
- [x] Add conversion or goal event tracking
- [x] Add exportable Analytics reports
- [x] Add configurable raw visit retention controls
- [x] Run Worker type-check, Admin production build, and local D1 migration

---

## ✅ Completed — V5 Open Source Self-Hosted Release

Product direction:

- [x] Keep Linketry free and open source first; do not add paid SaaS or subscription billing yet
- [x] Preserve a complete, practical self-hosted version for personal users and small teams
- [x] Treat paid deployment, migration help, hosted service, or support as future optional business models only

Deployment experience:

- [x] Rewrite README for first-time external users
- [x] Add a clean self-hosted deployment guide with example domains only
- [x] Add `apps/worker/wrangler.toml.example`
- [x] Add GitHub Actions documentation using repo variables for API URL and Pages project name
- [x] Document Cloudflare resources required by a fresh install: Workers, D1, KV, R2, Queues, Pages, secrets, and custom domains
- [x] Add post-deploy smoke test commands for health, auth rejection, create/edit/delete, redirect, import preview, and export
- [x] Isolate personal deployment values from public docs and reusable GitHub Actions defaults
- [x] Improve first-run Admin guidance for system status and missing setup checks
- [x] Move maintainer production Worker config out of the public default path, or generate it from deployment variables
- [x] Change project license to GPL-3.0-only and keep public repository readiness cleanup
- [x] Document current dashboard/analytics coverage and next tracking gaps

---

## 🟡 Pending — V1 Remaining

### Backend

- [x] Create and configure the original Cloudflare D1 database (new installs now use `deploy:bootstrap`)
- [x] Create and configure Cloudflare KV namespace
- [x] Apply production DB migration after Cloudflare D1 is configured
- [x] Set `LINKETRY_ADMIN_TOKEN` secret for production (`wrangler secret put LINKETRY_ADMIN_TOKEN`)

### Frontend

- [x] Verify Links list pagination and search
- [x] Verify Create/Edit link forms
- [x] Verify Import/Export page (preview + confirm + download)
- [x] Verify Settings save/load

### Deployment

- [x] Deploy Worker to Cloudflare (`wrangler deploy`)
- [x] Deploy Admin to Cloudflare Pages or static host
- [x] Add GitHub Actions workflow for automatic Cloudflare deploy on push to `main`
- [x] Test `GET /health` on production URL
- [x] Test short link redirect on production domain
- [x] Verify API auth rejects requests without token
- [x] Configure a test short-link domain
- [x] Add DNS CNAME for the Admin custom domain to the Cloudflare Pages project
- [x] Verify Admin custom domain
- [x] Rebuild and deploy Admin with the Worker/API base URL
- [x] Configure Admin short-link copy/open domain via Settings

### Migration

- [x] Pull Shlink short URLs through Shlink REST API
- [x] Preview Shlink import in production Linketry
- [x] Import 195 Shlink links into production Linketry
- [x] Verify duplicate import preview reports conflicts instead of overwriting
- [x] Spot-check imported redirects on production Worker
- [x] Prepare legacy short-domain cutover and rollback checklist
- [ ] Revoke or rotate the Shlink API key used for migration (deferred while Shlink remains active)
- [ ] Cut over the legacy short domain from Shlink to Linketry (deferred until no legacy links depend on Shlink)

---

## 🟢 Completed — V1

### Project Setup

- [x] Monorepo structure (`apps/worker`, `apps/admin`, `packages/shared`)
- [x] Root `package.json` with workspaces
- [x] `tsconfig.json` for all packages
- [x] `.gitignore`, `.prettierrc`
- [x] Database migration `migrations/0001_init.sql`
- [x] Git repository initialized and pushed to GitHub

### Backend — Worker

- [x] `src/types.ts` — Env interface
- [x] `src/utils/id.ts` — ID + slug generation
- [x] `src/utils/response.ts` — JSON/HTML response helpers
- [x] `src/auth/index.ts` — Bearer token auth middleware
- [x] `src/db/index.ts` — All D1 query functions
- [x] `src/cache/index.ts` — KV read/write/delete
- [x] `src/analytics/index.ts` — Visit recording (async)
- [x] `src/routes/redirect.ts` — `GET /:slug` handler
- [x] `src/routes/auth.ts` — Login / me / logout
- [x] `src/routes/links.ts` — Links CRUD + status actions
- [x] `src/routes/tags.ts` — Tags CRUD
- [x] `src/routes/settings.ts` — Settings get/put
- [x] `src/routes/export.ts` — CSV / JSON / backup export
- [x] `src/routes/importRoutes.ts` — Import preview / confirm / jobs
- [x] `src/importers/shlink.ts` — Shlink JSON / JSONL / CSV adapter
- [x] `src/importers/generic.ts` — Generic CSV / JSON adapter
- [x] `src/index.ts` — Hono app entry point + route registration

### Frontend — Admin

- [x] `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.cjs`
- [x] `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`
- [x] `src/api/client.ts` — Base fetch + downloadFile
- [x] `src/api/auth.ts` — Login / me
- [x] `src/api/links.ts` — Links CRUD + actions + overview
- [x] `src/api/tags.ts` — Tags API
- [x] `src/api/settings.ts` — Settings API
- [x] `src/api/importExport.ts` — Import/export API
- [x] `src/contexts/AuthContext.tsx` — Auth state + hooks
- [x] `src/components/ui/Button.tsx`
- [x] `src/components/ui/Badge.tsx` + `StatusBadge`
- [x] `src/components/ui/Input.tsx` + `Select` + `Textarea`
- [x] `src/components/ui/Modal.tsx` + `ConfirmDialog`
- [x] `src/components/ui/Toast.tsx` + `ToastProvider` + `useToast`
- [x] `src/components/Sidebar.tsx`
- [x] `src/components/Layout.tsx`
- [x] `src/pages/Login.tsx`
- [x] `src/pages/Overview.tsx`
- [x] `src/pages/Links.tsx`
- [x] `src/pages/CreateLink.tsx`
- [x] `src/pages/EditLink.tsx`
- [x] `src/pages/ImportExport.tsx`
- [x] `src/pages/Settings.tsx`
- [x] `src/pages/Tags.tsx`

### Documentation

- [x] `README.md`
- [x] `DEPLOYMENT.md`
- [x] `CUTOVER.md`
- [x] `AGENTS.md`
- [x] `DEVELOPMENT_GUIDE.md`
- [x] `docs/DEPLOYMENT.md`
- [x] `docs/IMPORT_SHLINK.md`
- [x] `docs/IMPORT_ADAPTERS.md`
- [x] `docs/MIGRATION_FROM_SHLINK.md`
- [x] `docs/BACKUP_AND_RESTORE.md`
- [x] `docs/API.md`
- [x] `docs/ROADMAP.md`
- [x] `docs/SECURITY.md`
- [x] `TASKS.md`
- [x] `PROGRESS.md`
- [x] `CHANGELOG.md`
- [x] `.env.example`

### Local Verification

- [x] Ran `npm install` at repo root
- [x] Worker type-check passes (`npm run type-check --workspace=apps/worker`)
- [x] Admin production build passes (`npm run build --workspace=apps/admin`)
- [x] Applied local D1 migration (`npm run db:migrate:local --workspace=apps/worker`)
- [x] Local smoke test: `/health` returns 200, unauthenticated `/api/v1/overview` returns 401, missing slug returns 404
- [x] Local E2E: create link, redirect, async click increment, disable page, delete then 404
- [x] Local KV direct test: create writes KV, disable clears KV, enable rewrites KV, delete clears KV
- [x] Local export test: `links.csv`, `links.json`, and `backup.json`
- [x] Local visits export test: `visits.csv`
- [x] Local Shlink import test: preview, confirm, duplicate slug conflict skip
- [x] Admin import confirm downloads a pre-import `backup.json` before mutating data
- [x] Local Tags API smoke test: create, update, list, delete
- [x] Local tag sync smoke test: link tags create catalog entries; rename/delete syncs back to links
- [x] Local Admin browser check: login flow reaches Overview
- [x] Local Admin browser check: Overview stats load
- [x] Production smoke test: create, list/search, edit, disable, enable, archive, restore, delete
- [x] Production redirect state test: disable stops redirect immediately, delete returns 404 immediately
- [x] Production Import/Export test: export CSV/JSON/backup, preview exported CSV, duplicate slugs report conflicts
- [x] V2 QR code build/deploy check: Links actions include QR preview and PNG download
- [x] V2 bulk actions production check: disable, enable, archive, restore, delete on temporary links
- [x] V2 expiry/max-clicks production check: expired links show expired page; max-click links stop after limit
- [x] V2 auto-fetch page title production check: metadata endpoint rejects unauthenticated requests and fetches `Example Domain`
- [x] V2 bulk tag assignment production check: add, replace, remove, and clear tags on temporary links
- [x] V2 full production regression: 49 checks passed; temporary `lk-v2-reg-*` links cleaned up

---

## 🔵 Backlog — V2

- [x] Link expiry (`expires_at` UI field)
- [x] Max clicks (`max_clicks` UI field)
- [x] Bulk delete / disable / enable
- [x] Bulk tag assignment
- [x] Auto-fetch page title
- [x] QR code generation
- [x] Password-protected links
- [x] Safety warning page
- [x] UTM parameter templates
- [x] Tags management page
- [x] Link tags and Tags catalog synchronization
- [x] Create/Edit Link forms can select existing Tags catalog entries
- [x] Local import smoke test: Sink, YOURLS, Dub, Linketry backup restore
- [x] Local import conflict smoke test: rename and overwrite
- [x] Sink importer adapter
- [x] YOURLS importer adapter
- [x] Dub importer adapter
- [x] Import conflict strategies: rename / overwrite
- [x] Audit logs page
- [x] Linketry backup.json restore import
- [x] Shlink API pull import
- [x] Local V2 security smoke test: password page, warning page, normal redirect, audit log write
- [x] Bulk create links
- [x] Links advanced filters
- [x] Generic CSV field mapping enhancements
- [x] Generic JSON / JSONL field mapping enhancements

## 🔵 Backlog — V3

- [x] Advanced analytics dashboard
- [x] Daily stats aggregation (`daily_stats` table)
- [x] Auto-backup to Cloudflare R2
- [x] API Token management page
- [x] Cloudflare Queues for async stats
- [x] Cron Triggers for daily backup
- [x] Multi-domain support
- [x] Webhook notifications

## 🔵 Backlog — V4

- [x] Country-based redirect rules
- [x] Device-based redirect rules
- [x] Browser-based redirect rules
- [x] Referer-based redirect rules
- [x] Language-based redirect rules
- [x] A/B test redirect rules
- [x] Weighted traffic splitting
- [x] Admin Redirect Rules page
- [x] Redirect rules included in backup export / restore
- [x] V4 smart redirect production validation
- [x] Campaign / project grouping
- [x] V4 campaign / project grouping production validation
- [x] Local smart slug / title / description / tag suggestions
- [x] V4 smart suggestions production validation
- [x] Link health checker
- [x] V4 link health checker production validation

## 🔵 Backlog — V7 Operations, Recovery, And Monitoring

- [x] One-click restore from R2 backup records in the Backups page
- [x] Restore dry-run preview with conflict summary
- [x] Pre-restore backup and restore report
- [x] Factory reset with preview, confirmation phrase, pre-reset backup, and KV cache clearing
- [x] Configurable R2 backup retention with a 30-day default
- [x] Retention cleanup for old backup records and R2 objects
- [x] Periodic target health monitoring through Cron
- [x] Target status history with last status code, last checked time, and failure count
- [x] Target failure alerts through Admin Operations notices and optional signed Webhooks
- [x] Alert controls for consecutive-failure thresholds, suppression, and recovery Webhook notifications
- [x] First-class `fallback_url` editing in Create/Edit Link
- [x] Custom 404, expired, disabled, and warning page templates with escaped plain-text variables
- [x] Operations dashboard for backup freshness, monitoring status, current failed targets, queue configuration, and deployment health
- [x] Better bot classification for analytics and monitoring noise reduction

## 🔵 Backlog — V8 Usability Modes And Internationalization

- [x] Simple / Advanced Admin mode toggle
- [x] Simple mode hides advanced navigation and Settings operator panels
- [x] Hide advanced controls inside link forms and the Links table when Simple mode is active
- [x] Advanced mode exposes Redirect Rules, Webhooks, API Tokens, advanced Analytics filters, backups internals, and bulk tooling
- [x] Advanced Setup reports R2, Queue, and multi-domain runtime capabilities
- [x] Instance-level feature visibility settings for optional modules
- [x] Per-browser or per-admin preferences for sidebar density, table density, and advanced panels
- [x] Required first-run setup wizard for new self-hosters
- [x] Language switcher with English as default and Simplified Chinese as an option
- [x] Complete i18n coverage for remaining labels, validation messages, empty states, errors, and documentation links
- [x] Locale-aware date, time zone, number, and CSV/export formatting settings
- [x] Contextual help text for advanced fields only when advanced mode is enabled

## 🔵 Backlog — V9 Growth Tools, Reporting, And Link Intelligence

- [x] Bulk replace destination URLs with preview and rollback guidance
- [x] Bulk migrate stored short-link domains without changing slugs or destination URLs
- [x] Bulk append or normalize UTM parameters
- [x] Saved UTM templates and campaign presets
- [x] Link notes and affiliate/internal notes
- [x] OpenGraph preview cards for destination pages
- [x] Public read-only stats pages with privacy controls, hashed share tokens, and per-link enablement
- [x] Scheduled analytics report exports
- [x] Saved Analytics filters and reusable report views
- [ ] Privacy-safe session or visitor-level conversion attribution
- [ ] Additional attribution fields, such as external campaign IDs and privacy-safe visitor/session identifiers; retry idempotency is complete through `event_id`
- [x] Scheduled privacy-safe traffic anomaly alerts with explainable thresholds and suppression
- [ ] Evaluate opt-in fallback_url failover using previously recorded health state, without synchronous redirect-path probes
- [ ] Long-idle auto-archive rules with review queue and dry-run mode
- [x] Deliver the fixture-backed mainstream import plan tracked for v0.28.0: Bitly and Short.io first; keep Rebrandly and other sources fixture-gated until verified

## 🔵 Backlog — V10 Collaboration And Governance

- [ ] Multi-user accounts
- [ ] Roles and permissions
- [ ] Team or workspace separation
- [ ] API token ownership and rotation policies
- [ ] Audit log export and retention policies
- [ ] Per-project access controls
- [ ] Optional managed hosting, migration services, or support offerings while preserving the free self-hosted edition
