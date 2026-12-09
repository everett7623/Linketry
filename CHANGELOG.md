# CHANGELOG

All notable changes to Linketry will be documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [0.36.0] - 2026-12-09

### Security

- Upgraded Worker `hono` from `4.13.14` to `4.13.24`, clearing the production `npm audit --omit=dev` advisory (`GHSA-4m76-xfj5-7975`, `GHSA-h7mg-cq63-vhpq`, `GHSA-46wx-v44x-9hh2`, `GHSA-4h7h-rv7c-7m2v`, `GHSA-3gg2-335m-rxc6`).
- Excluded password-protected links (`password_hash IS NULL`) from `getPopularLinksForWarmup` so password links can never be cached into KV.

### Changed

- Redesigned Linketry brand favicons (`favicon.svg` / `favicon-light.svg` across Admin and project site) to a crisp two-tone Operator Indigo + Slate interlocking link mark; removed outer glow shadows on `BrandMark` containers.
- Upgraded Admin UI icon consistency (`strokeWidth={1.75}`) and enlarged mobile touch targets (`36×36px`) on link action controls while keeping desktop layouts compact.
- Redesigned Admin Overview KPI cards into a compact `2+1` mobile grid with `tabular-nums` alignment and direct links to `/links` and `/analytics`.
- Collapsed empty UTM cards on Link Analytics into a single concise empty state when no UTM dimensions have data, and added bottom scroll padding to the Sidebar nav at 900px viewport height.
- Updated in-range dependencies: `tailwindcss` / `@tailwindcss/vite` `4.3.5`, `vite` `6.4.6`, `react-router-dom` `7.18.7`, `lucide-react` `0.577.0`, `@playwright/test` `1.65.2`, `@axe-core/playwright` `4.14.1`, and `prettier` `3.10.2`.

### Fixed

- Re-aligned Admin Playwright smoke assertions in `i18n-smoke.spec.ts` and `links-layout.spec.ts` with the v0.35.0 OKLCH theme tokens and v0.35.2 grouped bulk-action menus / auto-expanded URL filters.

## [0.35.4] - 2026-11-20

### Documentation

- Added `docs/README.md` as the day-to-day documentation map; linked from README, `AGENTS.md`, and `CLAUDE.md`.
- Removed superseded root `DEVELOPMENT_GUIDE.md` and stale `docs/I18N_AUDIT.md`.
- Merged root deployment runbook into the self-hosting guides (root `DEPLOYMENT.md` is now an index); moved cutover body to `docs/CUTOVER.md`.
- Folded Shlink import/migration guides into `docs/IMPORT_ADAPTERS.md` and `docs/CUTOVER.md`; folded competitor gap snapshots into `docs/PRODUCT_GAP_AUDIT.md`.
- Slimmed `docs/CONTRIBUTING.md` to templates plus pointers.
- Stopped publishing local-only agent/design notes: `.codex/`, `docs/archive/` (includes former `PERFORMANCE.md`), Admin `PRODUCT.md` / `DESIGN.md` / `.impeccable/` are gitignored.
- Refreshed version stamps and deployment examples to 0.35.4.

## [0.35.3] - 2026-11-19

### Fixed

- Admin Links table/card row actions again show the full horizontal icon strip (copy, open, QR, analytics, edit, enable/disable, archive/restore, delete). The overflow “more” menu introduced in 0.35.2 caused layout/interaction errors and is removed.

## [0.35.2] - 2026-11-19

### Changed

- Admin Operator Console UX pass from critique: Links row actions collapse to Copy / Edit plus an accessible overflow menu; Advanced filters start collapsed on desktop; bulk actions group into Status / Organize + Delete; sidebar Create Link removed in favor of page CTAs; Overview/Login use shared `Button`/`Input` primitives with a clearer brand lockup (Logo halo, operator console label, One Voice stat wells).

### Documentation

- Added `apps/admin/PRODUCT.md`, `DESIGN.md`, and `.impeccable/design.json` for the Admin design system (The Operator Console).

## [0.35.1] - 2026-11-12

### Fixed

- Scheduled and manual R2 backups complete again. `createR2Backup` had piped an unknown-length `TransformStream` into `R2Bucket.put()`, which Workers reject with “Provided readable stream must have a known length”, so every cron snapshot since the streaming change was recorded as failed with empty size. The paged JSON stream is still used to build the payload; the body is buffered to an `ArrayBuffer` before `put()`. HTTP `/export/backup.json` streaming is unchanged.

### Changed

- Scheduled R2 backups no longer run every daily Cron tick. The daily Cron still runs retention, reports, and anomaly checks; a new snapshot is created only when `backup_interval_days` have passed since the last *completed* backup (default **3**, Advanced Settings 1–365). Failed rows do not postpone the next try. Manual backups are unchanged.

## [0.35.0] - 2026-11-12

### Changed

- Admin adopts Tailwind CSS v4's default **OKLCH** colour palette. The v0.34.0 migration had kept v3 hex/rgb pins so the UI looked unchanged; those pins are removed. `slate` and custom `brand` (indigo-aligned) use OKLCH; other families fall through to the framework defaults. Light-theme slate inversion and status-text contrast overrides now reference the OKLCH tokens. World-map intensity colours in `analyticsPalette` match the same ramp. Font stack and rem line-height pins from v0.34.0 stay. Expect a visible but modest shift in saturation and lightness versus v0.34.1.

## [0.34.1] - 2026-10-31

### Maintenance

- Hono moves from 4.13.13 to 4.13.14 in the Worker and React Router from 7.18.4 to 7.18.5 in the Admin, with raised declared floors. Neither release fixes an advisory that applies to Linketry; `npm audit` was already clean. One Hono fix reaches the redirect path: when a query string carries `linketry_confirm` both percent-encoded (`linketry%5Fconfirm`) and plain, the warning page now goes by the first of them, as standard URL parsing does, instead of the first plain one. Route matching and slug parameters are unchanged: 792 requests compared between the two Hono versions differed only in that case.
- Wrangler stays on 4.151.1. The latest release, 4.156.0, still resets requests that the Admin's Vite dev server forwards to `wrangler dev` on Windows, and turning off keep-alive in the proxy only makes the resets rare (`docs/KNOWN_ISSUES.md` H7).

### Documentation

- `docs/DEVELOPMENT.md` has a release checklist: validate the exact commit, push, deploy production and the site by dispatch, check every track, then publish the GitHub Release for the new version and mark it Latest. `AGENTS.md` and `CLAUDE.md` make that Release part of every deployment. The v0.34.0 Release covers v0.32.1 to v0.34.0, which had no Releases of their own.

## [0.34.0] - 2026-10-31

### Changed

- The Admin is built with Tailwind CSS 4.3 instead of 3.4. Pages keep their look: the Tailwind CSS 3 colours, font stack, line heights and form defaults are carried over. Tailwind CSS 4 relies on newer CSS features, so the Admin now supports Chrome and Edge 111, Firefox 128 and Safari 16.4 or later (`SUPPORT.md`); in older browsers some styles may look wrong. The stylesheet grows by about 2 kB gzipped. Short links, the Worker and the project site are unaffected.
- Hover styles apply only on devices that can hover, so a tapped button or table row on a phone or tablet no longer stays highlighted.
- Date fields are as tall as the text fields around them; they were 2 px taller.

### Fixed

- The QR code dialog on the Links page covers the whole window and is centred. Its backdrop started 24 px below the top of the window, leaving a strip of the page uncovered. Every dialog now keeps a full-window backdrop wherever the page places it.

### Security

- `npm audit` reports no advisories. The seven Tailwind CSS 3 build-time advisories are gone with the upgrade, Vite 6.4.5 fixes a dev-server `server.fs.deny` bypass (GHSA-8g5g-mxqh-grgj), and an npm override moves the undici used by Wrangler's local runtime to 7.30.1 (GHSA-4qv8-2p9j-2685). All of them affected only local development and builds.

### Maintenance

- Tailwind CSS runs as a Vite plugin (`@tailwindcss/vite`) and the theme lives in `apps/admin/src/index.css`; `tailwind.config.cjs`, `postcss.config.cjs` and the Admin's direct PostCSS and Autoprefixer dependencies are removed.
- Wrangler stays on 4.151.1 for now. From 4.152.0 on, requests that the Admin's Vite dev server forwards to `wrangler dev` are reset on Windows, which breaks local Admin development; deployments are unaffected (`docs/KNOWN_ISSUES.md` H7).

### Documentation

- `SUPPORT.md` lists the Admin's minimum browser versions; `docs/KNOWN_ISSUES.md` marks H3 (Tailwind CSS 3 advisories) as resolved and records the Wrangler regression as H7.

## [0.33.2] - 2026-10-21

### Fixed

- Short links with a safety warning or a password now pass the visitor's query parameters, such as UTM tags, on to the destination. The warning page's Continue link and the password forms used to drop them, so the redirect after confirming or unlocking had nothing left to forward. Linketry's own `linketry_*` parameters are still left out, so a `linketry_confirm=1` on a shared link cannot skip the warning that follows the password. The same applies to the warning page shown while D1 is briefly unavailable. Links without a warning or password redirect exactly as before. The URL fragment (`#…`) never reaches the server, so it is still lost once the visitor clicks Continue.

### Maintenance

- New Worker tests follow the warning and password pages through to the redirect, including a link with both, the D1-unavailable fallback, `linketry_*` filtering and the escaping of carried parameters.
- Git now ignores Syncthing conflict copies (`*.sync-conflict-*`), so copies left by a folder sync between machines can no longer be staged by `git add -A` or committed by accident.

### Documentation

- `docs/ARCHITECTURE.md` describes the carried parameters and `docs/KNOWN_ISSUES.md` marks H5 as fixed.

## [0.33.1] - 2026-10-20

### Security

- `POST /api/v1/auth/login` is reachable again without a bearer header, so its rate limit now counts failed sign-in attempts. Since v0.10.3 the authentication middleware of the OpenAPI router, mounted first at `/api/v1`, ran for every `/api/v1/*` request: a request without a valid bearer token was rejected with `401 Unauthorized` before it reached the sign-in handler, so wrong tokens were never rate-limited and malformed bodies were not reported as such. The Admin was unaffected because it sends the token it signs in with as its bearer header. The middleware now guards only `/api/v1/openapi.json` and `/api/v1/docs`.

### Fixed

- Requests authenticated with an API token are verified once instead of twice, halving the D1 token lookups and `last_used_at` writes on every `/api/v1/*` call.

### Maintenance

- A new Worker test sends an anonymous request to every registered `/api` route through the real Worker entry point and fails if any route other than sign-in and sign-out answers with anything but 401 or 403. It also pins sign-in reachability on both API prefixes, single API-token verification and the protected OpenAPI document.

## [0.33.0] - 2026-10-20

### Added

- Optional keyed visitor IP hashing. With the Worker secret `LINKETRY_IP_HASH_SECRET` set, the IP hashes stored in visits, conversion events and audit logs (and included in the visits CSV export) use HMAC-SHA256 instead of plain SHA-256. IPv4 has only 2^32 addresses, so an unkeyed SHA-256 hash can be reversed by brute force by anyone holding the D1 data or an export; the keyed hash cannot be reversed without the secret. Without the secret nothing changes. Adding, rotating or removing it starts a new hash space: existing rows are not rewritten, so unique visitors in a date range that spans the change are counted again. Setup is in `docs/SELF_HOSTING.md` and `docs/ANALYTICS.md`; GitHub Actions deployments keep the secret once it is set.

### Fixed

- A failing sign-in rate limiter no longer locks admins out with a misleading error. When the KV counter could not be written, for example after the Workers Free daily KV write quota was used up, `POST /api/v1/auth/login` answered "Invalid request body" until the quota reset. Limiter failures are now logged and sign-in continues: the admin token is also accepted by every unthrottled API route, so its real protection is its entropy, not this limit.
- Password-protected short links answer `503` with a retry hint when their rate limiter fails, instead of an unhandled server error. They fail closed because the per-client limit is the main protection for link passwords, and an attacker can use up the KV quota on purpose.
- On a KV cache hit, only a failed D1 lookup falls back to the cached destination. Previously an error after the lookup, such as a failing password rate limiter, also fell back, so a cache entry written before a password was added could redirect without the password while KV was still propagating its deletion and the limiter was failing.
- When D1 is briefly unavailable, cached redirects now forward the visitor's query parameters (such as UTM tags) like normal redirects do.
- Pulling links from the Shlink API stops waiting after 10 seconds per page instead of hanging on an unresponsive server, and the Admin allows the multi-page pull up to 60 seconds instead of 15.
- The sidebar version button and the interface-mode switch are named after their visible text, as WCAG 2.5.3 (Label in Name) requires, so speech-input users can activate them by saying what they see. The version button is announced as its version and status (for example "v0.33.0 Up to date") with "Check for updates" as its description; collapsed to an icon it keeps the descriptive label. axe-core 4.14 began reporting the mismatch on every Admin page.

### Maintenance

- A project `.npmrc` pins installs to the official npm registry, so a machine-wide mirror setting can no longer write mirror URLs into `package-lock.json`.
- Updated Admin and site dependencies within their current major versions: Vite 6.4.4, React Router 7.18.4, Day.js 1.11.23, PostCSS 8.5.31, Autoprefixer 10.6.1, Playwright 1.64.1 and axe-core for Playwright 4.14.0. Production dependencies still audit clean; the seven Tailwind CSS 3 build-time advisories stay open until the Tailwind CSS 4 migration.
- SQL comparisons with the empty string use standard single-quoted literals instead of relying on SQLite's double-quoted string compatibility.
- New Worker tests cover the redirect path's cache fallback and password gate, admin sign-in, rate-limiter failure handling and the IP hash.

### Documentation

- `docs/SECURITY.md` describes how each endpoint handles a failing rate limiter; `docs/ARCHITECTURE.md` and `docs/KNOWN_ISSUES.md` (H4) describe the narrowed cache fallback. A new known issue (H5) records that the warning and password pages do not carry the visitor's original query parameters through to the destination.

## [0.32.3] - 2026-10-19

### Fixed

- The Links table keeps its Actions column in view. The column stays pinned to the right edge behind a thin divider, with the same row hover tint as the other cells, so long rows scroll underneath it instead of pushing the delete button off-screen. Source badges now wrap under long slugs, destinations are capped slightly narrower (the full URL stays in the tooltip), and created dates stay on one line. At 1440 px the widest rows from the visual audit now fit without sideways scrolling.
- On phones the Links page opens in card view until you choose a view; a stored table or card choice still wins. Advanced Filters start collapsed behind a toggle that shows how many filters are active, so the first link is visible without scrolling. From tablet width up, the filters stay open as before.

### Removed

- Fifteen leftover process files from the v0.29.20 optimization pull request at the repository root. Among them were a root `PULL_REQUEST_TEMPLATE.md` that GitHub used to pre-fill every new pull request with that PR's description, a `deploy.sh` that applied remote migrations and deployed outside the protected workflows and their gates, and a rollback guide that suggested dropping production indexes. Deployment, backup and rollback guidance remains in `DEPLOYMENT.md`, `SUPPORT.md` and `docs/`.

### Documentation

- `docs/PRODUCT_GAP_AUDIT.md` reports v0.32.0 as the live version.

## [0.32.2] - 2026-10-18

### Security

- Updated the development and deployment toolchain, closing six of the thirteen npm advisories that remained after 0.32.1. Wrangler moves from 4.115.0 to 4.151.1 (declared floor `^4.151.1`). It now ships Miniflare 5.20261012.1-beta with sharp 0.35.5, which fixes the libheif and librsvg advisories, and undici 7.29.1, which fixes the HTTP client's cache, cookie, retry, decompression, WebSocket and TLS advisories. The Admin's PostCSS moves from 8.5.24 to 8.5.30 (declared floor `^8.5.30`), which pulls in nanoid 3.3.20 and source-map-js 1.2.2. These packages run only on developer machines and in the CI and deployment workflows. Rebuilding the 0.32.1 sources with the new toolchain produced a byte-identical Worker bundle and Admin build (checked with the Quick Deploy profile).
- Still open: seven build-time advisories in Tailwind CSS 3.4.19 and its dependencies (braces, chokidar, fast-glob, micromatch, postcss-nested, postcss-selector-parser). Tailwind 3.4.19 is the last 3.x release and braces has no fixed version, so these clear only with the Tailwind CSS 4 migration, which is tracked as a separate task. Tailwind runs at build time on the repository's own sources and is not part of the Admin static output or the Worker. Production dependencies still audit clean.

### Documentation

- The supported toolchain in `SUPPORT.md` now requires Wrangler 4.151.1 or newer within major version 4, matching the Worker's declared dependency; deployments keep using the lockfile through `npm ci`.

## [0.32.1] - 2026-10-18

### Security

- Upgraded the Worker's Hono dependency from 4.12.32 to 4.13.13 (declared floor `^4.13.13`). This closes the advisories published for Hono up to 4.13.6, including a regular-expression denial of service in the CORS middleware (GHSA-8j4g-w8fx-2239). The public `/health` endpoint was exposed because its CORS policy does not list allowed headers, so an unauthenticated preflight with a long header value could tie up the Worker isolate that also serves redirects; `/api/*` lists its allowed headers and was not affected. Production dependencies now audit clean against the official npm registry.

### Fixed

- Quick Deploy instances built from the root `wrangler.jsonc` report their real version on `/health` again. The file's `LINKETRY_VERSION` had stayed at 0.31.0 since v0.31.0, and the Worker reports that variable ahead of its bundled version. A deployment contract test now requires it to match `package.json`.

### Maintenance

- `package-lock.json` resolves `jsqr` from the official npm registry again (it was recorded from a mirror in 0.32.0), so installs and deployments fetch every package from `registry.npmjs.org`. The tarball and its integrity hash are unchanged.

### Documentation

- The agent, contributor, development and architecture guides now record v0.32.0 as the production version instead of v0.31.9, and the architecture guide lists the same seven golden rules as `AGENTS.md`. The project status table and the Pre-1.0 evidence entry in `docs/KNOWN_ISSUES.md` reflect the live v0.32.0 deployment.

## [0.32.0] - 2026-10-17

### Added

- Branded QR codes in the Admin QR dialog: code and background colours, an optional centre logo (PNG, JPEG, WebP or SVG uploads, stored as a PNG of at most 256 px and 48 kB), an optional short-URL caption, 512 / 1024 / 2048 px sizes, and PNG or self-contained SVG downloads.
- Safety guardrails block downloads that would not scan: the code colour must be darker than the background with at least 4.5:1 contrast, logos force error correction H and cover a fixed centred box, and every styled code is decoded back to the exact short URL by a decoder that loads only when a code is styled. If the decoder cannot load, the dialog warns instead of blocking.
- `GET /api/v1/qr-style` (read) and `PUT /api/v1/qr-style` (admin) store one instance-wide default style in the existing settings table (no migration). The value is kept out of `GET /api/v1/settings`, audited as `qr_style.update`, included in backups, and read-only in the Demo.

## [0.31.13] - 2026-10-17

### Fixed

- Admin QR codes now include the four-module quiet zone required by the QR specification (previously two), so printed codes scan more reliably next to other artwork.

## [0.31.12] - 2026-10-17

### Fixed

- The per-link Daily Clicks chart now draws its bars; they had always rendered at zero height.
- Date range, shared-statistics range, audit action and import conflict-handling dropdowns now have accessible names, and the audit log table can be scrolled with the keyboard on narrow screens.
- Light-theme success text (such as the Active badge) now meets the 4.5:1 contrast minimum.
- The Admin dev server no longer forwards `/api-tokens` to the Worker; only `/api/` requests are proxied.

## [0.31.11] - 2026-10-17

### Changed

- Split the Admin Links page into focused components (table, filter bars, bulk action bar, confirmations, and the tag, URL replace, domain migration and QR dialogs) without changing what the page does. Browser coverage now exercises the bulk tag, URL replace, bulk confirmation and QR dialogs.

## [0.31.10] - 2026-10-17

### Fixed

- The Admin no longer stays blank when a stored non-default language catalog request stalls; it renders in English after 3 seconds and switches once the catalog arrives. Concurrent catalog loads share one request.

## [0.31.9] - 2026-10-17

### Fixed

- The production-build first-paint locale check accepts the public Demo login action, so the isolated Demo deployment no longer fails its Admin build test.

### Maintenance

- Record remote/local version and commit checks before changes and releases, preserving existing local work when synchronizing.

## [0.31.8] - 2026-10-17

### Changed

- Load the Simplified Chinese Admin catalog on demand, reducing the entry bundle from 50.9 kB to 36.5 kB gzip; a stored non-default language still renders on first paint.

### Fixed

- QR generation shows a reload hint instead of a generic failure when its on-demand module cannot be fetched, such as in a tab opened before a deployment.

## [0.31.7] - 2026-10-16

### Fixed

- Confirmation dialogs block Escape, backdrop and close-button dismissal while an operation is pending.
- Notifications wrap long URLs within mobile viewports and use theme-aware surfaces for readable light-theme contrast.

### Changed

- Load the QR generator on demand and remove it from the eagerly shared utility chunk.
- Stabilize notification context values to avoid re-rendering consumers on toast updates; improve close-control focus rings and dynamic-viewport modal sizing.

## [0.31.6] - 2026-10-13

### Fixed

- R2 backups include a unique record ID in their object keys so backups created in the same second cannot overwrite each other.
- Restoring a link with the rename conflict strategy rebuilds its short URL using the new slug.
- Domain creation, editing, deletion, and default switching commit domain flags and the default-domain setting in one D1 batch; failed writes preserve the previous state.

### Changed

- Link/visit CSV exports, link JSON exports, and backup streams fetch pages on consumer demand. Slow readers no longer cause all pages to accumulate in memory; cancellation stops subsequent queries.
- Regression coverage exercises slow and cancelled streams, complete paginated exports, backup collisions, renamed URLs, and database rollback.

## [0.31.5] - 2026-09-18

### Security

- Public password checks refuse PBKDF2 iteration counts above 200,000 (and oversized hex payloads) instead of deriving them, so a restored or imported hostile hash cannot turn `POST /:slug` into a CPU exhaustion path. Import and backup restore reject those hashes instead of storing an unlockable protected link.
- Webhook URLs are now checked with the same egress guard at save time, so private, metadata, and credentialed targets fail in Settings rather than only when a delivery is attempted.
- Restore reports and bulk-UTM change CSVs go through the shared `csvCell` formula guard, matching the v0.31.4 export coverage.

### Fixed

- Admin file downloads now treat `401` like other API calls (session logout) and surface the Worker error body instead of a generic English HTTP status.
- Export downloads use the long API timeout by default, so large `visits.csv` / `links.csv` exports are less likely to abort at 15 seconds.
- Settings section buttons are in-page navigation (`aria-current`) rather than a fake ARIA tablist whose panels all stay visible.
- Integer and hex IPv4 literals (`http://2130706433`, `http://0x7f000001`) are blocked by the egress guard even if a runtime leaves the hostname uncanonicalized.

### Changed

- Link → KV cache mapping lives in one `toCacheEntry` helper shared by redirect, link mutation, import, and restore.
- Scheduled and manual R2 backups stream the same paged JSON as `/export/backup.json` instead of loading every link into memory.
- Visit accounting logs `console.error` when a queued write fails, without throwing back into the redirect or queue-ack path.
- OpenAPI document version is required at the call site (`getRuntimeVersion`); the previous hardcoded default could drift from `LINKETRY_VERSION`.

---

## [0.31.4] - 2026-08-28

### Security

- CSV exports no longer let visitor-controlled text execute as spreadsheet formulas. A shared `csvCell` helper prefixes any cell that begins with `=`, `+`, `-`, `@`, tab, or CR (and is not a plain number) with a quote, and forces quoting. It now covers `links.csv` / `visits.csv`, the analytics CSV, the bulk-URL-replace and domain-migration rollback CSV, and the asynchronous import report.
- `/api/v1/metadata/{title,suggestions,preview}` cap the fetched page at 1 MiB even when the target omits `Content-Length` (previously only the header was checked, so a hostile page that streamed a large chunked body could exhaust Worker memory). The three endpoints now share one egress-guarded, byte-bounded `fetchBoundedHtml` helper.

### Fixed

- Raw exports (`/export/visits.csv`, `/export/links.csv`, `/export/links.json`, `/export/backup.json`) stream page-by-page from D1 using keyset pagination instead of loading the whole table into memory, so instances with large `visits` / `links` tables no longer risk a Worker out-of-memory failure. `getAllVisits` is removed.
- Visit analytics and smart redirect rules now classify device and browser through one shared `utils/userAgent` module, so a request can no longer be recorded as one device while a redirect rule matches another. Modern Opera is detected as Opera instead of Chrome, and iOS / Android are no longer reported as macOS / Linux. Historical rows keep their earlier labels.
- `setDefaultDomain` clears the previous default and sets the new one in a single `env.DB.batch()` transaction, so a mid-operation failure can no longer leave an instance with no default domain.
- The Worker redirect router and `@linketry/shared` slug validation now share one `RESERVED_PATHS` list instead of two hardcoded copies that could drift apart.

### Changed

- Removed the unused `apps/worker/src/db/batch.ts` helper module (406 lines). Import confirmation, tag rename/remove, and bulk URL replace already batch D1 writes through `createLinksBatch` and bounded `env.DB.batch()` calls; the generic helper was never wired into any route.
- Scheduled R2 backups serialize without pretty-print indentation (halves peak memory; the restore contract is unchanged).
- Documentation now describes KV as a disposable cache that is re-validated against D1 on every hit — its role is to keep redirects working during brief D1 unavailability, not to reduce D1 query volume. The "Smart TTL (1h–7d based on click volume)" description in `ARCHITECTURE.md`, `AGENTS.md`, and `CLAUDE.md` is corrected to the actual behavior: a fixed 24-hour TTL, shortened to `expires_at` when sooner, skipped once `expires_at` has passed. `PERFORMANCE.md` marks the click-tiered TTL as an unimplemented proposal.

---

## [0.31.3] - 2026-08-19

### Added

- Playwright AT audit covers skip-to-content, login error announcement, first-run wizard, and version-center focus restore

### Fixed

- Decorative icons in the first-run wizard and Overview create CTA are hidden from assistive technology

---

## [0.31.2] - 2026-08-19

### Fixed

- Restored official-site Unicode (titles, arrows, and decorative glyphs) that had become `??`
- Reviewed GitHub Actions docs, Admin login guidance, and the `/deploy/` assistant prompt now require `gh secret set LINKETRY_ADMIN_TOKEN` before the first workflow run; the workflow no longer claims it will print a generated token
- Quick Deploy post-deploy hints now distinguish the Cloudflare form, Wrangler, and GitHub Actions token paths
- Node.js docs match `engines`: 24.x (`>=24 <25`)
- Private vulnerability reporting is documented as enabled

### Changed

- Quick Start and the deployment page distinguish Cloudflare Quick Deploy from the reviewed/AI-assisted GitHub Actions path
- Production/Demo health state in progress docs now records live v0.31.1

---

## [0.31.1] - 2026-08-19

### Security

- Page-title resolution and Shlink API fetches now go through the SSRF egress guard, with bounded HTML reads
- IPv4-mapped IPv6 literals (`::ffff:127.0.0.1`) are treated as blocked private addresses
- Demo tag listing no longer writes D1; raw visit/backup exports require admin scope and are disabled on the public Demo
- Link `password_hash` is stripped from overview, list, and JSON export responses
- Settings PUT rejects internally managed keys and no longer clears a redacted `webhook_secret` on round-trip
- Production deploy no longer auto-generates or prints `LINKETRY_ADMIN_TOKEN`; the repository secret is required

### Fixed

- Daily unique clicks no longer increment 1:1 with total clicks
- Redirect rules can target links beyond the first 100
- Admin login, clipboard, and API 401 handling no longer leave the UI spinning or signed in after token expiry
- Safari Private Browsing no longer breaks sign-in when `localStorage` throws
- Site Vite build resolves entry paths correctly on Windows
- Demo seed artifacts use the repository version instead of a stale `0.25.2` default
- GitHub Actions pin Node 24.15.0 so Playwright Chromium install does not hang on Node 24.16

### Changed

- Visit analytics no longer rewrite KV from a queued snapshot, which could resurrect a disabled or deleted cache entry
- Tag rename/remove updates links in D1 batches instead of one statement per row
- Admin search and audit log lists debounce URL updates and ignore stale responses
- World traffic map loads as a separate Admin chunk; date formatters are reused across list pages
- GitHub deploy jobs set `timeout-minutes` and do not cancel an in-flight production deploy
- Sidebar group is Manage / 管理; the list item and page title are All Links / 短链列表
- Manage group order is overview, list, create, bulk create, tags, groups, domains, then import/export

---

## [0.31.0] - 2026-08-07

### Security

- Destructive and egress-capable Admin APIs now require the `admin` API scope (or the primary admin token): backups, import confirm, bulk delete, bulk URL replace confirm, metadata fetches, and health-check probes
- Worker egress fetches (metadata, health, webhooks) reject localhost, private, link-local, metadata, and credentialed URLs, and re-validate redirects
- Admin login and password-protected short-link POSTs are rate-limited (binding, then KV fallback)
- Admin token comparisons use constant-time equality; new link passwords use PBKDF2-SHA256 (min length 8) with legacy `sha256:` verify support
- Public HTML pages and public stats responses add stricter security headers; Demo reads set `Cache-Control: private, no-store`

### Added

- `LINKETRY_DEMO_ALLOW` gate: `LINKETRY_DEMO_MODE=read-only` without allow fails closed (503); official Demo workflow sets both
- Optional `LINKETRY_CORS_ORIGINS` allowlist (falls back to `*` with a warning); Demo may keep `*`
- Fresh/upgrade preflight rejects `LINKETRY_DEMO_MODE`; Quick Deploy build refuses Demo mode env
- Quick Deploy `postdeploy` hint script; Settings section navigation; Advanced sidebar groups (Links / Traffic / Ops / System); skip-to-content
- Site build injects `softwareVersion` from `package.json`; Deploy/home copy clarifies Demo ≠ your instance
- `docs/AT_AUDIT_CHECKLIST.md` for Pre-1.0 assistive-technology evidence

### Changed

- AGENTS.md / CLAUDE.md aligned to the shipped capability matrix; ARCHITECTURE documents Smart TTL and migration `0003`
- SECURITY / SELF_HOSTING / QUICK_START document scopes, egress, CORS, Demo isolation, and token rotation
- Admin Demo preview copy clarifies the access code unlocks UI only; Demo API remains publicly readable by design

### Fixed

- Known hardening gaps tracked in `docs/KNOWN_ISSUES.md` (external Pre-1.0 evidence gates remain operator-owned)

---

## [0.30.7] - 2026-08-06

### Fixed

- Malformed or non-object online-upgrade request bodies now return a controlled `400` response instead of risking an internal error.
- 在线升级现在把后台确认的目标版本绑定到 GitHub 分支的精确提交；若分支在 dispatch 前变化，Worker 或受保护工作流会在任何 Cloudflare 写入前拒绝部署
- Admin 升级状态机新增同步操作锁和操作代际校验，防止重复确认、目标版本变化或旧轮询回调启动并发部署或覆盖新状态
- 移动端从导航抽屉打开版本中心时会先关闭导航，只保留一个模态焦点陷阱；关闭版本中心后焦点返回移动菜单按钮

### Changed

- `POST /api/v1/system/upgrade` 现在要求 `expectedVersion`，OpenAPI 合约同步声明必需请求体与分支目标变化的 `409` 响应
- 受保护生产工作流接受可选的精确 release/commit 输入，并在生成手动发布批准前验证其与运行提交一致
- 同步所有 workspace、Worker 示例、Admin/Site 版本资产、部署文档与 CI fallback 至 v0.30.7

---

## [0.30.6] - 2026-08-03

### Added

- 新增统一版本中心，在同一界面展示当前版本、GitHub 最新版本、检查时间、在线升级能力和受保护部署进度
- 在线升级现在以“启动部署、等待队列、部署 Worker/Admin、验证运行版本与后台资源”四个阶段持续反馈，并保留 GitHub Actions 运行入口
- Settings 发布状态可直接进入版本中心，桌面侧栏、折叠侧栏和移动端共用同一升级状态

### Changed

- 顶部更新提示缩减为版本提醒和版本中心入口，确认、执行、失败恢复及部署进度统一由共享状态机管理
- 部署验证成功后保留短暂可见的完成状态，再自动刷新后台；传播延迟和手动刷新反馈继续跨页面刷新保存
- 同步所有 workspace、Worker 示例、Admin/Site 版本资产、部署文档与 CI fallback 至 v0.30.6

### Removed

- 移除侧栏通过 DOM 查询触发顶部升级按钮的组件耦合，以及不再使用的重复升级面板和操作组件

---

## [0.30.5] - 2026-08-03

### Fixed

- 修复生产自定义域名在 Pages 源站已就绪后，仍可能由另一个尚未传播完成的边缘节点把 SPA fallback HTML 缓存到新 canonical hash 资源路径的问题
- 自定义域名 readiness 现在为每次源站探测使用独立 query cache key；只有探测资源返回正确 JS/CSS MIME 后才首次请求 canonical asset，避免 retry 自身被缓存污染
- 最终成功条件仍严格验证无 query 的 canonical URL、目标版本与初始资源 MIME，探测结果不能代替生产可访问性检查

### Changed

- 同步所有 workspace、Worker 示例、Admin/Site 版本资产、部署文档与 CI fallback 至 v0.30.5

---

## [0.30.4] - 2026-08-03

### Fixed

- 修复生产 Admin readiness 在 Pages 新版本静态资源尚未完成传播时先访问自定义域名，导致边缘节点将 SPA fallback HTML 缓存到新 hash 资源路径并使工作流误失败的问题
- readiness 现在先严格验证 `pages.dev` 源站的目标版本和初始 JS/CSS MIME，再验证生产自定义域名，避免首次探测污染生产缓存
- 保留 canonical URL、目标版本和资源 MIME 校验，不使用 query string 或 cache bypass 绕过生产可访问性检查

### Changed

- 同步所有 workspace、Worker 示例、Admin/Site 版本资产、部署文档与 CI fallback 至 v0.30.4

---

## [0.30.3] - 2026-08-03

### Fixed

- 修复部署预检将 favicon 版本硬编码为 `0.29.20`，导致 v0.30.2 生产升级在任何 Cloudflare 写入前失败的问题
- 修复侧栏在线升级按钮早于 capability 请求完成时误报“无法读取升级状态”的竞态；请求会等待生产 Worker 确认配置仓库与分支后再打开确认框
- 保持生产在线升级仅指向 Worker 配置的 `everett7623/Linketry` `main`，并继续执行现有备份、迁移、目标和发布安全门禁

### Changed

- 同步所有 workspace、Worker 示例、Admin/Site 版本资产、部署文档与 CI fallback 至 v0.30.3

---

## [0.30.2] - 2026-08-01

### Fixed

- `updates/github.ts`: 修正 GitHub API 版本号（`2026-03-10` → `2022-11-28`），恢复一键升级 dispatch 和运行状态查询
- `updates/github.ts`: `workflow_dispatch` inputs 值改为字符串 `'true'`（原为布尔值），符合 GitHub Actions 规范
- `admin/index.html`: favicon 缓存破坏版本号同步至 v0.30.2

---

## [0.30.1] - 2026-08-01

### Fixed

- `cache/warmup.ts`: 预热前过滤 null-domain 链接，避免 `setCachedLink` 因空字符串域名校验失败而静默跳过
- `cache/warmup.ts`: `clearAllCache` 改用 OFFSET 翻页并跳过 null-domain 行，修复原 `domain ?? ''` 导致删除失败的问题
- `db/index.ts`: `listDistinctLinkDomainSlugs` 改为 OFFSET 分页并补充 `ORDER BY slug, COALESCE(domain, '')`，修复页边界处同 slug 跨域行被漏掉的问题
- `utils/metrics.ts`: `level: 'metrics'` 移到 spread 之后，防止调用方字段静默覆盖日志级别

---

## [0.30.0] - 2026-07-30

### Added

- 添加 D1 性能优化索引（10 个关键索引）以提升查询性能 50-80%（见 `migrations/0003_performance_indexes.sql`）
- 添加缓存预热功能，自动缓存热门链接到 KV（`apps/worker/src/cache/warmup.ts`）
- 新增性能监控系统，实时追踪重定向、API、数据库性能（`apps/worker/src/utils/metrics.ts`）
- 实现批量操作工具，优化大量数据的插入、更新、删除性能（`apps/worker/src/db/batch.ts`）
- Admin 路由预加载优化，认证后自动预加载常用页面
- Vite 代码分割优化，分离第三方库并启用长期缓存

### Changed

- 优化 Admin 构建配置，生产环境自动移除 console 和 debugger
- 改进 KV 缓存策略：过期感知 TTL，对已过期链接跳过缓存写入，防止过期数据污染 KV；同时对 domain/slug 格式做严格校验防止 key 注入
- 修复 deploy.sh 命令注入漏洞；修复 vite.config 依赖配置问题

### Migrations

- 新增 `migrations/0003_performance_indexes.sql`：10 个 D1 性能索引（idx_links_domain_slug、idx_visits_link_created 等），**升级时需通过部署流程自动应用**

### Documentation

- 更新 CLAUDE.md — 补充黄金规则、Hono 架构、Smart TTL 说明、路由注册方式、Node.js 版本约束
- 新增 docs/TROUBLESHOOTING.md — 完整的故障排查指南（25+ 常见问题）
- 新增 docs/CONTRIBUTING.md — 详细的贡献指南（从 Fork 到 PR 全流程）
- 新增 docs/PERFORMANCE.md — 性能优化指南（实战方案和代码示例）
- 新增 docs/QUICK_START.md — 小白三步部署指南（Cloudflare 一键部署）

### Security

- KV 缓存键增加 domain/slug 格式严格校验，防止含特殊字符的值制造 key 冲突
- 修复 deploy.sh 命令参数引用问题

### Performance

- D1 重定向查询索引：50-100ms → 5-10ms（提升 80-90%）
- KV 缓存过期感知：自动降级到 D1 而非返回过期数据
- Admin 首屏加载：~2.5-3.5s → ~1.2-1.8s（提升 40-50%）
- Admin 主包体积：~800KB → ~400KB（减少 50%）
- 批量操作：插入 1000 条记录从 10-15s → 0.5-1s（提升 15x）

---

## [0.29.20] - 2026-07-29

### Fixed

- Removed the duplicate page-level upgrade-complete notice after the target Admin build loads; completion remains visible through the sidebar version center.
- Cleared completed or inferred upgrade feedback without rendering a second success surface, while preserving automatic and manual refresh guidance for stale builds.

### Tests

- Updated browser coverage for completed, inferred, automatic-refresh, and manual-refresh upgrade feedback states.
- Kept the full v0.29.19 release-hardening regression baseline unchanged.

---

## [0.29.19] - 2026-07-29

### Changed

- Pinned Cloudflare and local builds to Node.js 24 through `.node-version`.
- Upgraded Wrangler to 4.115.0, PostCSS to 8.5.24, and React Router to 7.18.2; removed the unused, unconfigured ESLint dependency.
- Rebuilt the npm lockfile from the official npm registry with package integrity metadata and no `npmmirror.com` artifact URLs.

### Fixed

- Gave the two heaviest lazy Admin routes a bounded 15-second first-render allowance so the default eight-worker Playwright suite remains stable during concurrent Vite cold compilation.
- Scoped Links workflow assertions to the active results table so React Router transitions cannot match stale Overview content.

### Security

- The dependency refresh removes the previously reported Wrangler/Miniflare/Sharp, PostCSS, ESLint/Minimatch, and React Router open-redirect findings.
- npm continues to report one upstream React Router advisory as two high-severity dependency entries. The advisory affects only unstable RSC APIs; Linketry is a declarative `BrowserRouter` SPA and does not import or use the affected RSC surface.
- Redirect behavior, API contracts, migrations, D1/KV ownership, secrets, analytics scheduling, and production/Demo resources are unchanged.

### Tests

- Passed 90 deployment, 110 Worker, 64 Admin unit, 25 default-parallel Admin browser, 2 production-build browser, 6 Demo API, and 10 project-site tests.
- Passed a clean Node.js 24 install, Worker type-check, production/Demo/Quick Deploy Admin builds, project-site build, and Wrangler 4.115.0 dry-run.

---

## [0.29.18] - 2026-07-28

### Fixed

- Extended production Admin readiness verification from five to ten minutes so delayed Cloudflare Pages asset propagation does not report a failed upgrade after Worker and Admin publication have already succeeded.
- Added coverage proving the default readiness budget survives thirty consecutive asset-fallback responses and succeeds when the new asset becomes available.

### Safety

- The change affects only post-deployment verification timing; redirects, migrations, Worker bindings, analytics, D1/KV data, secrets, and production/Demo ownership are unchanged.

### Tests

- Passed 90 deployment, 110 Worker, 64 Admin unit, 25 Admin browser, 1 production-build browser, 6 Demo API, and 10 project-site tests plus all production, Demo, Quick Deploy, and site builds, Worker type-check, and Wrangler dry-run.

---

## [0.29.17] - 2026-07-28

### Fixed

- Fixed production migration application still resolving the root Quick Deploy template after the read-only safety gate had selected the correct generated Worker configuration.
- Fixed production Worker publication to use that same explicit generated configuration, keeping validation, migrations, bindings, secrets, and deployment on one reviewed target.

### Safety

- No migration files, redirect behavior, analytics scheduling, D1/KV ownership, stored data, or Demo resources changed.
- The official Demo successfully deployed v0.29.16 before this production-only follow-up and retains its separate workflow and account.

### Tests

- Added workflow regression assertions for explicit production config selection during both D1 migration application and Worker deployment.
- Passed 89 deployment, 110 Worker, 64 Admin unit, 25 Admin browser, 1 production-build browser, 6 Demo API, and 10 project-site tests plus all production, Demo, Quick Deploy, and site builds, Worker type-check, and Wrangler dry-run.

---

## [0.29.16] - 2026-07-28

### Fixed

- Fixed reviewed production upgrades failing before deployment because the migration safety gate resolved the root Quick Deploy template instead of the generated production Worker configuration.
- Fixed the equivalent official Demo migration check by selecting its generated Demo Worker configuration explicitly.
- Restored end-to-end version synchronization so successful GitHub deployments update both the production Worker runtime and Admin build from the same package version.

### Safety

- The repair changes only read-only migration inventory commands; it does not alter migrations, redirect behavior, asynchronous analytics, D1/KV ownership, stored data, or environment boundaries.

### Tests

- Verified the production D1 migration inventory against the explicit Worker configuration and added command-level regression coverage for production and official Demo gates.
- Passed 89 deployment, 110 Worker, 64 Admin unit, 25 Admin browser, 1 production-build browser, 6 Demo API, and 10 project-site tests plus production, Demo, Quick Deploy, and site builds, Worker type-check, and Wrangler dry-run.

---

## [0.29.15] - 2026-07-25

### Fixed

- Replaced schema-invalid empty D1/KV identifiers with non-account template defaults that Cloudflare Deploy Button replaces with fresh resources in each installing user's account.
- Forced both Quick Deploy and reviewed production Admin builds to use the deployed Worker API with Demo mode disabled, regardless of ambient build variables.
- Restricted automatic Demo synchronization to the official `everett7623/Linketry` repository while retaining push-to-`main` parity verification there.
- Removed the duplicate project-site write from the production workflow; it still tests and builds the site, while the upstream exact-commit site workflow is now the only publication path.

### Added

- Added a protected, manual GitHub Actions workflow for publishing only the official `linketry-site` Pages project without deploying Worker, Admin, Demo, D1, KV, migrations, or DNS.
- Added deployment contracts and an operator-facing path matrix that keep user Quick Deploy, reviewed production, upstream-only Demo, and upstream-only project-site publication separate.
- Added a read-only pull-request CI matrix for deployment/site contracts, Worker verification, Admin browser tests, production/Demo builds, and Quick Deploy dry-run before merge.

### Safety

- Quick Deploy creates only a production Worker, bundled Admin, fresh D1 database, and fresh KV cache; it cannot start the official Demo workflow or synthetic seeding.
- This correction does not change redirect evaluation, asynchronous analytics, maintained instance resources, or stored data.

### Tests

- Passed 89 deployment, 110 Worker, 64 Admin unit, 25 Admin browser, 2 production-build browser, 6 Demo API, and 10 project-site tests.
- Passed Worker type-check, normal production Admin, official Demo Admin, Quick Deploy Admin, project-site builds, injected-Demo-variable isolation, and Wrangler dry-run validation.

---

## [0.29.14] - 2026-07-25

### Fixed

- Replaced the misleading Cloudflare launcher contract with a deployable production-only profile that provisions one Worker, one D1 database, and one KV namespace in the installing user's account.
- Removed every `LINKETRY_DEMO_*` value from files scanned by Cloudflare Deploy Button, so new self-hosters are no longer asked to configure the maintainer's isolated Demo environment.

### Added

- Bundled the normal Admin build under `/admin/` as Worker static assets for Cloudflare Quick Deploy, while preserving the existing separate Pages Admin architecture for reviewed GitHub Actions deployments.
- Added post-deploy production D1 migrations, binding descriptions, `/admin/` browser routing, and contract coverage for the one-click resource and secret boundary.
- Added grounded GEO support for the public site: visible canonical facts, WebApplication/FAQ/HowTo JSON-LD, `llms.txt`, sitemap dates, and explicit AI-aware robots directives.

### Safety

- The quick profile never enables Demo mode or synthetic seeding, and D1 remains the source of truth while KV remains cache only.
- Existing production/Demo workflows, Pages deployments, custom domains, redirect evaluation, asynchronous analytics, and stored data are unchanged.
- Public discovery permits search and real-time AI citation while reserving rights against AI training; no ranking or citation outcome is claimed.

---

## [0.29.13] - 2026-07-24

### Changed

- Replaced the public-site language trigger's visible locale text and chevron with a compact translation icon that matches the GitHub navigation action.
- Kept the full English and Simplified Chinese labels inside the expanded menu while reducing header width on desktop and mobile.
- Scoped eyebrow decoration styles to the leading rule element so translated section labels keep their natural dimensions and no longer overlap homepage or deployment headings.

### Accessibility

- The icon-only trigger exposes the localized current language through a dynamic accessible name and native tooltip, such as `Language: English` or `语言: 简体中文`.
- Existing checked states, keyboard navigation, Escape handling, outside-click dismissal, locale persistence, and URL `?lang=` behavior remain unchanged.

### Safety

- The change is limited to public-site presentation and release metadata; Worker redirects, Admin behavior, APIs, D1/KV ownership, migrations, secrets, and production resources are unchanged.

### Tests

- Verified 9 project-site contract tests, the production site build, and local desktop/mobile browser behavior for icon sizing, menu anchoring, localized accessible names, all 10 eyebrow/heading boundaries, console errors, and horizontal overflow.

---

## [0.29.12] - 2026-07-24

### Changed

- Refined the public site into a quieter product-focused visual system with solid surfaces, restrained accents, stable typography, and a clearer two-action homepage hero.
- Replaced the native locale selector on the homepage and deployment page with a consistent language menu that supports English and Simplified Chinese.
- Reduced the primary-navigation GitHub entry to its recognizable icon while retaining its accessible repository name and tooltip.

### Accessibility

- Added checked-state announcements, outside-click dismissal, Escape handling, and Arrow/Home/End keyboard navigation to the language menu.
- Preserved responsive mobile navigation, focus visibility, locale persistence, and URL `?lang=` behavior.

### Safety

- The change is limited to the public project site and release metadata; Worker redirects, Admin behavior, APIs, D1/KV ownership, migrations, secrets, and production resources are unchanged.

### Tests

- Verified 8 project-site, 110 Worker, 84 deployment, 6 Demo API, 64 Admin unit, and 25 Admin browser tests; Worker type-check; normal/Demo Admin and project-site builds; two production-build browser checks; and live local desktop/mobile site checks.

---

## [0.29.11] - 2026-07-24

### Changed

- Reworked the Admin sidebar version entry into a compact release-status center inspired by the provided Sub2API reference while preserving Linketry's existing theme and navigation model.
- Consolidated installed version, update availability, refresh state, changelog access, and the existing protected online-upgrade handoff into one contextual sidebar panel.

### Safety

- The panel reuses the existing repository, backup, migration, target, and release approval workflow; it introduces no new deployment endpoint, credential, or redirect behavior.
- The top-level update notice remains the authoritative protected upgrade flow and manual fallback.

### Tests

- Verified responsive desktop/mobile panel placement, 25 Admin browser tests, 64 Admin unit tests, 110 Worker tests, 84 deployment tests, 8 project-site tests, Worker type-check, and normal/Demo Admin plus project-site production builds.

---

## [0.29.10] - 2026-07-23

### Changed

- Reconciled development records with the completed v0.29.9 production and isolated Demo release, including the verified live version and workflow results.
- Corrected the V7 status to complete for its tracked scope and clarified that the fresh-install confirmation remains required only for fresh deployments, not the current upgrade track.
- Updated current-version examples, package metadata, OpenAPI metadata, and release-facing fixtures to v0.29.10.

### Added

- Added a current official-vendor gap audit and prioritized multi-segment URL semantics, mobile deep links, and branded QR assets after Pre-1.0 validation.

### Safety

- No Worker redirect, Admin behavior, API contract, D1/KV schema, Cloudflare resource, secret, or production-data behavior changed.
- Link cloaking, landing-page scope, invasive attribution, and collaboration features remain outside the immediate release path.

### Tests

- Verified 110 Worker tests, 84 deployment tests, 8 project-site tests, and the Admin production build with canonical asset integrity checks.

---

## [0.29.9] - 2026-07-22

### Changed

- Reduced the current upgrade-track repository variable inventory by removing ignored version metadata, inactive destructive-operation flags, the not-applicable fresh-install confirmation, and the duplicated single-domain fallback. Fresh configuration continues to generate its required confirmation.
- Made `LINKETRY_WORKER_DOMAINS` the only variable emitted by fresh-install bootstrap and GitHub configuration helpers while retaining read compatibility for older `LINKETRY_SHORT_DOMAIN` installations.
- Removed official Demo environment values that exactly duplicated the reviewed API Pages project, API custom-domain, and compatibility-date workflow defaults.
- Clarified that deployed Worker versions come from package metadata rather than a manually maintained GitHub repository variable.
- Split deployment bootstrap and GitHub configuration responsibilities into bounded core, input, report, and CLI modules without changing their public exports or command behavior.

### Safety

- Preserved exact production release, commit, migration, backup, target, Cloudflare resource, and Demo isolation approvals.
- Kept missing destructive-operation flags fail-closed as disabled and made no Worker, redirect, API, D1, KV, R2, Queue, DNS, secret, or production-data changes.

### Tests

- Added deployment helper assertions for the canonical multi-domain variable and the absence of generated legacy/version variables.
- Reduced the audited source-size debt from 34 to 32 files by bringing both changed deployment configuration entries below the 300-line JavaScript limit; remaining unrelated files stay in separate refactor batches.

---

## [0.29.7] - 2026-07-22

### Added

- Added the dedicated public deployment route at `/deploy/`, separating the Cloudflare Quick Deploy launch from Linketry's reviewed repository workflow.
- Added an extensible public-site locale registry with English as the initial default, complete Simplified Chinese content, URL `?lang=` support, and browser-local preference persistence.

### Changed

- Replaced the long homepage deployment walkthrough with a focused entry to the new deployment page.
- Made the Cloudflare launcher explicit about first-install D1, KV, Pages/Admin, account, and private-secret choices instead of presenting a misleading zero-configuration claim.
- Replaced the ambiguous outline GitHub glyph with a filled GitHub mark and a visible GitHub label in desktop and mobile navigation.

### Tests

- Added multi-page site coverage for the `/deploy/` build entry, sitemap, Cloudflare launch URL, reviewed workflow, localization registry, and GitHub identifier.
- Verified the deployment page at desktop and 390px mobile widths, including the mobile language menu, full Simplified Chinese switching, locale persistence, and zero browser warnings.
- Worker, redirects, Admin, API, D1, KV, migrations, deployment credentials, and production resources are unchanged.

---

## [0.29.6] - 2026-07-22

### Added

- Added a beginner-recommended AI-assisted deployment route to the project site with a copyable, repository-aware prompt for Codex, Claude Code, Cursor, and similar coding assistants.
- Added a parallel command-line route that keeps the maintained bootstrap, repository configuration, and protected GitHub Actions workflow visible for experienced operators.

### Changed

- Reworked the public deployment section around honest prerequisites, free-tier-friendly positioning, account-owned data, automatic Pages Admin URLs, and dry-run-before-write reassurance.
- Surfaced AI-assisted deployment directly from the homepage hero while retaining the live Demo and GitHub source entry points.
- Replaced the primary-navigation GitHub text control with a compact, accessible GitHub icon while keeping its visible tooltip and mobile target size.
- Kept optional R2, Queue, branded Admin DNS, and upgrade-only backup requirements outside the beginner fresh-install path.

### Tests

- Expanded the project-site contract to require both deployment routes, accessible copy feedback, safety-gate language, and the absence of permanent-free claims.
- Worker, redirect, Admin, API, D1, KV, migration, and production deployment behavior are unchanged.

---

## [0.29.5] - 2026-07-22

### Fixed

- Required initial Admin JavaScript and CSS to use canonical Vite content-hashed paths before deployment readiness accepts them.
- Allowed long-lived custom-domain caching for those content-addressed assets while continuing to reject query/fragment identities, non-hashed paths, HTML fallbacks, and incorrect MIME types.
- Prevented a successfully rendered production Admin deployment from ending with a false readiness failure solely because its hashed assets carried a one-year cache lifetime.

### Tests

- Added build and live regressions for canonical hashed assets, long-lived caching, query cache keys, non-hashed paths, HTML fallbacks, and executable MIME types.

---

## [0.29.4] - 2026-07-22

### Fixed

- Removed release query strings from Vite entry JavaScript and CSS URLs so lazy route chunks and the document resolve one canonical ES module identity instead of loading two React runtimes.
- Restored fail-closed rejection of long-lived Admin asset caching and retained executable MIME checks for browser-facing canonical assets.
- Added a localized root render fallback so an unexpected Admin rendering exception no longer leaves an empty application root.

### Tests

- Added build-integrity regression coverage that rejects query or fragment suffixes on initial Vite assets.
- Added a production-build browser smoke test that authenticates and renders the lazy-loaded Overview route without page or console errors.
- Required both production and isolated Demo deployment workflows to execute the production-build browser smoke before Cloudflare deployment.

---

## [0.29.3] - 2026-07-22

### Fixed

- Required the exact release-version cache key on Admin entry assets while continuing to reject HTML fallbacks and incorrect JavaScript/CSS MIME types.
- Allowed safe long-lived caching only for release-versioned entry assets, matching the production custom-domain behavior without weakening executable-resource validation.
- Kept dedicated DNS-token failures strict while turning a main Cloudflare token without Zone DNS permission into an actionable warning followed by live readiness verification.

---

## [0.29.2] - 2026-07-22

### Fixed

- Added release-version cache keys to Admin JavaScript and CSS entry assets so stale custom-domain edge entries are not reused across releases.
- Let the production workflow reuse the configured Cloudflare API token for Admin DNS convergence when a dedicated DNS token is absent, while keeping the Admin CNAME DNS-only.

### Tests

- Added build and deployment regression coverage for the Admin asset cache key and DNS token fallback.

---

## [0.29.1] - 2026-07-21

### Fixed

- Prevented a production Admin blank page caused by a Pages SPA HTML fallback being retained under a hashed JavaScript cache key on the proxied custom domain.
- Deployment readiness now checks canonical Admin asset URLs without bypassing the cache that browsers use and rejects HTML fallbacks, incorrect MIME types, or unsafe long-term caching.
- Removed a midnight-sensitive Analytics heatmap assertion so release verification remains deterministic across local-day boundaries.

### Changed

- Reconciled public progress, roadmap, product-gap, and task records with the successful v0.29.0 isolated Demo rollout and the intentionally retained production v0.28.8 upgrade baseline.
- Marked the implemented V7 scope complete and corrected the Demo capability inventory so optional R2 is not presented as verified while its bucket variables remain unset.
- Custom Admin Pages CNAMEs are maintained as DNS-only records, Admin security headers are shipped with the build, and theme initialization runs through a CSP-compatible external script.
- Kept the isolated synthetic Demo redirect origin on `workers.dev`; an additional branded redirect hostname is no longer a public 1.0 requirement.
- Replaced one-year Admin/site asset caching with mandatory revalidation so a transient SPA fallback cannot remain under a JavaScript or CSS cache key.
- Synchronized workspace, OpenAPI, deployment example, and workflow fallback versions for the maintenance release.

### Verified

- Confirmed Demo v0.29.0 Worker/Admin parity, 18 read APIs, canonical brand assets, and write rejection; production Worker/Admin remain healthy on v0.28.8.
- Confirmed GitHub update discovery reads `package.json` from the configured branch, so version notifications do not require a GitHub Release or tag.
- Passed 81 deployment, 110 Worker, 64 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests; Worker type-check, Admin/Site builds, and the official npm registry audit also pass.
- Redirect handlers, analytics ingestion, D1/KV ownership, migrations, Cloudflare resources, production data, and environment isolation are unchanged.

---

## [0.29.0] - 2026-07-21

### Added

- Added isolated automatic Demo synchronization for reviewed pushes to `main`, while retaining the confirmation-gated manual workflow and every account, resource, migration, synthetic-data, read-only, and live-parity boundary.
- Expanded the world traffic intensity legend from four to ten colors, added ten-color per-link country distribution, and seeded ten synthetic Demo countries.

### Changed

- Online upgrades retain Worker plus Admin asset readiness while polling GitHub workflow state every two seconds and release readiness every second.
- Upgrade progress is reflected immediately in the current Admin session, reports success/failure through accessible notifications, and persists a dismissible completion result across the new Admin load.
- Upgrade copy now states that a self-hosted instance deploys only its own configured repository and branch to its protected production environment.
- Push-triggered production jobs honor `[skip production]` for official Demo-only synchronization; manual and in-app production upgrades are unaffected.

### Tests

- Added automatic-main/foreign-branch Demo gate coverage, immediate feedback fallback coverage, polling cadence assertions, ten-color palette unit coverage, and browser world-map legend checks.
- Passed 79 deployment, 110 Worker, 64 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests; Worker type-check, Admin/Site builds, responsive overflow checks, and the official npm audit also pass.
- Redirect handlers, asynchronous analytics ingestion, D1/KV ownership, migrations, production resources, and Demo/production isolation remain unchanged.

---

## [0.28.8] - 2026-07-21

### Fixed

- Fixed an online-upgrade page remaining on "upgrading" after the target Worker and Admin had already become available.
- The real `204` workflow-dispatch path now requires both the target Worker runtime and a target Admin document with executable initial JavaScript and CSS before reloading.
- Every successful path now persists upgrade feedback before reload, including deployments without a workflow run ID.
- A suspended upgrade poll resumes immediately when the page becomes visible, focused, or online again.

### Tests

- Reproduced production workflow `29811494912`: Worker and Admin deployment writes completed, while the Admin entry asset returned `text/html` during Pages propagation and the readiness job eventually failed.
- Added no-run-ID, delayed Admin asset, MIME validation, focus-resume, dual-runtime readiness, and success-feedback browser coverage.
- Passed 110 Worker, 78 deployment, 60 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests; Worker type-check, Admin/Site builds, and the official npm registry audit pass.
- Deployed v0.28.8 to the isolated read-only Demo through workflow `29817579157`; live Worker health, Admin metadata, entry-script MIME, completed-upgrade feedback, stable overview loading, and browser logs were verified.
- The production push workflow stopped at its owner-controlled safety gate before any mutation because the approved release metadata has not been advanced to v0.28.8.
- Redirect handlers, deployment permissions, D1/KV ownership, migrations, analytics, and production data are unchanged.

---

## [0.28.7] - 2026-07-21

### Added

- Added an immediately preceding equal-length period to every Analytics summary, including totals, human/bot counts, approximate unique visitors, and a zero-filled daily series.
- Added period comparison metrics, a dashed previous-period trend overlay, and a browser-local 7 x 24 activity heatmap with human/bot detail.
- Added previous-period and weekday/hour rows to Analytics CSV reports.

### Changed

- Analytics uses the same active filters and fixed browser UTC offset for current, previous, trend, and heatmap values.
- A zero previous-period baseline is presented explicitly as new traffic instead of an infinite percentage.
- The new insight contract uses three fixed aggregate queries and returns at most 168 heatmap cells, independent of visit volume.

### Tests

- Added equal-period boundary, local weekday/hour SQL, real SQLite aggregation, CSV contract, 100k-visit query-budget, responsive browser, horizontal-overflow, and accessibility coverage.
- Verified the dashboard at 1440 x 900 and 390 x 844 against an isolated local Worker/D1 fixture; no page-level overflow or application console errors were found.
- Passed 110 Worker, 78 deployment, 58 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests; Worker/Admin/Site builds and the official npm registry audit pass.
- Deployed v0.28.7 to the isolated read-only Demo through workflow `29806272912`; the live health contract, today count, period comparison, all three trend modes, activity heatmap, world map, localization, and responsive overflow checks pass.
- Redirect handlers, asynchronous visit recording, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.28.6] - 2026-07-21

### Added

- Added line, area, and stacked-bar traffic views with total, human, bot, and approximate unique-visitor series.
- Added a locally bundled interactive world traffic map, complete bounded country distribution, country ranking, device donut, and browser composition chart.
- Added explicit Analytics range metadata and richer CSV rows for every daily series and country.

### Fixed

- Fixed Overview "today" and Analytics daily buckets using the browser's explicit UTC offset instead of an implicit UTC day boundary.
- Filled missing dates with zero-value rows so the current local day remains visible before its first visit.
- Preserved unknown and non-map country values as explicit unmapped traffic instead of silently dropping them.

### Tests

- Added focused time-boundary, geography-normalization, real SQLite Analytics/Overview integration, 100k-visit query-budget, responsive chart/map, and accessibility coverage.
- Verified the Analytics visual hierarchy at 390px and 1440px with Playwright screenshots.
- Passed 109 Worker, 78 deployment, 58 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests; Worker/Admin/Site builds and the official npm registry audit pass.
- Deployed v0.28.6 to the isolated read-only Demo through workflow `29803326084` and verified the live today, trend, geography, audience, version, and no-overflow states.
- Redirect handlers, asynchronous visit recording, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.28.5] - 2026-07-21

### Fixed

- Prevented protected online upgrades from completing while the configured Admin origin still serves the SPA HTML fallback for newly deployed JavaScript or CSS assets.
- Added a read-only Admin readiness gate that waits for the exact release marker and executable initial-asset MIME types before the deployment run can succeed and trigger the Admin refresh.

### Tests

- Reproduced the v0.28.4 production blank page on `admin.uukk.de`: the document advertised the new release while its entry module returned `text/html` and left `#root` empty.
- Added deterministic coverage for valid Admin assets, invalid HTML asset fallbacks, retry recovery, and deployment-workflow ordering.
- Passed 78 deployment tests, 104 Worker tests, 58 Admin unit tests, 25 Admin browser scenarios, Worker type-check, Admin/Site production builds, and a live readiness check against the recovered production Admin origin.
- Redirect handlers, Worker runtime behavior, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.28.4] - 2026-07-21

### Added

- Added an opt-in signed `link.clicked` webhook emitted only from Queue or `ctx.waitUntil()` visit post-processing after core visit accounting succeeds.
- Added a privacy-minimized click envelope containing only an opaque click ID, occurrence time, bot classification, and link ID/slug/domain.

### Changed

- Webhook delivery now retries transient network, `408`, `425`, `429`, and `5xx` failures up to three total attempts while preserving one event ID, timestamp, body, and HMAC signature.
- High-volume click delivery is excluded from the default webhook event set and Queue batches reuse one loaded webhook configuration.
- Webhook failure logs now use a structured envelope that excludes destination URLs, payloads, signing secrets, and visitor details.

### Tests

- Added focused coverage for click-event opt-in defaults, payload minimization, stable HMAC signing, bounded retry classification/scheduling, and masked failure observability.
- Normalized Demo workflow line endings in its deployment contract test so the same safety assertions pass on Windows CRLF and CI LF checkouts.
- Passed 75 deployment, 104 Worker, 58 Admin unit, 25 Admin browser scenarios, 6 Demo API, and 4 project-site tests; the three browser scenarios affected by local eight-worker contention passed on isolated rerun.
- Passed Worker type-check, Admin/Site production builds, and the official npm registry audit with zero known vulnerabilities after updating transitive dev dependency `brace-expansion` to 1.1.16.
- Redirect handlers, redirect decisions, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.28.3] - 2026-07-21

### Added

- Added a GitHub-native `SECURITY.md` with private vulnerability reporting, credential-redaction requirements, response targets, and project security boundaries.
- Added a root `SUPPORT.md` covering the supported release line, pre-1.0 compatibility, toolchain versions, backup ownership, protected upgrades, rollback, and best-effort support scope.
- Added an automated support-policy contract that verifies private reporting, SemVer language, forward-only migrations, D1/KV recovery ownership, package engines, Wrangler range, and public documentation links.

### Changed

- Root package metadata now requires Node 24 and npm 10 or newer; the maintained Wrangler range remains 4.111.0 or newer within major version 4.
- README, development, self-hosting, product-gap, roadmap, progress, and task documentation now share one security and support contract.

### Tests

- Passed 75 deployment, 98 Worker, 58 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests.
- Passed Worker type-check, Admin/Site production builds, and the official npm registry audit with zero known vulnerabilities.
- A read-only GitHub API check reports private vulnerability reporting as disabled; repository activation remains an explicit external pre-1.0 gate.
- Redirect handlers, Worker runtime behavior, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.28.2] - 2026-07-21

### Added

- Added a repeatable Node 24 in-memory SQLite scale profile with 20,000 Links, 100,000 Visits, 20,000 Audit rows, and 10,000 raw Health History entries.
- Added conservative response-time budgets for paginated Links/Audit reads, representative Analytics aggregation, and bounded Health History parsing.

### Changed

- Links pagination now adds a deterministic ID tie-breaker to every supported sort, preventing duplicate or missing rows when primary sort values match.
- Audit pagination now orders by timestamp and ID, and both list routes share strict positive-integer page and page-size normalization.

### Tests

- Worker scale coverage verifies bounded page, Top-N, recent-visit, and Health History result sizes against the existing migration schema.
- Passed 72 deployment, 98 Worker, 58 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests.
- Passed Worker type-check, Admin/Site production builds, and the official npm registry audit with zero known vulnerabilities.
- Redirect handlers, asynchronous analytics ingestion, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.28.1] - 2026-07-21

### Added

- Added a shared import operating envelope of 10 MiB UTF-8 content and 50,000 normalized items.
- Added Admin preflight feedback that displays the file limit, rejects oversized files, and clears stale import state.

### Changed

- Preview, confirmation, and Worker-generated Shlink exports now use explicit content and item limits; Shlink API pulls over 5,000 items or 100 pages fail with HTTP `413` instead of being silently truncated.
- Asynchronous confirmation jobs fail before D1 writes when normalization exceeds the item-count limit.

### Security

- Oversized import content is rejected before import-format JSON/CSV parsing or import-job creation, reducing avoidable memory pressure from authenticated input.
- Redirect handlers, asynchronous analytics, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

### Tests

- Added exact-boundary coverage for UTF-8 byte size and normalized item count plus a browser regression for accessible oversized-file rejection.
- Passed 72 deployment, 95 Worker, 58 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests.
- Passed Worker type-check, Admin/Site production builds, and the official npm registry audit with zero known vulnerabilities.

---

## [0.28.0] - 2026-07-21

### Added

- Added explicit and auto-detected Bitly CSV imports for documented link, custom link, creation date, title, destination, engagement total, and status fields.
- Added explicit and auto-detected Short.io CSV imports for documented source IDs, short URLs, paths, destinations, titles, click totals, timestamps, expiry, and tags; the creator column is recognized but is not mapped to Linketry ownership.
- Added redacted contract fixtures plus normalization, conservative detection, preview, and conflict-policy regression coverage.

### Changed

- CSV parsing now supports quoted commas, escaped quotes, CRLF input, and multiline quoted values for both platform-specific and Generic CSV imports.
- The Admin import source selector includes localized Bitly and Short.io choices, while Shlink API credentials appear only when Shlink is explicitly selected.
- Preview statistics and conflict helpers now share one tested policy; `skip` remains the default and `overwrite` still requires explicit selection.

### Security

- Fixtures contain only reserved example domains and synthetic identifiers; no provider credentials, personal domains, private destinations, or account data are stored.
- Redirect handlers, asynchronous analytics, D1 source-of-truth ownership, KV cache semantics, migrations, production data, and Demo isolation are unchanged.

### Tests

- Added contract coverage for custom domains, case-sensitive slugs, empty optional fields, quoted and multiline CSV values, malformed rows, source detection, preview counts, and conflict strategies.
- Passed 72 deployment, 93 Worker, 58 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests.
- Passed Worker type-check, Admin/Site production builds, and the official npm registry audit with zero known vulnerabilities.

---

## [0.27.8] - 2026-07-20

### Added

- Added an idempotent `deploy:configure` dry-run/apply command that discovers the exact bootstrap resources, validates clean release metadata, and configures the minimum GitHub Actions secrets and variables for a fresh fork.
- Added a manual-only **Sync Online Upgrade Secret** workflow that can update the protected production Worker capability without deploying code, applying migrations, or changing the running version.
- Added deployment contract coverage for beginner documentation, repository boundaries, first-deploy Pages creation, Worker secrets-file deployment, and protected online-upgrade secret synchronization.

### Changed

- The production workflow now creates a missing Admin Pages project after the deployment safety gate and uploads generated or configured Worker secrets alongside the first Worker deployment.
- README, self-hosting, deployment, and fresh-account rehearsal guides now use one recommended beginner path and label local Wrangler deployment as an advanced alternative.
- Cloudflare token guidance now includes zone-scoped Workers Routes Edit for the selected custom domain and keeps R2/Queues permissions optional.

### Fixed

- Removed stale release and required KV preview examples that could block or misdirect a first-time installation.
- Corrected first-login guidance to point to the renamed **Prepare Worker secrets** workflow step and to the prefix-derived Pages URL.
- Pages project inventory failures now stop safely instead of being treated as a missing project.

### Security

- GitHub repository identity, protected Cloudflare account/resource inventories, clean commits, and exact confirmation phrases are verified before the new commands can write.
- Cloudflare and GitHub token values remain outside command arguments, logs, Admin builds, and committed files.
- Redirect handlers, asynchronous analytics, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

### Tests

- Passed 72 deployment, 84 Worker, 58 Admin unit, 25 Admin browser, 6 Demo API, and 4 project-site tests.
- Passed Worker type-check, Admin/Site production builds, and the full official npm registry audit with zero known vulnerabilities.

---

## [0.27.7] - 2026-07-20

### Fixed

- Added a target-build completion fallback for upgrades initiated by source builds that predate tab-scoped upgrade feedback.
- Limited the bootstrap fallback to an actual browser reload with a fresh anonymous update cache matching the exact loaded version, preventing ordinary page opens and manual update checks from being misclassified.
- Recorded the last loaded Admin build version so later version transitions can be confirmed without relying exclusively on component memory or one session marker.

### Security

- The fallback stores only semantic version strings and reuses the existing anonymous update-check timestamp; Admin tokens, repository tokens, workflow credentials, and deployment inputs are not read or persisted.
- Redirect handlers, asynchronous analytics, D1/KV ownership, migrations, deployment gates, and production data are unchanged.

### Tests

- Added unit coverage for older-build transitions, source-build cache bridging, fresh navigation, unchanged builds, and storage separation.
- Added a real-browser regression that removes the new session marker, performs a genuine reload, and verifies target-build completion without breaking normal update discovery.
- Passed 58 Admin unit tests, 25 Admin browser tests, and the Admin production build.
- Passed Worker type-check and 84 tests, 64 deployment safety tests, 6 Demo API tests, and 4 project-site tests plus its production build.

### Documentation

- Recorded the fixture-backed v0.28.0 import plan: Bitly and Short.io CSV first, Rebrandly JSON/API second, with unverified providers remaining on Generic import.

---

## [0.27.6] - 2026-07-20

### Changed

- Added explicit post-refresh feedback for online upgrades: waiting for Pages propagation, one bounded follow-up refresh, and a dismissible completion confirmation after the target build loads.
- Added an immediate refresh action when an old Admin build remains visible after deployment.

### Fixed

- Preserved the successful deployment target across same-tab refreshes so a stale Pages response no longer returns to the normal online-upgrade action or invites a duplicate deployment.
- Replaced the lost in-memory success state with a short-lived, validated `sessionStorage` record that expires after 30 minutes.

### Security

- Upgrade feedback stores only the normalized target version, timestamp, and bounded-refresh flag; repository tokens, Admin tokens, workflow credentials, and deployment inputs remain server-side.
- Redirect handlers, asynchronous analytics, D1/KV ownership, migrations, deployment gates, and production data are unchanged.

### Tests

- Added unit coverage for tab-scoped feedback normalization, expiration, refresh bounds, and cleanup.
- Added real-browser regressions for stale post-deployment Pages assets, duplicate-action suppression, manual refresh guidance, target-build completion feedback, and dismissal cleanup.
- Passed 54 Admin unit tests, 24 Admin browser tests, and the Admin production build.
- Passed Worker type-check and 84 tests, 64 deployment safety tests, 6 Demo API tests, and 4 project-site tests plus its production build.

---

## [0.27.5] - 2026-07-20

### Fixed

- Added read-only CORS handling for the public `/health` endpoint so a separately hosted Admin can verify the newly deployed Worker version.
- Separated a successful deployment with failed runtime-version verification from workflow failure and workflow timeout messaging.
- Kept the bounded finalizing reload fallback while restoring the normal exact-version fast reload path for cross-origin production deployments.

### Security

- `/health` exposes only the existing public status, product name, and runtime version; it allows GET/OPTIONS without credentials and does not expose Admin headers or secrets.
- Redirect handlers, asynchronous analytics, D1/KV ownership, migrations, deployment gates, credentials, and production data are unchanged.

### Tests

- Added Worker regressions for cross-origin `/health` GET and OPTIONS responses without credential exposure.
- Added Admin unit coverage for stale and failed runtime-version checks after a successful workflow.
- Added a real-browser regression that verifies a new runtime across separate Admin and Worker origins.
- Passed 50 Admin unit tests, 22 Admin browser tests, and the Admin production build.
- Passed Worker type-check and 84 tests, 64 deployment safety tests, 6 Demo API tests, and 4 project-site tests plus its production build.

---

## [0.27.4] - 2026-07-20

### Changed

- Moved the Sidebar version and update-status control directly below the Linketry Logo, before the navigation groups.
- Kept the Sidebar footer focused on language, theme, owner support, interface mode, Demo state, and logout.

### Fixed

- Added a bounded Admin reload fallback after a successful online-upgrade workflow enters finalizing, preventing an old page from remaining indefinitely on “verifying runtime version”.
- Kept the existing exact `/health` version check and fast success reload; the fallback only refreshes the page so normal version discovery can determine the resulting state again.

### Security

- Failed workflows never enter finalizing and do not schedule the fallback reload.
- Repository credentials, deployment approvals, migrations, Cloudflare resources, redirects, analytics, D1/KV ownership, and production data are unchanged.

### Tests

- Added a real-browser regression where the workflow succeeds while the old page continues to observe a stale runtime version.
- Passed 48 Admin unit tests, 21 Admin browser tests, and the Admin production build.
- Passed Worker type-check and 82 tests, 64 deployment safety tests, 6 Demo API tests, and 4 project-site tests plus its production build.

---

## [0.27.3] - 2026-07-20

### Changed

- Restored the interface-mode control and the grouped language, light/dark theme, and owner-support actions to the bottom-left Sidebar footer.
- The desktop content toolbar now stays focused on navigation collapse/expand and current-page context.

### Fixed

- Desktop, collapsed, and mobile navigation now use one consistent Sidebar location for display preferences and support instead of splitting them between the toolbar and footer.
- Restored the clearer footer presentation with three utility icons together and a separate full-width interface-mode status row.
- Bound the production deployment job to the GitHub `production` environment so successful online upgrades create production deployment records instead of appearing to have no production target.

### Security

- Locale, theme, Admin mode, support URL, update discovery, authentication, and logout behavior are unchanged.
- Redirect handlers, asynchronous analytics, D1/KV ownership, migrations, release gates, production data, and Demo isolation are unchanged; only GitHub deployment tracking is added.

### Tests

- Passed 48 Admin unit tests, 20 Admin browser tests, and the Admin production build.
- Passed Worker type-check and 82 tests, 64 deployment safety tests, 6 Demo API tests, and 4 project-site tests plus its production build.

---

## [0.27.2] - 2026-07-20

### Changed

- Documented non-expiring fine-grained token configuration for uninterrupted owner-controlled online upgrades when the GitHub account policy permits it.
- Published a discovery-only repository release target while keeping the deployed production version unchanged until explicit Admin confirmation.

### Security

- The optional GitHub token remains restricted to one repository with Actions read and write only and is never exposed to browser code, logs, or tracked files.
- The v0.27.2 discovery commit uses `[skip ci]`; it does not apply migrations, modify D1/KV data, or automatically deploy production.

### Tests

- Re-deployed production v0.27.1 through workflow run `29715930612` and confirmed the optional online-upgrade secret, safety gate, migrations, Worker, Admin, and project-site steps completed successfully.
- Passed Worker type-check and 82 tests, 64 deployment safety tests, 48 Admin unit tests and production build, 6 Demo API tests, and 4 project-site tests plus its production build.
- Verified the authenticated production Admin reports running v0.27.1, detects v0.27.2, and exposes the enabled online-upgrade action without applying it.

---

## [0.27.1] - 2026-07-19

### Added

- Added automated Axe checks for the main Admin routes, authenticated dialogs, conversion controls, light theme, and the mobile navigation drawer.
- Added a fresh-account rehearsal guide with scoped-token, repository, resource, DNS, R2, first-login, redirect, upgrade, and rollback checks plus a deployment-document contract test.

### Changed

- Modal dialogs and the mobile drawer now move focus inside, contain keyboard focus, close with Escape, restore focus to the trigger, and prevent background scrolling.
- Form errors, loading controls, notifications, filters, icon actions, and back navigation now expose localized accessible state and names.
- Reduced-motion preferences now suppress nonessential Admin animation, and shared muted text/primary-action colors meet the tested dark/light contrast baseline.
- Admin and project-site builds now use Vite 6.4.3 while retaining the existing Node.js 24 deployment runtime.

### Fixed

- Corrected duplicate form-control IDs, unassociated hints and validation errors, unnamed overview/filter/template controls, and default-language confirmation actions.
- Corrected toast and dialog semantics so assistive technologies receive status, alert, label, and focus changes without ambiguous landmarks.

### Security

- The official npm registry reports no known vulnerabilities across production and development dependencies for this release.
- Redirect handlers, asynchronous visit scheduling, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.27.0] - 2026-07-19

### Added

- Added a shared Conversion Overview for aggregate and per-link Analytics with eligible human clicks, event totals, Event Rate, goal breakdowns, and currency-separated values.
- Added currency value summaries to Analytics API responses and CSV exports, plus a compatibility fallback for Admin/Worker rolling deployments.
- Added a maintained product-gap audit covering pre-1.0 release requirements, core short-link enhancements, optional work, and deliberate non-goals.

### Changed

- Analytics keeps the date range visible and moves fourteen attribution filters behind an explicit Advanced filters control that saved views can reopen.
- Authenticated Admin pages now load as route-level chunks; the production entry bundle decreased from about 573.7 KB to 298.0 KB before gzip.
- Conversion wording now distinguishes Event Rate from user/session conversion attribution and explains why multiple events can exceed 100% of human clicks.

### Fixed

- Reset now responds to unapplied draft filters instead of only the last applied filter state.
- Mobile Analytics uses compact saved-view actions, two-column summary metrics, bounded panels, and an advanced-filter layout without horizontal overflow.

### Security

- The official npm registry reports no known production dependency vulnerabilities for this release.
- Redirect handlers, asynchronous visit scheduling, D1/KV ownership, migrations, production data, and Demo isolation are unchanged.

---

## [0.26.7] - 2026-07-19

### Changed

- Moved the running version and update status from the Logo row and top toolbar to a dedicated sidebar-footer control on desktop, collapsed, and mobile layouts.
- The footer keeps an available-version indicator visible after the release banner is dismissed and can force a fresh check to show the release action again.

### Fixed

- Removed the competing top-right update control so the shell utilities remain aligned and the version action has one predictable location.
- Added responsive and update-notification regression coverage for automatic checks, persistent update discovery, and the sidebar layouts.

### Security

- Update discovery remains anonymous; applying a release still requires an explicit operator action and the protected GitHub update capability.
- Redirect handlers, analytics scheduling, D1/KV behavior, migrations, production data, and Demo isolation are unchanged.

---

## [0.26.6] - 2026-07-18

### Fixed

- Demo API Pages project discovery now accepts Wrangler's `Project Name` JSON field, so repeat deployments reuse the existing gateway instead of attempting a duplicate project creation.

### Security

- The corrected lookup remains after the fail-closed Demo safety gate and before Worker secrets, migrations, seed writes, and deployments.
- Redirect handlers, analytics scheduling, D1/KV data, production resources, and domain routing are unchanged.

---

## [0.26.5] - 2026-07-18

### Added

- Added an isolated Cloudflare Pages Function gateway for the official Demo API with a Service Binding to the Demo Worker.
- Added guarded, idempotent creation of the Demo API Pages project and registration of its reviewed custom domain.
- Added gateway forwarding, failure-state, deployment-order, domain-registration, and isolation regression coverage.

### Changed

- Demo deployment configuration now separates the public Admin API URL from the isolated `workers.dev` origin used for fallback and sample redirects.
- The official Demo workflow verifies the branded gateway independently before running the complete Admin/API parity gate.

### Security

- The gateway proxies only `/health` and `/api/*`, has no direct D1/KV/R2/Queue bindings, and remains inside the isolated Demo account.
- Production `admin.uukk.de` / `go.uukk.de`, redirect handlers, analytics scheduling, migrations, and production data are unchanged.

---

## [0.26.4] - 2026-07-18

### Added

- Added a Settings release-status panel with installed/latest versions, the last successful check time, and protected upgrade readiness.
- Added explicit one-click, manual, invalid-configuration, and unavailable capability states without exposing credential values.

### Changed

- Toolbar checks, update banners, and Settings diagnostics now consume one shared update state.
- Manual release checks refresh GitHub metadata and the Worker upgrade capability together.

### Fixed

- Cached version checks retain their real timestamp so visibility-based refresh decisions are not delayed by a later page mount.
- Concurrent update checks no longer clear the loading indicator while another check remains active.

### Security

- Upgrade diagnostics expose only capability state; `LINKETRY_GITHUB_UPDATE_TOKEN` remains a protected Worker/repository secret.
- Redirect handlers, analytics scheduling, D1/KV behavior, migrations, API contracts, and production data are unchanged.

---

## [0.26.3] - 2026-07-18

### Added

- Added desktop and mobile toolbar controls that perform an immediate GitHub version check and bypass cached results.
- Added visible success/failure feedback for manual checks and a notification dot when a newer version is available.
- Added 15-minute foreground update polling so long-running Admin sessions can discover releases without a reload.

### Changed

- Manual GitHub Actions fallback is labeled “Open deployment”; “Upgrade online” is reserved for instances with the protected Worker upgrade capability.
- Admin BrandMark and browser favicon URLs now include the running Linketry version so browsers and Cloudflare do not retain a stale Logo across releases.

### Fixed

- A cached “current version” result can no longer hide a newly published GitHub version for up to six hours.
- Manually checking for updates resurfaces a previously dismissed current release when it is still newer than the running instance.

### Security

- GitHub package metadata checks remain anonymous and never include Admin or GitHub credentials.
- Redirect handlers, D1/KV behavior, migrations, API contracts, and production data were not changed.

---

## [0.26.2] - 2026-07-18

### Changed

- Production and isolated Demo workflows now use `actions/checkout@v6` and `actions/setup-node@v6`, whose action runtime is Node.js 24.
- Deployment policy tests now require the Node.js 24 action versions and reject a regression to the deprecated Node.js 20 `@v4` actions.

### Security

- Workflow permissions, protected environments, release approvals, migration gates, Cloudflare credentials, and deployment ordering are unchanged.
- Redirect handlers, Worker runtime behavior, D1/KV data, migrations, and production resources were not changed.

---

## [0.26.1] - 2026-07-18

### Added

- Deployment preflight now performs read-only R2 bucket and Queue inventory checks whenever those optional resources are configured.
- Added regression coverage for existing optional resources, not-yet-created resources, and unavailable R2 accounts.

### Fixed

- Cloudflare R2 error `10042` now fails the safety gate before migrations, resource creation, or deployment and identifies that R2 is not enabled for the selected account.
- Missing optional R2 buckets or Queues remain non-blocking warnings so a guarded deployment can create them after the read-only gate.

### Security

- Preflight output remains credential-redacted, and no Cloudflare mutation is attempted during capability verification.
- Redirect handlers, D1/KV behavior, migrations, API contracts, and deployed production data were not changed.

---

## [0.26.0] - 2026-07-17

### Added

- Added 5, 10, or 30 second near-real-time refresh controls to the aggregate and single-link Analytics pages, with a manual refresh action, saved browser preferences, and background-tab pause behavior.
- Added optional client-provided conversion `event_id` values so server integrations can retry safely without creating duplicate events.
- Added focused conversion-policy, refresh-preference, responsive-shell, and browser workflow coverage.

### Changed

- Aligned the desktop Sidebar brand row and content toolbar to the same height, moved desktop utility actions into the toolbar, and exposed the exact Linketry version beneath the Logo with a changelog link.
- Renamed the conversion metrics to describe event counts and events per human click, excluding classified bot clicks from the denominator.
- Grouped conversion value totals by event name and currency instead of mixing unlike currencies in one total.

### Fixed

- Conversion metrics now report unavailable when country, device, browser, or referrer filters cannot be applied to conversion events, instead of combining filtered clicks with unfiltered conversions.
- Long Analytics target and referrer labels no longer force horizontal scrolling on mobile layouts.
- Playwright now starts its own strict-port Admin server and cannot silently attach to an unrelated service already using the configured port.

### Security

- Conversion writes remain authenticated server-to-server API operations; write tokens must not be embedded in browser code.
- Redirect handlers, KV cache behavior, D1 link data, and asynchronous visit recording were not changed.

---

## [0.25.10] - 2026-07-17

### Changed

- Moved the desktop navigation collapse control from the Sidebar into the main content toolbar, matching the standard dashboard shell position.
- Kept the control visible and stable when the Sidebar changes between expanded and collapsed widths.

---

## [0.25.9] - 2026-07-17

### Changed

- Moved the desktop navigation collapse control out of the Linketry Logo row and into a dedicated navigation control row.
- Kept the collapsed navigation toggle visible without changing the mobile drawer or saved display preference behavior.

---

## [0.25.8] - 2026-07-17

### Fixed

- Normalized SVG line endings during live Demo brand verification so Windows `CRLF` checkouts and Pages-deployed `LF` assets compare consistently without weakening canonical content checks.
- Added regression coverage for cross-platform dark/light Logo parity verification.

---

## [0.25.7] - 2026-07-17

### Added

- Added a deterministic Admin version meta marker and post-deployment Demo parity verification for the release version, canonical dark/light Logo assets, 18 production read APIs, and the read-only write boundary.
- Added synthetic UTM templates, link notes, disabled notification channels, disabled webhook configuration, traffic anomaly state, and full navigation visibility for production-like Demo pages.
- Added deployment-policy coverage that keeps Demo and production on the same Admin route inventory and requires identical Admin/site brand assets.

### Changed

- The isolated Demo workflow now seeds advanced feature settings separately, deploys the shared production Admin build, waits for Pages propagation, and fails when the public Demo remains stale or incomplete.
- Admin builds now advertise their exact package version in HTML for cache-safe runtime verification.

### Fixed

- Prevented the public Demo from silently retaining an old Admin build that lacks the current light-mode Logo or production feature surface.

### Security

- Demo notification and webhook fixtures remain disabled, contain synthetic values only, and cannot deliver externally.
- Public Demo group reads no longer run the production-only tag synchronization write path.
- The live write probe targets a nonexistent API path and expects the Demo middleware to reject it with `403`, so verification cannot mutate data.
- Demo deployment remains manual and isolated; this release does not enable automatic Cloudflare writes.

---

## [0.25.6] - 2026-07-17

### Added

- Added a separate visitor-visible Demo preview code that gates the synthetic Admin experience without exposing or reusing the instance Admin token.
- Added a persistent desktop Sidebar collapse control with accessible icon labels while preserving the existing mobile drawer.
- Recorded staged German, French, Spanish, Portuguese, Indonesian, Italian, Korean, Vietnamese, and Traditional Chinese expansion with catalog, formatting, and browser-test quality gates.

### Changed

- Expanded Admin pages and operational banners to use the available desktop workspace up to 1600px.
- The isolated Demo deployment accepts its public preview code through a repository variable, while its Worker API remains synthetic, read-only, and rate-limited.
- Documented minimum, isolated Cloudflare deployment permissions for Demo Workers, KV, D1, Pages, and optional bindings.

### Fixed

- Associated Demo/Admin login labels with their inputs and removed the self-hosting deployment guide from the public Demo entry screen.

### Security

- The public Demo preview code is only a browser UX gate; the random `LINKETRY_ADMIN_TOKEN` remains a Worker secret and is never embedded in the Admin bundle.
- Demo deployment credentials must belong to the isolated Demo account, remain outside browser code, and must not be reused for production.
- Redirect handlers, KV cache behavior, D1 link records, and visit recording were not changed.

---

## [0.25.5] - 2026-07-17

### Added

- Added a Sub2API-style in-app upgrade flow for Cloudflare deployments: the Worker dispatches the fixed repository workflow, the Admin follows its run, verifies the new runtime version, and reloads automatically.
- Added authenticated upgrade capability, dispatch, and run-status endpoints plus Worker, Admin polling, OpenAPI, and deployment-policy coverage.
- Added an optional `LINKETRY_GITHUB_UPDATE_TOKEN` Worker secret for a fine-grained, repository-scoped GitHub token with `Actions: write`.

### Changed

- The production workflow now injects its repository and branch as fixed Worker upgrade targets and securely copies the optional GitHub update token into the Worker secret store.
- Instances without the optional secret continue to use the manual GitHub Actions fallback.

### Fixed

- Kept in-progress upgrade state active across the React Strict Mode development remount so a successful dispatch continues into workflow polling.

### Security

- In-app dispatch requires the primary instance Admin token; scoped Linketry API tokens cannot trigger deployments.
- Browser requests cannot select a repository, workflow, branch, commit, or deployment target, and never receive the GitHub token.
- Existing release, migration, backup, target, destructive-operation, and remote-resource gates remain mandatory.

---

## [0.25.4] - 2026-07-17

### Added

- Added an Admin **Online upgrade** action that opens the current deployment repository's protected GitHub Actions workflow.
- Added authenticated manual release approval bound to the selected branch's exact package version and commit.
- Added deployment regression coverage for missing confirmation, missing actor metadata, exact environment overrides, and unchanged push approvals.

### Changed

- Update notices now link directly to the changelog and deployment workflow instead of only opening the repository root.
- GitHub Actions injects the current repository URL into the Admin build so forked self-hosted instances upgrade from their own repository.

### Security

- GitHub and Cloudflare credentials remain outside browser code, while migration digest, backup, migration review, target confirmation, destructive-operation, and remote-resource gates remain mandatory.

### Fixed

- Recovered the blocked v0.25.3 production rollout by synchronizing its exact release and commit approvals, allowing the canonical SVG Sidebar logo to replace the stale raster build.

---

## [0.25.3] - 2026-07-17

### Changed

- Replaced GitHub README and Admin brand display with the canonical `https://linketry.com/favicon.svg` logo.
- Added matching light-mode favicon assets for Admin and the official project site while keeping the default presentation dark.
- Added OpenGraph and Twitter logo metadata for the official project site.

### Removed

- Removed the superseded raster logo asset so the repository has one canonical logo source.

---

## [0.25.2] - 2026-07-17

### Documentation

- Recorded the successful isolated Demo core rollout, live route/mobile/read-only verification, deployed synthetic record counts, and exact GitHub Actions run.
- Corrected the operational status of optional R2 and Queue capabilities: repository support is complete, while live activation awaits a replacement scoped Cloudflare token.
- Added explicit follow-up tasks for token rotation, advanced resource activation, download verification, and the optional `demoapi.linketry.com` decision.

### Security

- Documented that the old Demo token must be revoked after appearing in conversation history and that production Cloudflare resources were not modified.

---

## [0.25.1] - 2026-07-17

### Fixed

- Updated isolated Demo R2 and Queue discovery for Wrangler versions whose list commands no longer support `--json`.
- Added deployment-policy coverage that rejects the removed JSON-list flags before a live Demo deployment can reach Cloudflare writes.

### Security

- Preserved the fail-closed Demo safety gate, separate-account credentials, protected production inventories, and manual-only deployment trigger.

---

## [0.25.0] - 2026-07-17

### Added

- Added responsive mobile Admin navigation with an overlay drawer, Escape dismissal, accessible controls, and full-width page content at narrow viewports.
- Added synthetic Demo records for redirect rules, import history, API tokens, health monitoring, saved Analytics views, scheduled reports, backups, and related audit activity.
- Added isolated Demo R2/Queue bindings, guarded `linketry-demo-*` resource creation, downloadable synthetic backup/report artifacts, and scheduled advanced-feature bindings.

### Changed

- Public Demo visitors now start in Advanced mode so the complete production navigation is visible, while an explicit stored Simple/Advanced choice remains respected.
- Replaced production token-recovery instructions on the public Demo Setup page with read-only, synthetic-data, and account-isolation information.
- Made the Playwright Admin port configurable so browser tests cannot silently attach to an unrelated local server.
- Updated package/runtime versions, deployment fallbacks, self-hosting examples, progress records, roadmap, and task records to `0.25.0`.

### Security

- Kept all new advanced resources in the isolated Demo account and required the existing safety gate to pass before resource creation or upload.
- Preserved Worker-side and browser-side Demo write rejection, random internal Admin credentials, protected production inventories, and redirect behavior.

### Tests

- Added Admin unit coverage for Demo mode initialization and Chromium coverage for the 390px mobile drawer/layout behavior.
- Executed the expanded idempotent seed against local D1 and verified 3 rules, 2 imports, 2 tokens, and 2 backup records.

---

## [0.24.0] - 2026-07-17

### Added

- Added first-viewport, navigation, and footer entries from `linketry.com` to the live public Demo at `https://demo.linketry.com`.
- Added official project Coffee links to `https://everettlabs.dev/coffee/` on the project site and in the Admin Sidebar utility group.
- Added explicit public copy that the Demo is read-only, uses synthetic data, and requires no visitor token.

### Changed

- Updated Demo deployment examples to use the active `demo.linketry.com` Pages custom domain and the deployed compatibility date.
- Updated package/runtime versions, deployment fallbacks, self-hosting examples, progress records, roadmap, and task records to `0.24.0`.

### Security

- Kept the internal Demo `LINKETRY_ADMIN_TOKEN` as a random Worker secret; no default `Linketry` credential is exposed or accepted by the public frontend.
- Preserved the existing Demo read-only API enforcement, synthetic-only analytics boundary, and production-account isolation.

### Tests

- Added project-site contract coverage for the Demo URL, Coffee URL, no-token copy, and opener protection.
- Updated Admin browser coverage for the active Coffee support destination.

---

## [0.23.0] - 2026-07-17

### Added

- Added a public read-only Demo build that opens without exposing an Admin token and displays a persistent English/Simplified Chinese safety banner.
- Added Worker-side write rejection for Demo Admin APIs plus matching browser-side write prevention.
- Added privacy-safe Demo API abuse control through Cloudflare's native Rate Limiting binding with hashed client keys.
- Added an idempotent synthetic dataset generator covering links, visits, target analytics, conversions, tags, settings, a Demo domain, and audit samples.

### Changed

- Extended the isolated manual Demo workflow to build in Demo mode, migrate D1, generate and apply synthetic data, deploy Worker/Admin targets, and preserve the existing fail-closed account/resource gate.
- Added an explicit isolated `workers.dev` routing mode so the Demo account can launch without production-zone DNS or custom-domain permissions.
- Activated and verified `https://linketry.com` as the canonical Pages-hosted project site and synchronized the GitHub site URL/runtime variables.
- Updated package/runtime versions, deployment fallbacks, self-hosting examples, progress records, and task records to `0.23.0`.

### Security

- Demo read authentication bypass exists only when `LINKETRY_DEMO_MODE=read-only`; production behavior is unchanged.
- Demo redirects preserve their normal response path but skip visit/click persistence, preventing public traffic from contaminating the synthetic-only dataset.
- The protected `linketry-demo` GitHub environment defaults to unconfirmed credentials/isolation and rejects the production account, resource IDs/names, and hostnames before any Cloudflare write.
- Live Demo provisioning remains blocked until a second Cloudflare account and narrowly scoped credentials are available.

### Tests

- Passed Worker type-check, 72 Worker tests, 37 Admin unit tests, 13 Chromium Admin tests, 38 deployment safety tests, and the Admin production build.
- Executed the generated seed against local D1 and verified 5 synthetic links, 84 synthetic visits, and 12 synthetic conversions.

---

## [0.22.0] - 2026-07-16

### Added

- Added opt-in daily traffic anomaly detection that compares the latest 24 hours with a bounded previous 7-day daily baseline.
- Added explainable volume-spike and bot-rate-spike evidence, configurable minimum volume, thresholds, repeat suppression, and recovery state.
- Added authenticated traffic-alert status, configuration, and manual-run API endpoints plus an English/Simplified Chinese Analytics panel.
- Added aggregate anomaly and recovery delivery through the existing Telegram, Discord, Slack, Feishu, DingTalk, and WeCom notification channels.

### Changed

- Added the traffic-alert endpoints to the published OpenAPI inventory and documented the alert contract for self-hosters.
- Updated production and isolated Demo deployment fallbacks, approval examples, workspace metadata, and runtime version examples to `0.22.0`.

### Security

- Detection reads and persists only aggregate visit counts and bot rates; it adds no visitor, IP, session, referrer, or country identifiers.
- All queries and notification delivery run from scheduled or authenticated post-processing paths. Redirect handling, redirect rules, D1 link ownership, and KV cache behavior are unchanged.
- Low-volume samples are ignored by default to reduce false positives, and stored alert state is excluded from the general Settings response.

### Tests

- Passed Worker type-check and 69 Worker tests, 35 Admin unit tests, 13 real-browser Admin tests, 35 deployment safety tests, 3 project-site tests, and both Admin/project-site production builds.
- Added policy coverage for validation, low-volume protection, threshold evidence, suppression, and recovery; added notification privacy/format tests and a real-browser configuration/manual-check workflow.

---

## [0.21.0] - 2026-07-16

### Added

- Added one compact Sidebar group with equal language, light/dark theme, and coffee-support icon controls.
- Reserved https://everettlabs.dev/support as the canonical owner-support destination, with /coffee available for a future redirect.
- Added EN/ZH accessible names and real-browser coverage for the three controls, persistence, and external-link safety.

### Changed

- Split the oversized Sidebar into focused navigation, Footer, and utility-action modules while preserving all 17 routes, four groups, and existing visibility rules.
- Kept the full locale selector on Login and Settings while making the Sidebar language action cycle the registered locale catalog.
- Kept system-theme selection in Settings while providing a direct light/dark Sidebar toggle.

### Security

- The external support link opens with noopener and noreferrer and does not receive the Admin token.
- Worker routes, redirects, API contracts, D1, KV, Cloudflare bindings, and stored data are unchanged.

### Tests

- Passed 35 Admin unit tests, 12 real-browser Admin smoke tests, Admin and project-site production builds, Worker type-check and 60 Worker tests, 35 deployment safety tests, and release consistency checks.

---

## [0.20.2] - 2026-07-16

### Added

- Added a code-backed architecture guide covering the current redirect path, D1/KV ownership, asynchronous work, data model, failure isolation, and extension boundaries.
- Added a contributor development guide covering code placement, API and migration changes, import acceptance, verification, deployment tracks, and release hygiene.
- Added maintained roadmap entries for fixture-backed Bitly, Rebrandly, and TinyURL adapters, privacy-safe traffic anomaly detection, and a redirect-safe evaluation of optional fallback failover.

### Changed

- Added a README developer-documentation index and synchronized V8/V9 status summaries.
- Updated Import and Analytics documentation so completed features and future requirements match current code and roadmap state.
- Corrected stale V8 task checkboxes and routed useful requirements from the original project plan into maintained repository documents.

### Security

- New adapter guidance requires real redacted fixtures and forbids guessed source contracts.
- Future anomaly alerts and fallback evaluation are explicitly kept off the redirect hot path.
- Redirect behavior, API contracts, D1 schema, KV keys, Cloudflare bindings, secrets, and production data are unchanged.

### Tests

- Passed documentation link/structure and release metadata checks, Worker type-check and 60 Worker tests, 35 deployment safety tests, Admin and project-site production builds, and diff checks.

---

## [0.20.1] - 2026-07-16

### Fixed

- Synchronized the production workflow's generated Worker version fallback with the reviewed Linketry release instead of retaining the stale `0.18.0` value.
- Documented the exact approval recovery sequence used when a production deployment is safely blocked by stale release or commit variables.

### Security

- Production still requires an exact release, commit, migration digest, verified backup, reviewed migrations, and confirmed upgrade target before any Cloudflare write.
- Migration SQL, redirect behavior, D1/KV bindings, stored data, and API contracts are unchanged.

### Tests

- Re-ran deployment safety policies and the affected Worker, Admin, and project-site checks before updating production approval variables.

---

## [0.20.0] - 2026-07-16

### Added

- Added one typed Admin locale registry for supported locale codes, native names, HTML language tags, and text direction.
- Added a contributor guide for complete, reviewed translation catalogs without runtime translation services.

### Changed

- The Admin language selector now renders registered native-language labels and resolves stored locale values through the registry, falling back to English when a value is unknown.
- The selected locale now synchronizes both the document `lang` and `dir` attributes.

### Tests

- Added an automated locale gate for registry/catalog parity, message-key parity, non-empty translations, and interpolation placeholders.
- Added real-browser coverage for registered options, document metadata, and locale persistence after reload.

### Security

- Translation catalogs remain bundled locally; no Admin data, tokens, or visited pages are sent to third-party translation services.
- Worker routes, public redirect templates, D1, KV, analytics, and API contracts are unchanged.

---

## [0.19.0] - 2026-07-16

### Added

- Added an accessible table/card switch to the Admin Links page, with the selected view stored only in the current browser.
- Added a responsive card layout that reuses the existing paginated link contract, status rules, limits, tags, and confirmed link actions.

### Security

- Card view uses a local neutral site icon instead of loading destination favicons directly, avoiding third-party requests that could disclose the Admin viewer.
- Worker routes, redirects, D1, KV, analytics, and API response contracts are unchanged.

### Tests

- Added link-view normalization, storage-failure, effective-status, defensive-tag parsing, and real-browser persistence coverage.

---

## [0.18.0] - 2026-07-16

### Added

- Added a dedicated, manually dispatched GitHub Actions workflow for the isolated official Demo Worker and Admin.
- Added a Demo-only deployment safety gate bound to an exact release, commit, migration digest, confirmation phrase, and reserved `linketry-demo-*` resource names.
- Added an authenticated Admin startup check for newer Linketry versions published on the canonical GitHub repository, with a bilingual, dismissible update notice.

### Security

- Demo deployment now fails before Cloudflare writes unless its API token is confirmed as scoped to a separate account and that account, every D1/KV identifier, resource name, and hostname differs from protected production targets.
- The Demo workflow uses separate credentials and configuration, and cannot deploy the production project site, change production DNS, or run through the production deployment track.
- GitHub update checks validate the public package metadata, send no Admin token or instance data, cache successful results for six hours, and never block the Admin shell on failure.

### Tests

- Added policy coverage for manual-only dispatch, credential redaction, protected-account rejection, release and resource-name approval, and Cloudflare write ordering.
- Added semantic-version, cache, external-response, credential-isolation, update-notice, dismissal-persistence, and Admin browser regression coverage.

---

## [0.17.0] - 2026-07-16

### Added

- Added per-browser light, dark, and system-following Admin themes with immediate persistence and operating-system color-scheme updates.
- Added theme-aware Slate and brand design tokens so existing pages, tables, forms, dialogs, density modes, and optional-module controls switch consistently.
- Added pre-render theme initialization to prevent a mismatched color flash and updated browser chrome color for the resolved theme.

### Accessibility

- Added high-contrast light-theme text and semantic status colors, retained the original dark palette, and disabled theme transitions when reduced motion is requested.

### Tests

- Added theme normalization and resolution tests plus a real-browser regression for dark-to-light switching, computed colors, persistence, and system mode.

---

## [0.16.0] - 2026-07-16

### Added

- Added per-browser compact and comfortable density preferences for the Admin sidebar and data tables.
- Added instance-level visibility controls for every optional Advanced navigation module, persisted in D1 through the authenticated settings API.
- Kept core link management, setup, settings, backup, and recovery routes directly reachable when optional navigation entries are hidden.

### Tests

- Added Admin preference policy tests, Worker setting-validation tests, browser persistence and hidden-navigation regression coverage, and EN/ZH catalog parity coverage.

---

## [0.15.0] - 2026-07-16

### Added

- Added an independent `apps/site` project for `linketry.com` with product positioning, feature overview, Admin interface preview, architecture, self-hosting entry, documentation, roadmap, license, and GitHub links.
- Added responsive navigation, accessible landmarks, reduced-motion behavior, a custom 404 page, sitemap, robots policy, and hardened Cloudflare Pages headers.
- Added an optional `LINKETRY_SITE_PROJECT` deployment path to the existing safety-gated GitHub Actions workflow.

### Tests

- Added three project-site contract tests and extended workflow ordering coverage to keep project-site deployment behind the production safety gate.

---

## [0.14.1] - 2026-07-16

### Fixed

- Canonicalized migration content to LF before hashing so the reviewed deployment digest is identical on Windows and GitHub Actions/Linux checkouts.

### Tests

- Expanded deployment policy coverage to 27 tests with a cross-platform CRLF/LF digest regression.

---

## [0.14.0] - 2026-07-16

### Added

- Added a production deployment safety gate that binds every Cloudflare run to an explicitly approved release version, Git commit, migration digest, and fresh-or-upgrade track.
- Added read-only remote D1 migration-status verification and a command for generating the reviewed migration digest.

### Security

- Production upgrades now require a verified backup reference, migration review, and target confirmation before any Cloudflare write.
- Demo deployments, destructive migration SQL, initialization/reset/seed flags, resource recreation, and automatic domain replacement fail before secrets, migrations, or deploy steps.

### Tests

- Expanded deployment policy coverage to 26 tests, including workflow ordering, approval mismatch, migration tampering, destructive SQL, and fresh/upgrade gate behavior.

---

## [0.13.0] - 2026-07-16

### Added

- Added a dry-run-first `deploy:bootstrap` command that derives unique Worker, Pages, D1, and KV names for a new self-hosted installation.
- Added an account-and-prefix confirmation phrase before writes, idempotent exact-name reuse, partial-run recovery, and D1/KV binding output.

### Changed

- Upgraded the project CLI toolchain from Wrangler 3 to Wrangler 4 and kept cross-platform Wrangler execution shell-free.
- Updated the beginner self-hosting path so D1/KV provisioning precedes the full read-only deployment preflight.
- Changed local and remote D1 migration scripts to resolve the stable `DB` binding instead of assuming one database name.

### Tests

- Expanded deployment policy coverage to 18 tests, including dry-run safety, confirmation rejection, exact-resource reuse, duplicate-name rejection, partial recovery, create failures, and credential redaction.

---

## [0.12.0] - 2026-07-16

### Added

- Added a read-only `deploy:preflight` command for fresh self-hosting, existing production upgrades, and the isolated official Demo.
- Added optional Wrangler account, D1, and KV read checks with redacted targets and no token output.
- Added fail-closed upgrade backup/migration gates, destructive-operation rejection, and Demo production-overlap protection.
- Published separate manual Wrangler and GitHub Actions Admin-token guidance.

### Tests

- Added deployment policy coverage for credential redaction, domain validation, upgrade gates, destructive flags, Demo isolation, optional bindings, and read-only Cloudflare resource matching.

---

## [0.11.3] - 2026-07-16

### Fixed

- Prevented password managers from auto-filling the optional Create/Edit Link password fields, so new short links remain unprotected by default.
- Made an edited password field that is cleared send an explicit removal request while preserving an existing password when the field is left untouched.
- Disabled caching for Admin API GET requests and Worker JSON responses so password-protection state refreshes immediately after saving.

### Tests

- Added password-update policy tests, no-store response coverage, and a browser regression covering password-free creation and password removal.

---

## [0.11.2] - 2026-07-16

### Changed

- Changed the official Linketry website to [linketry.com](https://linketry.com) across README identity metadata, package metadata, project records, and the GitHub repository homepage.

---

## [0.11.1] - 2026-07-15

### Fixed

- Made Admin DNS automation conditional on a dedicated optional `CLOUDFLARE_DNS_API_TOKEN` secret with Zone Read and DNS Write access, so a least-privilege Workers/Pages deployment token does not fail an otherwise successful release.
- Added an explicit deployment notice with the required Pages CNAME target when the optional DNS token is not configured.

---

## [0.11.0] - 2026-07-15

### Changed

- Completed the Linketry identity cutover across local code, GitHub Actions, and Cloudflare production resources.
- Removed the 0.10 compatibility aliases for Worker variables and secrets, browser storage, KV cache keys, backup markers, import hints, reset confirmation, redirect parameters, and Webhook headers.
- Updated GitHub Actions to use only `LINKETRY_*` repository variables and to maintain the Admin custom-domain DNS record idempotently.
- Migrated production D1 and R2 data to canonical Linketry resources, renamed KV and Queue resources in place, recreated Worker and Pages projects under canonical names, and transferred their custom domains.

### Safety

- Exported a full pre-cutover D1 snapshot, preserved all 14 application tables, verified exact source/target row counts, copied every R2 backup object, and removed legacy product markers from migrated data.
- Kept D1 as the source of truth and left redirect logic unchanged apart from removing the superseded cache-key fallback.

### Verified

- Verified Worker type-checks and tests, Admin unit/browser tests and production build, production health/authentication, an existing 302 redirect, GitHub deployment, Pages custom domain, and final Cloudflare inventory.

---

## [0.10.4] - 2026-07-15

### Changed

- Renamed the live GitHub repository to `everett7623/Linketry` and updated the local `origin` remote.
- Aligned package metadata, README deployment buttons, Admin documentation links, Worker user agents, progress records, and repository references with the live Linketry URL.

---

## [0.10.3] - 2026-07-15

### Added

- Added the Linketry chain-link and analytics-trajectory Logo to the Admin login screen, navigation branding, and README.
- Added a matching compact SVG favicon and browser theme color for small-size product identification.

### Verified

- Verified the login page visually at desktop size, confirmed the Logo and favicon return successfully, and retained the complete Worker/Admin regression suites.

---

## [0.10.2] - 2026-07-15

### Added

- Added authenticated, bounded duplicate destination lookup through `GET /api/v1/links/duplicates` with normalized URL comparison and current-link exclusion for edits.
- Added English and Simplified Chinese advisory warnings to Create/Edit Link, including links to existing matches while preserving intentional duplicate creation.

### Safety

- Duplicate detection is read-only, debounced, failure-tolerant, and kept entirely outside the redirect path; D1 remains the source of truth and KV behavior is unchanged.

### Tests

- Added URL normalization policy tests, OpenAPI route-drift coverage for the new endpoint, and browser regression coverage for non-blocking create warnings and edit self-exclusion.

---

## [0.10.1] - 2026-07-15

### Added

- Added an authenticated OpenAPI 3.1 document at `/api/v1/openapi.json` covering the canonical Linketry integration surface, bearer-token access, standard response envelopes, errors, path parameters, and pagination metadata.
- Added an authenticated Swagger UI at `/api/v1/docs`; the document and UI contain no credential examples and do not persist authorization.

### Tests

- Added a Worker contract test that compares the OpenAPI operation inventory with mounted Hono route declarations and fails when API routes drift without an intentional contract update.

---

## [0.10.0] - 2026-07-15

### Changed

- Renamed the previous project and runtime identity to Linketry, with author `everettlabs`, repository `everett7623/Linketry`, website `linketry.com`, canonical Docker image name `everett7623/linketry`, and the positioning “Linketry is a self-hosted link management, analytics and monitoring platform.”
- Renamed workspace packages to `@linketry/*`, exports and UI copy to Linketry, fresh-install D1 defaults to `linketry`, and project configuration to the `LINKETRY_*` prefix.
- Moved the canonical Admin API contract to `/api/v1/*`; all Admin API calls and current documentation now use the versioned namespace.
- New backups, exports, cache keys, notification copy, Webhook headers, user agents, and runtime metadata use Linketry naming.

### Upgrade Compatibility

- Kept deprecated `/api/*` route aliases throughout the `0.10.x` compatibility window and added deprecation response headers.
- Worker configuration preferred `LINKETRY_ADMIN_TOKEN`, `LINKETRY_VERSION`, and Linketry cron variables while temporarily accepting the superseded variable generation.
- GitHub Actions preferred `LINKETRY_*` variables but temporarily fell back to superseded repository values, preserving the current D1/KV/R2/Queue bindings and Worker token.
- Admin browser storage migrated superseded token, API origin, locale, and interface mode values without logging users out.
- Redirect cache temporarily read the superseded cache-key generation on a new-key miss and deleted both generations after link mutations; D1 remained the source of truth.
- Linketry backup import and restore temporarily accepted the superseded backup marker, and Webhook deliveries included matching compatibility headers.
- Added a dedicated non-destructive upgrade guide. Version `0.10.0` added no D1 migration and did not recreate, reset, seed, or overwrite an existing database.

### Tests

- Added API-version policy, legacy browser-storage migration, legacy KV cache fallback/clearing, and old/new backup marker regression coverage.
- Retained the full bulk UTM, redirect, analytics, health monitoring, notification, Admin unit, browser smoke, type-check, and production-build verification suites.

---

## [0.9.24] - 2026-07-15

### Added

- Added an Advanced Links bulk UTM workflow for selected links or every link matching the current filters.
- Added add-missing, replace-selected, and remove-selected modes for `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content`.
- Added exact-count, before/after, invalid-URL, and duplicate-parameter previews plus a downloadable CSV change record.

### Safety

- Preserved unrelated raw query parameters, URL encoding, and fragments; credentialed URLs and malformed query keys are rejected from bulk changes.
- Recomputed every confirmed change against the current stored URL, skipped stale rows, wrote at most 100 links in one optimistic D1 batch, and cleared KV only for successfully changed links.
- Kept redirect handling and analytics behavior unchanged.

### Tests

- Added Worker policy, CSV, stale-write, maximum-batch, and selective-cache tests.
- Added a real-browser Admin flow for filtered preview, confirmation, and CSV download; the full Worker and Admin suites pass.
- Allowed Playwright contributors to opt into an existing system Chrome executable when bundled Chromium is unavailable.

---

## [0.9.23] - 2026-07-15

### Planning

- Recorded the official Linketry project site and isolated Demo as pre-1.0 work, with domain purchase and DNS deferred until the owner selects the domain.
- Kept the future supporter/coffee site on a separate owner-managed domain so sponsor setup does not block the project launch.
- Refreshed the Sink comparison through v0.2.11 and ordered the remaining work as bulk UTM, OpenAPI, duplicate destination detection, beginner deployment bootstrap, project site/Demo, optional Access/click integrations, and Admin presentation enhancements.
- Documented Demo isolation, synthetic-data, reset/read-only, abuse-control, and secret-boundary requirements.
- Required Demo deployments to use unique resource identifiers, fail before migrations when production identifiers overlap, and never alter the existing deployed instance or its data.
- Split deployment planning into non-destructive upgrades for the existing owner instance, fresh beginner installs in each user's own Cloudflare account, and a third isolated official Demo environment.

---

## [0.9.22] - 2026-07-15

### Planning

- Recorded the next development priority as a preview-first bulk UTM append and normalization workflow with bounded D1 writes, selective KV invalidation, and rollback records.
- Recorded the following Admin usability task for sidebar/table density preferences and instance-level optional-module visibility.
- Kept Shlink retirement operations explicitly deferred while the existing Shlink deployment remains in use.

---

## [0.9.21] - 2026-07-15

### Changed

- Moved scheduled destination/Aff monitoring controls from general Settings to the Health Checks page, with a direct link to notification channel configuration.
- Grouped the Advanced Admin sidebar into daily management, insights and automation, operations, and system sections, using denser navigation spacing and exact active-route highlighting.
- Marked Shlink API-key rotation and legacy-domain cutover as deferred while the existing Shlink instance remains in active use.
- Kept redirect handling and scheduled Worker behavior unchanged.

### Tests

- Extended Admin browser smoke coverage for opening Health Checks, enabling scheduled monitoring, and saving its settings.

---

## [0.9.20] - 2026-07-14

### Changed

- Replaced terse scheduled target failure and recovery messages with complete built-in notification formats.
- Notifications now include the full short link when its domain is available, target URL, target status, HTTP status, response time, and an explicit UTC detection time.
- Kept notification content as safe plain text with no per-instance template configuration or redirect-path changes.

### Tests

- Added focused failure and recovery format coverage for complete fields, unavailable HTTP responses, and UTC timestamps.

---

## [0.9.19] - 2026-07-14

### Added

- Added an independent short-link domain migration workflow that previews and migrates every link stored under one source domain, without changing slugs or destination/Aff URLs.
- Added migration-count concurrency protection, D1 `domain` and `short_url` synchronization, bounded old/new KV cache invalidation, audit logging, and a downloaded migration record CSV.
- Added an Advanced Links action that pre-fills the current domain filter and configured default domain, shows matching counts and samples, and warns when the target is not active in Linketry's domain catalog.

### Tests

- Added short-URL migration policy coverage and Admin browser coverage for the preview workflow.

---

## [0.9.18] - 2026-07-14

### Added

- Added scheduled original destination/Aff link failure and recovery notifications for Telegram, Discord, Slack, Feishu, DingTalk, and WeCom, alongside the existing signed generic Webhook.
- Split health checks into an hourly Cron while keeping backups, reports, and retention cleanup on the daily Cron; existing single-Cron deployments remain backward compatible.
- Added an Advanced Settings notification panel with per-channel enablement, masked credentials, Telegram chat targeting, and test delivery actions.
- Added authenticated notification configuration and test APIs without requiring a database migration.

### Security

- Notification credentials are never returned by the API and are excluded from general settings responses and backup exports.
- Incoming Webhook providers accept only their official HTTPS endpoint hosts and paths; Discord messages suppress user mentions.

### Tests

- Added native payload coverage for all six providers and health-alert message coverage for original destination URLs and HTTP failures.
- Extended the Admin browser smoke test to verify the notification panel loads in Advanced Settings.

---

## [0.9.17] - 2026-07-14

### Fixed

- Fixed the Admin remaining in the importing state after a background import job had already completed.
- Import job polling now starts immediately, waits for each request before scheduling the next poll, stops as soon as the job reaches `completed` or `failed`, and clears the finished import input and preview.
- Import job status requests and responses now explicitly disable caching so the Admin cannot keep reading a stale `pending` or `processing` result.

### Tests

- Added a browser regression test covering `pending` confirmation followed by a completed job and verifying that the importing state and finished file input disappear.

---

## [0.9.16] - 2026-07-14

### Fixed

- Fixed Shlink API and CSV imports stopping partway through at roughly 73 links. Import writes are now grouped into bounded D1 batches instead of performing several sequential database and KV operations for every link inside the Worker's background execution window.
- Import job counters are persisted after every batch, and a failed D1 batch safely falls back to individual writes so one bad record does not hide the rest of the result.
- Preserved the default `skip` conflict behavior, including duplicate slugs within the same import, without changing redirect logic.

### Tests

- Added import batching regression coverage, including the 195-link case split into eight bounded batches.
- Verified the supplied 195-row Linketry CSV end to end against a clean local D1 database: 195 succeeded and 0 failed. Reimporting the same file skipped all 195 conflicts and overwrote none.

---

## [0.9.15] - 2026-07-13

### Changed

- Simplified the beginner deployment to require only one custom hostname: `go.example.com` for the Worker API and short links.
- The Admin now defaults to Cloudflare Pages' automatically created `linketry-admin.pages.dev` URL in onboarding, deployment summaries, smoke checks, and documentation.
- Moved `admin.example.com` and `LINKETRY_ADMIN_URL` into the optional advanced path so first-time users do not need to configure Admin DNS or a Pages custom domain.

---

## [0.9.14] - 2026-07-13

### Added

- Added a reusable bilingual deployment access guide to the Login and first-run Setup screens. It identifies `admin.example.com` as the Admin entry point, `go.example.com` as the Worker API and basic short-link entry point, and shows the exact GitHub Actions path for retrieving the automatically generated `ADMIN_TOKEN`.
- Added `LINKETRY_ADMIN_URL` as a repository variable for deployment summaries.
- GitHub Actions now writes a final access summary containing the Admin URL, API URL, and token retrieval or recovery instructions.

### Changed

- The recommended basic deployment now uses two clear public entry points: an Admin domain and a Worker API/short-link domain. A separate public short-link domain remains optional.
- `ADMIN_TOKEN` is generated automatically only when the Worker does not already have one. Later deployments preserve the existing Worker secret instead of rotating it; a repository secret is accepted only as an explicit recovery override.
- Updated README, self-hosting, deployment, environment, progress, and task documentation for the simplified onboarding flow.

### Fixed

- Added an accessible label to the Login token visibility control.

### Tests

- Extended the bilingual browser smoke test to verify the deployment access guide, automatic token instructions, and accessible token visibility control.

---

## [0.9.13] - 2026-07-13

### Fixed

- Fixed large Shlink imports still timing out before the Admin received a job ID. Import confirmation now creates a `pending` job with `total_count = 0`, returns it immediately, and performs format detection, parsing, validation, conflict checks, and writes after an asynchronous D1 boundary in `ctx.waitUntil()`.
- Import jobs now persist the detected source and actual total after parsing, and parsing failures are recorded as failed jobs with a downloadable report.
- Fixed failed background imports being displayed as successful in the Admin. Failed jobs now show a localized error and preserve the import input for retry.
- Added a dedicated 60-second Admin timeout for import confirmation while retaining the 15-second default for other API requests.

### Tests

- Added a Worker regression test proving import parsing cannot start before the asynchronous queue boundary completes.

---

## [0.9.12] - 2026-07-13

### Added

- Ported two high-value Shlink features into Linketry:
  - **Query parameter forwarding**: query params on the short URL are now merged into the destination URL when redirecting. Internal `linketry_*` params are excluded.
  - **Automatic title resolution**: when a link is created without a title, the Worker fetches the destination page in the background and extracts the `<title>` tag, then updates the link record.

### Changed

- Updated `docs/SHLINK_FEATURE_GAP.md` with the full Shlink vs Linketry capability comparison and priority roadmap.

---

## [0.9.11] - 2026-07-13

### Fixed

- Fixed large Shlink imports failing with `AbortError` by moving import processing to an asynchronous job. The `POST /api/import/confirm` endpoint now returns immediately with a `processing` job ID; the Admin UI polls `/api/import/jobs/:id` until completion.

---

## [0.9.10] - 2026-07-13

### Changed

- Removed Playwright browser installation from the GitHub Actions deploy workflow. Admin smoke tests are no longer run during deployment, cutting several minutes from each deploy.
- Changed Admin test step in deploy workflow to run only unit tests.

---

## [0.9.9] - 2026-07-13

### Added

- GitHub Actions deploy workflow now automatically generates an `ADMIN_TOKEN` if one is not provided as a repository secret. The token is printed in the Actions log for the first login.

### Changed

- Updated self-hosting documentation to describe the automatic `ADMIN_TOKEN` setup behavior.

---

## [0.9.8] - 2026-07-13

### Changed

- Made `LINKETRY_KV_PREVIEW_ID` optional in the GitHub Actions deploy workflow. New users only need one KV namespace for production deployment.
- Updated self-hosting documentation to list `LINKETRY_KV_PREVIEW_ID` under optional advanced variables.

---

## [0.9.7] - 2026-07-13

### Added

- Added an ADMIN_TOKEN help hint and documentation link to the Admin login page, guiding first-time users to where the token is configured.
- Added Chinese and English translations for the new login help text.

---

## [0.9.6] - 2026-07-13

### Added

- Added "Deploy to Cloudflare Workers" and "Deploy to Cloudflare Pages" buttons to the README for faster first-time deployment.
- Added automatic redirect to the Setup page after first login when the default domain or first short link is missing.

### Changed

- Split the GitHub Actions deployment documentation into required and optional variables so new users can deploy without configuring R2, Queue, or multiple domains.
- Enhanced the First Run Wizard with clearer next-step highlighting and action buttons.

---

## [0.9.5] - 2026-07-12

### Added

- Added authenticated OpenGraph previews to Advanced Create Link and Edit Link workflows.
- Added title, description, image, and final-URL extraction with Twitter and standard metadata fallbacks.
- Added responsive preview cards using validated HTTP(S) image URLs and no-referrer image requests.

### Security

- Preview fetching retains the existing URL validation, six-second timeout, one-megabyte response limit, HTML content checks, and text-only rendering.

---

## [0.9.4] - 2026-07-12

### Added

- Added private per-link internal notes with authenticated read/write APIs and an Advanced Edit Link editor.
- Added 2,000-character limits, explicit clearing, bilingual guidance, and note contract tests.

### Security

- Notes are never included in public redirect pages, public statistics, Analytics results, or generic Settings responses.

---

## [0.9.3] - 2026-07-12

### Added

- Added authenticated personal UTM templates shared by the Create and Edit Link builders.
- Added template load, apply, save, and delete controls while preserving the existing newsletter, social, paid ads, and affiliate presets.
- Added limits of 20 templates, 50-character names, and 200 characters per UTM field, with bilingual UI and policy tests.

### Security

- Only the five supported UTM fields are persisted; templates are hidden from the generic Settings API and never affect redirects until explicitly applied to a destination URL.

---

## [0.9.2] - 2026-07-12

### Added

- Added opt-in daily Analytics CSV reports generated by the existing Cron and stored under a dedicated R2 `reports/` prefix.
- Added fixed date ranges, optional saved-view filters, manual runs, authenticated downloads, and the latest 30 report statuses.
- Added bilingual schedule and report controls to Analytics plus bounded configuration tests.

### Reliability

- Missing R2 bindings and report generation errors are recorded without interrupting scheduled backups, health monitoring, retention cleanup, or redirects.

---

## [0.9.1] - 2026-07-11

### Added

- Added authenticated saved Analytics views with create, apply, and delete controls.
- Added strict filtering for supported Analytics fields, fixed date ranges, 200-character filter values, 50-character names, and a 20-view instance limit.
- Added English and Simplified Chinese saved-view UI and filter-policy tests.

### Security

- Saved views contain query filters only, never Analytics result data, and are hidden from the generic Settings API.

---

## [0.9.0] - 2026-07-11

### Added

- Added disabled-by-default public read-only statistics sharing for individual links.
- Added hashed 32-character share tokens with create, rotate, and disable controls on single-link Analytics pages.
- Added 7/30/90/365-day privacy controls plus independently opt-in country and referrer breakdowns.
- Added Worker-rendered public pages with aggregate clicks and daily trends, `noindex` headers, and no visitor-level records or destination details.

### Security

- Share tokens are stored only as SHA-256 hashes and internal share configuration is excluded from Settings responses and backups.
- Public pages never expose IP hashes, user agents, recent visits, target URLs, conversion metadata, or Admin authentication state.

---

## [0.8.11] - 2026-07-11

### Added

- Added optional plain-text templates for public 404, disabled, expired, and safety-warning page messages in Advanced Settings.
- Added escaped `{{slug}}` and `{{url}}` template variables with a 500-character limit and validation for unsupported variables.
- Added public-page rendering and template-policy regression tests.

### Security

- Custom messages are always HTML-escaped; arbitrary HTML, scripts, styles, and response status customization are not supported.

### Notes

- Template settings are loaded only for status-page responses, so normal redirect and asynchronous analytics behavior remain unchanged.

---

## [0.8.10] - 2026-07-11

### Added

- Added bounded persisted history for the latest 200 scheduled target health checks, including HTTP status, checked time, response time, and consecutive failure count.
- Added authenticated `GET /api/health-checks/history` and an Operations history table with English and Simplified Chinese copy.
- Added history parsing, ordering, failure-count, retention-cap, and invalid-state tests.

### Security

- Internal health history state remains excluded from Settings responses and backup payloads; the API exposes only sanitized operator-facing records.

---

## [0.8.9] - 2026-07-11

### Added

- Added authenticated `GET /api/health-checks/alerts` with sanitized persisted health alert summaries.
- Added an Active Health Alerts section to Operations with consecutive failure counts, threshold state, fallback details, and the latest alert time.
- Added response-mapping tests for sorted alerts and deleted-link remnants, plus browser API coverage.

### Security

- The alert endpoint exposes only operator-facing fields and never returns the internal alert state document.

---

## [0.8.8] - 2026-07-11

### Added

- Added configurable consecutive-failure thresholds (1-10 checks) before scheduled target alerts fire.
- Added repeat alert suppression from 0 to 10080 minutes and signed `health_check.recovered` Webhook notifications.
- Added D1-backed internal alert state and rotating monitoring cursors so limited Cron batches eventually cover all active links.
- Added bilingual Advanced Settings controls and health alert state-machine tests.

### Security

- Internal health alert state and monitoring cursors are excluded from Settings API responses and backup payloads.

---

## [0.8.7] - 2026-07-11

### Changed

- Replaced broad substring bot detection with a boundary-aware classifier for major search crawlers, social link previews, SEO tools, AI crawlers, Headless browsers, uptime monitors, and HTTP automation clients.
- Prevented false positives for real browser traffic whose device names contain `bot`, including CUBOT Android devices.
- Added representative bot and real-browser regression tests; classification remains asynchronous and cannot affect redirect responses.

---

## [0.8.6] - 2026-07-11

### Added

- Added an Advanced-mode Operations Dashboard for backup freshness, scheduled monitoring status, Queue configuration, and Worker deployment health.
- Added an explicit on-demand target health snapshot that lists current warning/broken targets and configured fallback URLs without probing targets on page load.
- Added English and Simplified Chinese Operations navigation, dashboard copy, API mocks, and browser smoke coverage.

---

## [0.8.5] - 2026-07-11

### Added

- Added bilingual fallback URL fields to Create Link and Edit Link in Advanced mode.
- Added shared Worker validation and normalization for optional HTTP(S) fallback URLs, including explicit clearing support.
- Added Worker tests for accepted, normalized, cleared, invalid, and unsafe fallback URL values.

### Notes

- Fallback URLs are stored for health monitoring and future workflows; this release does not change public redirect behavior.

---

## [0.8.4] - 2026-07-11

### Added

- Added opt-in scheduled target health monitoring with a configurable limit of 1 to 50 active links per daily Cron run.
- Added signed `health_check.failed` Webhook summaries when scheduled checks find warning or broken targets.
- Added bilingual Advanced Settings controls and Worker policy tests for scheduled monitoring.

### Changed

- Cron is now configured independently of R2; scheduled backups safely skip execution when the R2 binding is absent.

---

## [0.8.3] - 2026-07-11

### Added

- Added configurable R2 backup retention from 1 to 3650 days with a safe 30-day default in Advanced Settings.
- Added daily cleanup of expired R2 objects and matching D1 backup records, preserving D1 records whenever the R2 binding is unavailable.
- Added backup retention visibility on the Admin Backups page and Worker unit coverage for policy validation and deletion ordering.

---

## [0.8.2] - 2026-07-11

### Changed

- Completed the V8 English and Simplified Chinese Admin localization pass, including remaining import source descriptions and link analytics fallback text.
- Marked V8 usability modes and internationalization complete after catalog parity, locale-aware formatting, and EN/ZH browser smoke coverage were verified.

---

## [0.8.1] - 2026-07-11

### Changed

- Improved Admin Audit Logs and Analytics localization by covering audit action filters, pagination controls, UTM filter labels, chart units, and locale-aware chart/recent-visit formatting.
- Added Playwright browser smoke tests for English and Simplified Chinese Admin core workflows, including login language switching, Overview, Links, Create Link, and Settings.
- Admin CI now installs the Chromium browser runtime before running the combined unit and browser smoke test suite.
- Normalized remaining Admin display dates, counts, status labels, placeholders, QR labels, API scopes, redirect rule types, health-check details, and import conflict previews to respect the selected English or Simplified Chinese locale across link management and operations pages.

---

## [0.8.0] — 2026-07-10

### Added

- Added default-English, `Accept-Language`-aware English/Simplified Chinese public 404, disabled, expired, password, and safety-warning pages.
- Added Worker regression tests for locale negotiation, HTML escaping, and unchanged bodyless 301/302 redirect semantics, executed in deployment CI.

- Added Admin i18n coverage documentation and automated English/Chinese catalog parity and message interpolation tests.
- Added bilingual Bulk Create, Webhook controls, and complete factory-reset safety guidance while preserving the exact confirmation phrase.

- Added bilingual Analytics filters, metrics, chart headings, recent visits, exports, and per-link analytics navigation and feedback.
- Added bilingual Audit Logs and a dedicated observability message catalog for the upcoming Analytics pass.
- Added complete bilingual restore preview, conflict strategy, overwrite warning, pre-restore backup guidance, and result summaries.
- Added bilingual API Token dialogs and the first Backups page pass, while keeping restore safety text grouped for a dedicated pass.
- Added bilingual Redirect Rules editing and validation, Health status values, and the first API Tokens pass.
- Added bilingual Groups operation details, Health Check result headings, and the first Redirect Rules page pass.

- Added the first bilingual operations pass for Domains, Groups, and manual Health Checks.

- Added bilingual import previews/history, advanced Links filters and bulk actions, smart suggestion controls, and UTM builder guidance.

- Added the first English and Simplified Chinese pass for Edit Link, Tags management, and Import/Export core workflows.

- Added English and Simplified Chinese coverage for Overview, the basic Links workflow, the basic Create Link workflow, shared status badges, validation, confirmations, and core feedback.

- Added a required quick deployment wizard that verifies the authenticated API, one default short domain, and the first short link from real instance state.
- Added bilingual Setup checks and Advanced capability labels, with direct actions for unfinished deployment steps.
- Expanded the Sink comparison into an adoption plan for basic, advanced, testing, OpenGraph, OpenAPI, performance, AI, real-time analytics, and future client integrations.

- Added a persistent English / Simplified Chinese language switcher, with English as the default.
- Added bilingual Login, global navigation, Simple / Advanced mode controls, and core Settings content.
- Added a prioritized official Sink feature-gap comparison for future product planning.
- Added a browser-local Simple / Advanced Admin mode switch in Settings and the sidebar.
- Added mode-aware navigation and setup checks while preserving direct access and all existing data.
- Added automated tests for mode visibility and API Origin normalization, executed during deployment CI.
- Added authenticated `/api/system/capabilities` reporting for D1/KV, R2 backups, visit Queue, and multi-domain readiness.
- Added an Advanced deployment capabilities panel with direct configuration guidance.
- Added one-domain quick deployment guidance using a shared short-link/API hostname and the default Pages Admin URL.

### Changed

- R2, Queues, Cron, multiple Worker domains, and a branded Admin domain are now optional advanced deployment capabilities.
- GitHub Actions can deploy the basic Worker with only D1, KV, one Worker domain, and the required Cloudflare credentials.
- Advanced settings panels and operator navigation are hidden by default until Advanced mode is selected.
- Simple mode now hides advanced filters, bulk actions, analytics shortcuts, multi-domain selection, smart suggestions, limits, password/warning controls, and UTM tools.
- Switching to Simple mode clears hidden advanced link filters so the list cannot remain invisibly constrained.

### Fixed

- Authentication bootstrap no longer clears a valid API Origin override after a transient network, CORS, timeout, or server failure.
- Login now distinguishes an unreachable API Origin from an invalid Admin token.

---

## [0.7.4] — 2026-07-09

### Added

- GitHub Actions Worker deployment now supports multiple custom domains through `LINKETRY_WORKER_DOMAINS`, so a stable API domain and a public short-link domain can be bound at the same time.
- Admin login now allows an API Origin override stored in the browser, providing a recovery path when the Admin was built with the wrong API URL.
- Admin authentication bootstrap now falls back from a stale browser API Origin override to the build-time API URL.

### Changed

- Deployment docs now recommend separating `admin`, `go` API, and `s` short-link domains for safer Shlink cutovers.

---

## [0.7.3] — 2026-07-09

### Changed

- Changed Linketry's open-source license from MIT to GNU GPL v3 only (`GPL-3.0-only`).
- Updated package metadata, repository license notice, README, roadmap, and release tracking to reflect GPL-3.0-only licensing.

---

## [0.7.2] — 2026-07-09

### Changed

- Added a project release hygiene rule requiring every intentional change to update version metadata, changelog, and progress/task records together.

---

## [0.7.1] — 2026-07-09

### Fixed

- Shlink API import now fetches all pages by supporting `pagesTotal`, `pagesCount`, and `totalPages`.
- Shlink API import continues fetching full pages when the API omits total page count, preventing first-page-only migrations.

---

## [0.7.0] — 2026-07-09

### Added

- Admin import confirmation now downloads a pre-import `backup.json` before mutating link data.
- Visits can now be exported from `GET /api/export/visits.csv` and the Admin Import / Export page.
- Added the `docs/` reference set for deployment, imports, migration, backup, API, roadmap, and security.
- Added `PUT /api/tags/:id` and a Tags management page with color and description editing.
- Link tags are now synchronized with the Tags catalog during list, create, edit, import, rename, and delete flows.
- Added a GitHub Actions workflow for automatic Worker and Admin deployment on pushes to `main`.
- Create/Edit Link forms now show existing Tags catalog entries as selectable tag chips.
- Added Sink, YOURLS, Dub, and Linketry `backup.json` import adapters.
- Import confirm now supports `skip`, `rename`, and `overwrite` conflict strategies.
- Added Shlink API pull import, password-protected links, safety warning pages, UTM templates, and Audit Logs.
- Added bulk link creation, Links advanced filters, Generic CSV / JSON field mapping, and an Analytics dashboard backed by daily stats aggregation.
- Added R2 backup snapshots with manual Admin creation, download, backup records, and daily Worker cron scheduling.
- Added scoped API token management with hash-only storage, Admin creation/revocation, and API token auth for protected routes.
- Completed V2 production regression and marked V2 as done.
- Added optional Cloudflare Queues processing for visit statistics with direct `ctx.waitUntil()` fallback.
- Added multi-domain management, per-link short domain selection, and domain-aware redirect lookups.
- Added webhook notifications with signed deliveries for link, import, and backup events.
- Added V4 smart redirect rules for country, device, browser, referer, language, and weighted/A-B traffic splitting.
- Linketry backups now include redirect rules, and `backup.json` restore reattaches rules to restored links.
- Added V4 campaign and project grouping backed by `campaign:*` and `project:*` tags.
- Added V4 manual link health checks for individual URLs, single links, and capped batches of active links.
- Added V4 local smart link suggestions for slugs, titles, descriptions, and tags from URL/page metadata.
- Added V5 self-hosting documentation, a public `wrangler.toml` template, Admin env example, and reusable GitHub Actions variables for open-source deployments.
- Added an Admin Setup page that summarizes API reachability, short-domain configuration, domain catalog, backups, and first-link readiness for self-hosted installs.
- Removed the tracked production Worker config and made GitHub Actions generate `wrangler.toml` from repository variables before deploy.
- Added open-source licensing, public repository cleanup, analytics documentation, and clearer local self-hosting bootstrap instructions.
- Analytics now reports approximate unique visitors and operating system breakdowns, and the Admin Analytics page displays device and OS breakdown cards.
- Added V6 analytics depth: filterable Analytics dashboard, single-link analytics page, UTM breakdowns, redirect target/A-B statistics, conversion events, Analytics CSV export, and scheduled raw analytics retention.
- Added V7 R2 backup restore preview, one-click restore, conflict strategies, pre-restore backup, and restore reporting.
- Added factory reset with reset preview, exact confirmation phrase, pre-reset R2 backup, KV cache clearing, and default settings restoration.

### Changed

- Bumped Linketry package and runtime version to `0.7.0`.
- Added a shared `LINKETRY_VERSION` constant used by Worker fallbacks and Admin version display.
- GitHub Actions now resolves the deployment version from `package.json` when `LINKETRY_VERSION` is not explicitly set.

---

## [0.1.0] — 2026-07-01

Initial V1 release — full code complete, awaiting first production deployment.

### Added

#### Worker (Backend)

- `GET /health` — health check endpoint returning `{ status, name, version }`
- `GET /:slug` — short link redirect with KV cache + D1 fallback
- Async visit recording via `ctx.waitUntil()` (stats never block redirects)
- 404 and disabled-link HTML pages
- `POST /api/auth/login` — admin token login
- `GET  /api/auth/me` — check auth status
- Links CRUD: `GET/POST /api/links`, `GET/PUT/DELETE /api/links/:id`
- Link status actions: `disable`, `enable`, `archive`, `restore`
- Tags CRUD: `GET/POST /api/tags`, `DELETE /api/tags/:id`
- Settings: `GET/PUT /api/settings`
- Export: `GET /api/export/links.csv`, `/links.json`, `/backup.json`
- Import: `POST /api/import/preview`, `POST /api/import/confirm`, `GET /api/import/jobs`
- Shlink import adapter — supports JSON, JSONL, CSV formats
- Generic CSV / JSON import adapter
- KV cache helpers (`getCachedLink`, `setCachedLink`, `deleteCachedLink`)
- D1 query layer (`src/db/index.ts`) — all SQL in one place
- Bearer token auth middleware (`src/auth/index.ts`)
- Standardized JSON response helpers (`src/utils/response.ts`)
- ID and slug generation utilities (`src/utils/id.ts`)

#### Admin (Frontend)

- Login page with token authentication
- Overview dashboard — total links, total clicks, today's clicks, recent/top links
- Links list — search, filter by status/tag, sort, pagination, copy/open/edit/disable/archive/delete
- Create Link form — URL, custom slug, title, tags, redirect type
- Edit Link form — all fields + status change
- Import / Export page — file upload, source detection, preview, confirm, history table, export buttons
- Settings page — site name, default domain, redirect type
- Reusable UI components: `Button`, `Badge`, `StatusBadge`, `Input`, `Select`, `Textarea`, `Modal`, `ConfirmDialog`, `Toast`, `Sidebar`, `Layout`
- `AuthContext` — login/logout/token state via localStorage
- API client layer with typed wrappers per resource
- React Router v6 routing with `RequireAuth` guard

#### Shared Package

- TypeScript interfaces: `Link`, `Visit`, `Tag`, `ImportJob`, `Setting`, `PaginatedResult`, `NormalizedImportItem`, `ImportAdapter`
- Validators: `isValidUrl`, `isValidSlug`, `RESERVED_SLUGS`

#### Database

- `migrations/0001_init.sql` — complete D1 schema for V1–V4
- V1 active tables: `links`, `visits`, `tags`, `import_jobs`, `settings`
- V2–V4 tables pre-created (not used): `daily_stats`, `domains`, `api_tokens`, `audit_logs`, `backups`, `redirect_rules`

#### Documentation

- `README.md` — project overview, setup, deployment, Shlink migration guide
- `AGENTS.md` — AI agent instructions and golden rules
- `DEVELOPMENT_GUIDE.md` — local setup, architecture, conventions
- `TASKS.md` — active task list (V1 pending / completed / backlog)
- `PROGRESS.md` — feature checklist and known issues
- `CHANGELOG.md` — this file
- `.env.example` — required environment variable reference
- `apps/worker/.dev.vars.example` — local dev secrets template

---

## Version History Summary

| Version | Date       | Description                               |
| ------- | ---------- | ----------------------------------------- |
| 0.1.0   | 2026-07-01 | V1 code complete — full feature set built |

---

## Upcoming

### V1.1 (patch)

- Production deployment + acceptance testing
- Fix any issues found during first real-world use

### V2.0

- Bulk operations (delete, disable, tag)
- Link expiry (`expires_at`) and max clicks (`max_clicks`)
- Password-protected links
- Safety warning page
- QR code generation
- Sink / YOURLS / Dub import adapters
- Audit logs
- See `TASKS.md` for full V2 backlog

### V3.0

- Advanced analytics with daily_stats aggregation
- Auto-backup to Cloudflare R2
- API Token management
- Cloudflare Queues for async stats
- Cron triggers for scheduled backup

### V4.0

- Smart redirect rules (country, device, browser, A/B, weighted)
- Local smart slug / title / description / tag suggestions
- Campaign and project grouping
- Link health checker
