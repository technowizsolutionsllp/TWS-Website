# Changelog

All notable changes to the Technowiz Solutions website and its backend services. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). How the system fits together: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## About the versions

The repository had no release tags and `package.json` has always said `0.1.0`. The versions below were assigned **afterwards** from the merged pull requests and commit history (Aug to Nov 2026), so each one is a point in history, not a build that was tagged at the time. From here on a version is created when a change is released: move the `Unreleased` entries under a new heading, bump `version` in `package.json` and tag the merge commit (`git tag v0.8.0`). Until that is done, `package.json` does not match the latest heading.

- Minor (`0.x.0`): a feature or an interface change (new page, API, endpoint, migration).
- Patch (`0.x.y`): fixes and small adjustments.
- `1.0.0`: reserved for when the PinchPDF trial and telemetry are live in production with reviewed legal text.

Interfaces that carry their own version are listed in [Interface versions](#interface-versions) at the end.

Entries link to pull requests in [technowizsolutionsllp/TWS-Website](https://github.com/technowizsolutionsllp/TWS-Website). Changes pushed without a pull request are marked "direct".

## [Unreleased]

Branch `telemetry-insights`, not yet merged or deployed.

### Added
- **Search fixes from the SEO audit** ([docs/SEO_AUDIT.md](docs/SEO_AUDIT.md)). `/legal` has its own link-preview tags, the product pages use PNG icons for link previews (SVG is not shown by Facebook, LinkedIn, X or WhatsApp), `og.png` shrank from 1.27 MB to 478 KB, the About title no longer repeats the brand, the sitemap no longer claims every page changed today, and `/favicon.ico` exists. Items that need Cloudflare or a decision are listed in the audit.
- **The site in seven languages.** English, German, Japanese, French, Korean, Spanish and Italian, the languages the PinchPDF and NoDupe apps ship in. English stays at the bare addresses; the others live under `/de`, `/ja`, `/fr`, `/ko`, `/es` and `/it` (home, `/about`, `/get-support`, `/pinchpdf`, `/nodupe`). A language menu in the header links to the same page in each language. The menus, footer, contact popup and support form are translated too. Terms, Privacy and the legal index stay English only and are labelled "(English)" in translated pages. See [docs/TRANSLATIONS.md](docs/TRANSLATIONS.md).
  - Search: each page lists all languages and `x-default` with `hreflang` (in the page and in `sitemap.xml`), a self-referencing canonical, `og:locale`, and `<html lang>` set by `middleware.ts`. `/en` redirects to the bare address.
  - Japanese and Korean get their own line-breaking and font rules in `globals.css`.
  - The values the server receives stay English (the "Other / not sure" product and the service names), and API error messages are still English. No API changed, so Swagger is unchanged.
  - The translations are machine drafts and need a native review before they are promoted.
- **The plan of a buy click, PinchPDF and NoDupe.** `buy_clicked` on `POST /api/{pinchpdf,nodupe}/trial/v1/telemetry` may carry `plan` (`individual` or `business`, the button that was clicked). It is covered by the signature and stored. Apps that send no plan sign an empty one as before and are still accepted. The Insights Buying tab adds a "Buy clicks by plan" chart (Individual, Business, Not stated), and the Buying JSON adds `clicks`, `clicks_by_plan` and `series.clicks_*`. The shared telemetry vectors gain two buy clicks with a plan and two rejects; copy both files and their `.sha256` to the app repositories. Swagger and `docs/PINCHPDF_TELEMETRY.md` are updated. No migration: `telemetry_events.plan` already exists.
- **Continuing a free trial on a recognised computer (trial protocol 1, revision 5), PinchPDF and NoDupe.**
  - New sealed endpoint `POST /api/{pinchpdf,nodupe}/trial/v1/lookup`: tells the app whether this computer already holds a trial (`found` with state, counts, registration date and masked email; `already_used` for a revoked trial; `none`). It writes nothing.
  - `/register` takes an optional `resume` (the support reference from `lookup`). A recognised computer whose request carries `resume` or the same email continues its trial with the stored count (`restored: true`, original id and date); another email is refused with `already_used`, the registration date and a masked name.
  - A continue moves the trial to the new install key (the old one is kept in `pubkey_retired`), records the new consent, replaces a name or email that was sent, merges NoDupe's per-mode counts, and writes a `trial_audit` row (`restore`).
  - New consent version `2026-11-28` of the trial terms and privacy notice for both products (the apps must send it); Swagger, Health probes and self-test, and Insights (`lookup` requests, `restored` outcome) are updated.
  - Shared vectors are revision 5 (`restore` section and a sealed lookup example); copy both files and their `.sha256` to the app repositories.
  - Admin Records shows when and how a trial was continued (also `restores` in the records JSON API). Privacy 2.6 mentions continuing, and the legal pages' last-updated date is November 28, 2026.
  - Races are handled: a trial revoked, reset or deleted between the read and the write is decided again, and an identical request is answered as a replay.
- **Checkout links** (`/admin/checkout`, with `GET /api/{pinchpdf,nodupe}/checkout/v1/links` and `.../open`).
  - Set where the Buy buttons in PinchPDF and NoDupe send buyers, per mode (Live, Test): the primary provider and Force, up to 4 link sets with a license type per link, promotions with optional start and end dates, and discount codes.
  - Each change is checked against the provider's real checkout page before it is saved: blocking in Live, a warning in Test. Saving goes through a review page with a reason, and in Live a confirmation when what buyers get changes. Every change, and each promotion starting or ending, is recorded in `checkout_audit`.
  - New migrations `0005_checkout_links.sql` (PinchPDF) and `migrations-nodupe/0003_checkout_links.sql`, and a new rate limiter `CHECKOUT_IP_LIMITER` (namespace 1011).
  - Swagger, Health check items and probes are added.
  - Until a setting is saved, the endpoints serve the links built into today's apps. The apps do not use the endpoint yet.
  - Legal text (last updated November 27, 2026): Privacy 2.8 describes the app's request (`/privacy#checkout-links`), and Terms Part B 7.2 says the checkout page's price applies and promotions can change without an app update. The trial notices are unchanged.
  - See [docs/CHECKOUT_LINKS.md](docs/CHECKOUT_LINKS.md), and for the app teams [docs/CHECKOUT_LINKS_APP_REFERENCE.md](docs/CHECKOUT_LINKS_APP_REFERENCE.md).
- **The app update check as a Worker of its own (`tws-updates`, `workers/updates`).** The same endpoints on the same addresses (`/api/pinchpdf/updates/v1/check`, `/api/nodupe/updates/v1/check`), served by the same handler, so the answers are identical; a website deploy or fault can no longer take the update check down. It adds a response header `x-served-by: tws-updates` so a cutover can be checked from outside, answers 404 for any other path and 405 for methods other than GET and HEAD, holds no secrets, and shares the rate limiter and the daily counters with the website. The website keeps its own copy of the endpoints as a fallback; nothing changes in production until the Worker is deployed and its two routes are added (runbook in `docs/UPDATES_WORKER.md`, rollback is deleting the routes). New scripts `npm run deploy:updates` and `deploy:updates:dry-run`, a CI dry run, and tests that keep the two `wrangler.json` files in step. **Deploy note:** a change to `RELEASES_REPO` or `RELEASE_PUBLIC_KEY` now needs both Workers deployed.
- **One releases repository per product.** `technowizsolutionsllp/app-releases_PinchPDF` and `app-releases_NoDupe` replace the shared `app-releases` (created blank, with an empty list each; no release was copied over, and the owner deletes the old repository), so a product's "Source code" archive and releases page no longer contain the other product. The setting `RELEASES_REPO` becomes `PINCHPDF_RELEASES_REPO` and `NODUPE_RELEASES_REPO` (website and `workers/updates`), the release scripts default to the product's own repository (`defaultRepo(product)`), and tests pin each product to its own repository. **Installed PinchPDF 1.3.0 and 1.4.0 only accept downloads from the old path, so they cannot update in the app and are reinstalled from the downloads page;** the app teams must change the download allowlist before the next release. See docs/RELEASES.md, "Split into one repository per product".
- **Retention job (`tws-retention`, `workers/retention`).** A Worker with a daily Cron Trigger (03:17 UTC) that erases trial name and email 24 months after the last contact, deletes trial records after 5 years and operator audit rows after 5 years, and deletes telemetry events after 24 months, for PinchPDF and NoDupe, each in its own database. Each erasure and deletion is audited (`retention-job`, support reference only). New manual script `scripts/trial-retention.mjs`, Health check items "Trial retention" per product, CI dry run, and [docs/RETENTION.md](docs/RETENTION.md). Deploy once with `npm run deploy:retention`.
- **Admin Records page** (`/admin/records`) and `POST /api/{pinchpdf,nodupe}/records/v1/{search,delete}`: find a trial record by name, email, support reference or trial id, then erase its name and email or delete it. Every deletion and every record shown is audited.
- **`docs/ROADMAP.md`.** Where the backend is going, what is frozen, and what may later be replaced by LicenseHub, with open questions and decisions.
- **PinchPDF app telemetry.** New sealed endpoint `POST /api/pinchpdf/trial/v1/telemetry` for buy clicks and license events (activated, deactivated, key changed), with plan (Individual or Business), a customer UUID as the common reference, and the same hashed device signals and app and OS version as the trial. No name or email. Events are signed with the install key, bound to the customer on first sight, idempotent on `event_id`, and rate limited per IP and per customer.
- **Insights tabs.** `/admin/insights` now has Trials, Buying, Licenses and Devices tabs. Buying shows buy attempts that were converted, pending or abandoned within a configurable window (`INSIGHTS_ABANDON_DAYS`, default 7); Licenses shows active licenses over time by plan; Devices shows deactivations (moved, same device, unused) and key changes. A deactivation is not counted as churn.
- **Insights JSON API.** `GET /api/pinchpdf/insights/v1/{buying|licenses|devices}` with the admin login, returning the same numbers as the charts.
- **Swagger.** The telemetry endpoint and the Insights API are described in the OpenAPI spec; a test fails when a route is missing from it.
- **Health check** covers the telemetry tables, both telemetry limiters and the telemetry and Insights API routes.
- **Migration `0003_telemetry.sql`:** `telemetry_customers`, `telemetry_devices`, `telemetry_events`.
- **Rate limiters** `TELEMETRY_IP_LIMITER` (namespace 1008) and `TELEMETRY_CUSTOMER_LIMITER` (1009).
- **Tests:** telemetry handler, edge cases, Insights computation (including seeded property tests against a reference model), health, shared protocol vectors written by an independent generator, and deploy-configuration guards (bindings, rate-limit ids, migration numbering, schema drift). 266 tests in total.
- **Smoke script** `scripts/telemetry-smoke.mjs`, which refuses to write to production without `--yes-production`.
- **CI:** telemetry vectors freshness check and `wrangler deploy --dry-run`.
- **Documentation:** root `README.md` (with an index of every document and which change needs which update), `docs/ARCHITECTURE.md`, this changelog, `docs/PINCHPDF_TELEMETRY.md`, and `docs/ADMIN.md` (the operator guide to `/admin`, moved out of the trial service doc). The open privacy and legal items are listed once, in the README.

### Changed
- **No draft notice on `/privacy` and `/terms`** (owner decision, November 27, 2026). The line "Draft: this text has not yet been reviewed by a legal professional and may change" is removed from the shared legal page frame (`app/legal/LegalShell.tsx`). The text itself is unchanged by this, and `reviewed: false` stays in the trial notice sources until counsel has reviewed it.
- **Trial legal pages always show the latest text.** `/pinchpdf/legal/privacy` and `/pinchpdf/legal/trial-terms` are the stable addresses; the old `/…/<version>` addresses redirect to them. The version key stays as the effective date and is still recorded with a trial's consent. A test checks that the latest key equals `TRIAL_TERMS_VERSION` and `TRIAL_PRIVACY_VERSION`, and the Health check probes the stable addresses.

- **Telemetry retention and erasure:** events are kept 730 days (24 months). `scripts/telemetry-purge.mjs` deletes older events and the customer and device records nothing refers to, or erases one customer on request (dry run by default). A Health check warns when the purge is overdue. Tests include a mutation check on the cutoff.
- **Consent rules for telemetry:** buy clicks are optional (consent, declining blocks nothing); activation, deactivation and key-change events rely on legitimate interest; the trial computer check needs consent (required for the trial). Written into the privacy policy and `docs/PINCHPDF_TELEMETRY.md`; the app must not send `buy_clicked` without opt-in.
- **Legal documents restructured (branch `legal-structure`):** `/privacy` and `/terms` stay the addresses. `/terms` now has Part A (new website terms) and Part B (the software license agreement, with the old section anchors, plus Schedule A PinchPDF and Schedule B NoDupe). The PinchPDF trial notice is Annex A of `/privacy` and the trial terms are Schedule A, Part 2 of `/terms`; the old `/pinchpdf/legal/*` addresses redirect there. New `/legal` index, PinchPDF license-events section in the privacy policy, notice of material changes in the terms, `docs/legal/` (structure, status and the two review documents), and a test that fails while any `OWNER TO CONFIRM` decision remains in the legal text.

- **Release publishing scripts:** `npm run release:publish` in the PinchPDF and NoDupe repositories (shared code in `scripts/release-publish-lib.mjs` and `scripts/release-cli.mjs`, copied byte-identically to them by `scripts/sync-release-scripts.mjs`; also `scripts/release-publish.mjs <Product> ...` here) sign a release, create the GitHub release with the installer, download it back and check its hash, then publish the list last, with a typed confirmation and a `--dry-run`. They refuse a private repository, an account that cannot write, an existing tag, a version that is listed or not newer than the channel's latest, and unknown options. `npm run release:update` (and `scripts/release-update.mjs`) changes rollout, pauses, withdraws, forces or edits notes without the signing seed and never touches the signed fields. Tested against an in-memory GitHub, including mutation checks.
- **App update check (server side):** `GET /api/pinchpdf/updates/v1/check` and `GET /api/nodupe/updates/v1/check` return whether a newer version exists, its major changes, a download link with SHA-256 and signature, `mandatory`, `min_supported` and `rollout_percent`, for the stable and beta channels. Installers are GitHub releases and the release list is a signed `index.json` per product (`PinchPDF/index.json`, `NoDupe/index.json`) in a public repository, read from `raw.githubusercontent.com` with a 5-minute cache and a last-good fallback; entries not signed by the release key are ignored. No Cloudflare storage service is used. No personal data is sent. `scripts/release-prepare.mjs` signs a release and builds the list for publishing. Includes Swagger, a Health check, probes, request counters, rate limiter `UPDATES_IP_LIMITER` (namespace 1010), shared test vectors and tests. `RELEASE_PUBLIC_KEY` accepts up to four comma-separated public keys (an entry signed by any of them is accepted), so the release key can be rotated without stranding installed apps. **Switched off until `RELEASE_PUBLIC_KEY` is set** (the public repository `technowizsolutionsllp/app-releases` exists and `RELEASES_REPO` is set; how it was created is recorded in `docs/RELEASES.md`) (steps in `docs/RELEASES.md`); the apps' client side is separate.

### Added (after review)
- **Windows code signing status recorded.** A self-signed, permanent certificate exists (publisher `Technowiz Solutions LLP`). Windows does not trust it on other computers, so SmartScreen still warns and the PinchPDF app's Authenticode check stays off (turning it on would refuse every update there). The documents say so, and that a certificate from a trusted authority is what would change it. The documents also no longer list the signing format and the app side as open: the PinchPDF app already uses the website's format.
- **`docs/UPDATE_FLOW.md`:** the final, single-page description of how a PinchPDF release is pushed and how the update reaches the app, with six UML diagrams (what to run when, what publish writes, the updater sequence between the app, the website and GitHub, where everything lives, the life of a release and the app's own states), every address and page, and an app-and-website alignment table checked against the PinchPDF app code.
- **Alignment fixes found against the PinchPDF app:** the app refuses a whole update answer whose `notes_url` is not on `technowizsolutions.com`, so publishing now refuses such a link and the website leaves one out of the answer (and reports it); and the app forces an install below `min_supported` even at rollout 0, so a paused release is now answered with `mandatory` false and `min_supported` empty.
- **GitHub Pages downloads pages.** The release scripts also write `<Product>/index.html`, a small static page (no script, inline CSS, light and dark, everything from the list escaped) served by GitHub Pages at `https://technowizsolutionsllp.github.io/app-releases/PinchPDF/` and `.../NoDupe/`, with an index page at the root. Pages is switched on for the releases repository (source: `main`, `.nojekyll`).
- **A public downloads page for each product on GitHub.** `PinchPDF/README.md` and `NoDupe/README.md` in `technowizsolutionsllp/app-releases` are generated from the signed list by every publish and update (and by `release-page`): current version, newest beta, every available version with its real download link, size, SHA-256 and what changed, newest first. Paused and withdrawn releases are not listed; notes are escaped. A failure to write the page never fails a publish.

### Added (guided release scripts)
- **`npm run release:publish` and `npm run release:update` ask what they need.** With no options in a terminal, publish lists the installers the build produced with their status (ready, already published, not newer), asks which to publish, shows the release notes it read and asks to confirm them, asks whether the release is mandatory, the rollout, and whether to do a dry run first (explained in the question), asks for the signing seed (hidden), and after a dry run asks whether to publish for real without repeating the questions. Update lists the published releases and asks which and what to do. Options such as `--rollout 25` or `--dry-run` answer a question in advance; with `--notes` (or a version) the commands ask nothing, as before.
- **`EXTERNAL_RELEASE_NOTES.md`** in each product repository holds the text users read on GitHub, on the downloads pages and in the app, one `## <version>` section per release. It is separate from the developer `CHANGELOG.md`. The shared code is `scripts/release-guided.mjs` (copied byte-identically to the product repositories with the other release scripts).

### Added (zip of the installer)
- **Every release also gets a zip of the installer**, for people whose browser blocks a bare `.exe` download. The publish script makes it (stored, fixed date, so the same installer always gives the same zip), attaches it to the same GitHub release, checks it in the draft and again in public, and the downloads pages link it next to the `.exe` with its SHA-256. The list entry gains `zip_file`, `zip_sha256` and `zip_size`, which only the page uses; the signed bytes, the website's answer and the apps are unchanged (the apps still update from the signed `.exe`). `--no-zip` leaves it out. A zip does not remove Windows' "unknown publisher" screen, which needs a trusted code-signing certificate. Releases published earlier have no zip.

### Changed (after review)
- **The signing seed is typed, never stored.** `release:publish` (and `release-prepare`) ask for the seed at a prompt each time: the seed is never shown, only a `*` per character and the number of characters received, so a paste can be seen to have arrived (paste with right-click, Shift+Insert or Ctrl+Shift+V). The `RELEASE_SIGNING_KEY` environment variable and the `--key-file` option were removed (a command that still passes `--key-file` is refused), and a piped or scheduled run is refused. `release:update` and `release:page` never ask for it.

### Removed
- **The old `/pinchpdf/legal/privacy` and `/pinchpdf/legal/trial-terms` addresses** (and their `/…/<version>` forms) no longer redirect, and their four Health check probes are gone. The PinchPDF app links to `/terms#schedule-a-trial` and `/privacy#pinchpdf-trial` directly. An old link to the removed addresses now shows a 404. `/license` still redirects to the license agreement.

### Fixed (found in review before merging)
- **The update check could not read the release lists on Cloudflare.** The loader asked `fetch` for `redirect: 'error'`, which Cloudflare Workers do not support, so every read failed with "Invalid redirect value" and the endpoints answered 503. It now uses `redirect: 'manual'` and refuses any 3xx answer without following it. The test stand-in for GitHub now rejects unsupported redirect modes the way the real runtime does, so this cannot hide again.
- **A pause now holds a mandatory release.** A release at rollout 0 is never forced, even when it is `mandatory` or the app is below `min_supported`; before, such a release went to every app at once and `--pause` did nothing. The publish summary says plainly that a mandatory release forces everyone.
- **Publishing creates the GitHub release as a draft, checks the stored installer, then publishes** (immutable releases do not accept files after publishing), then checks the public download, and only then publishes the list. A new release defaults to a 5% rollout (it was 100%).
- **Release list reading:** a list in which every entry is rejected (for example after a wrong key edit) no longer replaces the last good list; the size limit is applied while reading, not after; requests that arrive together when the cache expires share one request to GitHub; a repository setting whose part is `.` or that ends in `.git` is refused.
- **Tests:** `publishFromArgs` and `updateFromArgs` hold the argument handling (version guard, default installer, contradictory flags) and are tested, with mutation checks.

### Fixed (admin audit)
- **Saving on `/admin/checkout` and searching, erasing or deleting on `/admin/records` answered 403 Forbidden.** The admin pages send `Referrer-Policy: no-referrer`, and under it a browser sends `Origin: null` on a form post, even to the same site; the check against posts from other sites refused that. `Origin: null` is now decided by `Sec-Fetch-Site` (only `same-origin` passes). Tests now send the headers a browser sends.
- **NoDupe checkout links match the app.** NoDupe sells from the `technowizsolutions` Lemon Squeezy store (it moved from `anshul`, which the NoDupe app refuses), so the built-in Lemon Squeezy links and the allowed store changed. NoDupe's built-in order is now Dodo first, like the app, and its Test tab has the app's sandbox links (Dodo test products `pdt_0NsporlpNdBbCo4scTyrb` and `pdt_0NsppEGBQIrZBKWPiKapg`, and the store's test-mode links). A NoDupe setting already saved with `anshul` links fails the rules after this deploy, so the built-in links are served and the Health check shows it.

### Documentation
- **Release management pages** live in the product repositories: `RELEASE_MANAGEMENT.md` in PDF Compressor (PinchPDF) and in Duplicate Cleaner (NoDupe), linked from their READMEs and changelogs: the step-by-step publishing process, commands, rollout, rules, troubleshooting and three UML diagrams (publishing sequence, release life-cycle states, who holds what). NoDupe's page also explains how this flow sits beside its existing Tauri updater. This repository's README, `docs/RELEASES.md` and `docs/ARCHITECTURE.md` point to them, and `scripts/sync-release-scripts.mjs` keeps the shared code in step.
- **Release decisions recorded** in `docs/RELEASES.md` ("Decisions (and why)", "Signing layers and keys", "Key rotation", and the record of how the repository was set up) and in `docs/ARCHITECTURE.md` section 9: GitHub instead of R2; a separate public repository `technowizsolutionsllp/app-releases` in the Technowiz account; an offline Ed25519 release key with a primary and a backup, trusted as a list; seeds never in Cloudflare or GitHub; the public keys as a plain variable; Windows code signing as a separate layer; open items (signing format with the app team, Authenticode, privacy 2.8 review).
- **Releases:** `docs/RELEASES.md` and a Releases section in the README explain how website releases are cut and how app installers are published (GitHub releases in a public repository, a signed release list per product, an update-check endpoint, staged rollout, rollback). The server side is built (see the update check entry above); the apps' side is separate.

### Needs doing before this ships
- Apply migration 0003 (`npx wrangler d1 migrations apply pinchpdf --remote`) and run the smoke script on staging.
- Give the app team `docs/PINCHPDF_TELEMETRY.md`, the Swagger spec and `test/telemetry-protocol-vectors.json`.
- Update the privacy and terms text, store listings and in-app text: telemetry means licensed installs now send events, which the current wording says they do not. Open privacy and legal items are listed in the README.
- Deploy the `tws-retention` Worker (`npm run deploy:retention`) so the retention periods in the privacy notices are applied.
- Not built yet: a server-side consent gate that stores consent evidence.

## [0.7.1] - 2026-11-21

### Fixed
- `/admin/insights` no longer answers 503 when `trials.product` is missing (migration 0002 not applied): every trial is treated as PinchPDF and a notice names the migration command. ([#12](https://github.com/technowizsolutionsllp/TWS-Website/pull/12))
- Every Insights panel is drawn even with no data (empty axes and zero bars instead of "Not available yet").

## [0.7.0] - 2026-11-21

### Added
- **Admin health check** at `/admin/health`: live status per item with the error when something fails, refreshing on demand or every 30 seconds, 1 minute or 5 minutes. Server checks (D1, tables and migration 0002, trial secrets, rate limiters, email settings, docs login), a trial API self-test that seals real `register` and `usage` requests to the server's own handlers for every accepted key id without writing, the server public key per `kid`, and browser probes of the trial, contact, support, admin and docs routes, every site page and site files. ([#11](https://github.com/technowizsolutionsllp/TWS-Website/pull/11))
- `scripts/trial-pubkey.mjs` derives the public key from an existing private key.
- `GET /api/pinchpdf/trial/docs/health` reports configuration problems (names and reasons, never values).

### Changed
- **Trial secrets are validated.** `PII_KEY` and `TRIAL_KEY_<kid>` must be exactly 32 bytes in base64url; hex is called out by name. Any missing or malformed secret makes the three trial endpoints answer **503** with one `config_invalid` log line, instead of a silent 400 or a crash. Refused sealed requests log a reason and the `kid` (capped per minute).

### Deploy note
- With hex values for `PII_KEY` and `TRIAL_KEY_k1`, the trial endpoints answer 503 until both are re-set as 43-character base64url values and the app embeds the matching public key.

## [0.6.0] - 2026-11-21

### Added
- **Admin area.** `/admin` home and `/admin/insights`: KPIs, new trials, requests by endpoint, trial lifecycle, register outcomes, uses per trial, app versions and Windows builds, a product selector and any date range up to 366 days (weekly totals above 120 days). HTTP Basic login with `ADMIN_USER` and `ADMIN_PASSWORD`, 404 when unset, per-IP `TRIAL_ADMIN_LIMITER`. Aggregates only; no scripts; strict CSP. ([#10](https://github.com/technowizsolutionsllp/TWS-Website/pull/10))
- **Request counters** (`lib/trial/metrics.ts`), batched in memory so a flood cannot exhaust D1 writes and a counter failure never fails a request. Approximate by design.
- **Migration `0002_admin_metrics.sql`:** `trials.product`, `metrics_daily`, an index on `trials.created_at`.

## [0.5.2] - 2026-11-21

### Changed
- Minimum docs password length lowered from 16 to 8 characters. The routes still answer 404 below it and stay closed when either secret is missing; the per-IP limiter (20 a minute) is the main guard against guessing. ([#9](https://github.com/technowizsolutionsllp/TWS-Website/pull/9))

## [0.5.1] - 2026-11-21

### Added
- Diagnostics that log which trial and docs secrets are present or missing (names only, never values), once per Worker instance. The runbook now warns that secrets must be type Secret, not a plain Variable, because a deploy removes dashboard-only variables. This came from the docs returning 404 after `DOCS_USER` was added as a Variable. ([#8](https://github.com/technowizsolutionsllp/TWS-Website/pull/8); [#7](https://github.com/technowizsolutionsllp/TWS-Website/pull/7) was closed as a duplicate)

## [0.5.0] - 2026-11-21

### Added
- **PinchPDF free-trial registration service**, protocol v1 rev 3: one trial per computer, with the trial identity, limit and count held on the server. ([#6](https://github.com/technowizsolutionsllp/TWS-Website/pull/6))
  - Endpoints `challenge` (plain JSON proof of work), `register` and `usage` (sealed X25519, HKDF and AES-GCM envelope). Logic in `lib/trial/`.
  - Device matching policy: a stored row blocks a request when at least one signal is usable in both and at least `min(2, usable)` are equal.
  - Contact data encrypted at rest; device signals kept only as keyed hashes.
  - Migration `0001_trials.sql` (`trials`, `trial_audit`).
  - Operator tools: `scripts/trial-admin.mjs` (find, reset-device, adjust-limit, revoke, unrevoke, erase-contact, delete-all, export-contact), key generator, smoke test, shared vectors generator.
  - Swagger UI and OpenAPI spec at `/api/pinchpdf/trial/docs` behind HTTP Basic login (404 until `DOCS_USER` and `DOCS_PASSWORD` are set).
  - Draft versioned trial terms and privacy pages under `/pinchpdf/legal/…` (`reviewed: false`).
  - CI workflow with typecheck, lint, tests, vector check, build and a production dependency audit.
  - Vitest with the Cloudflare plugin (tests run in workerd against a local D1).
- Rate limiters `TRIAL_CHALLENGE_LIMITER`, `TRIAL_REGISTER_LIMITER`, `TRIAL_USAGE_LIMITER`, `TRIAL_USAGE_IP_LIMITER`, `TRIAL_DOCS_LIMITER`.

### Security
- `next` 16.3.6 to 16.4.6 and `react`, `react-dom`, `react-server-dom-webpack` 19.2.6 to 19.2.9, clearing two critical advisories.
- Audit fixes: longer placeholder list, per-IP limiter on `/usage`, only `cf-connecting-ip` trusted, CSP and fallback limiter on the docs, stricter CLI input.

### Known gaps at release
- Placeholder D1 database id (replaced afterwards), unmeasured CPU and write counts on the Free plan, the existing `/privacy` page still said trial counters stay on the device, and ten high advisories remain in dev tooling only.

## [0.4.0] - 2026-11-19

Direct commits, no pull request.

### Added
- **`/get-support` page** with a Resend-backed form: name, email, product, subject, description, screenshots (paste supported) and files, a "Get logs" picker for the exported `<Product>_<date-time>_log.zip`, a honeypot field, and delivery to `CONTACT_TO_EMAIL` plus the company mailbox with Reply-To set to the user. Linked from the More menu, footer and sitemap; the privacy policy mentions the form and attachments.
- `/api/get-support` shares the contact limiter (5 a minute per client), rejects oversized uploads early with 413, and the multipart body limit is raised to 22 MB for attachments up to 20 MB.
- 250 px logo assets, a 1920x1080 banner, a "Fit to frame" icon and regenerated light and dark 500-icon sheets, dev launch configuration.

### Changed
- Card content aligned across product and home pages; About card alignment fixed; legal and support layouts left-aligned.

## [0.3.0] - 2026-10-08

### Security
- `next` 16.2.6 to 16.3.6 (`npm audit --omit=dev` reported 0 vulnerabilities after the upgrade). ([#5](https://github.com/technowizsolutionsllp/TWS-Website/pull/5))
- Baseline security headers: nosniff, referrer policy, frame denial, permissions policy, HSTS.
- `/api/contact`: JSON content type required (415), 16 KB body cap (413), non-object bodies rejected, newlines stripped from the subject, and 5 requests a minute per client (429 with `Retry-After`) using the `CONTACT_RATE_LIMITER` binding with an in-memory fallback.
- `<` escaped in all JSON-LD payloads through a shared helper.

### Changed
- Route renamed `/pdf-compressor` to `/pinchpdf`; the old URLs redirect permanently (308).
- `https://technowizsolutions.com` is the single site URL for metadata, robots, sitemap and structured data.

### Not done at release
- No site-wide Content-Security-Policy (inline JSON-LD and styles need a nonce or hash). The rate-limit namespace id `1001` was a placeholder chosen without a real deploy to test against.

## [0.2.1] - 2026-09-10

### Changed
- Legal pages use a two-column layout with a sticky table of contents that follows scroll position (`LegalToc`), collapsing to a scrollable strip on small screens. Footer logo enlarged; the email address and the location line removed. ([#4](https://github.com/technowizsolutionsllp/TWS-Website/pull/4))

### Fixed
- Footer and legal breakpoint overrides sat before their base rules in the stylesheet, so the tablet and mobile collapse never applied. Base rules moved ahead of the media queries.

## [0.2.0] - 2026-09-09

### Added
- `/terms` and `/privacy` for NoDupe and PinchPDF: licence grant and restrictions, anti-piracy, intellectual property and complaints channel, security and vulnerability disclosure, trial and purchase terms with Lemon Squeezy as merchant of record, worldwide privacy rights (GDPR and UK GDPR, India DPDP with a grievance officer, CCPA and CPRA), export control, mandatory consumer-rights carve-outs. ([#3](https://github.com/technowizsolutionsllp/TWS-Website/pull/3))
- Multi-column site footer on every page and a shared "More" navigation menu (About, Privacy Policy, Terms of Service).

### Fixed
- Dropdown menus stayed open too long and two could be open at once; they now close immediately and a small event bus (`navMenuBus.ts`) lets one menu close the other.

## [0.1.1] - 2026-09-02

Direct commits, no pull request.

### Changed
- Product renamed from "PDF Compressor" to **PinchPDF**.
- Contact email sender configured (`CONTACT_FROM_EMAIL`), Cloudflare account id pinned, Resend failures logged, form environment values trimmed.
- `vinext` upgraded (and `@vitejs/plugin-rsc` to 0.5.34).

### Fixed
- Every in-app navigation threw "ee is not a function" in the production bundle only; fixed by the `vinext` upgrade.
- A successful contact submission crashed in the form because `event.currentTarget` was read after an `await`.
- `nodejs_compat` was declared twice and failed deploys with error 10021; it is declared in exactly one place and `wrangler deploy` no longer rebuilds.

## [0.1.0] - 2026-08-28

### Added
- **Technowiz Solutions marketing site** (home, About, product pages for NoDupe and PinchPDF) and brand package: guidelines, logos, design tokens, a 500-icon system, product app icons and marketing copy briefs, from a prototype of 2026-08-24. ([#1](https://github.com/technowizsolutionsllp/TWS-Website/pull/1), [#2](https://github.com/technowizsolutionsllp/TWS-Website/pull/2))
- **Contact popup and `/api/contact`**, sending through Resend (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`).
- Cloudflare Workers deploy configuration (`wrangler.json`) and a preview deploy script.

## Interface versions

These change independently of the site version. Change one of them and say so in the entry above.

| Interface | Current | Where it is defined | Notes |
|---|---|---|---|
| Trial protocol | v1 (rev 5) | `PROTOCOL_VERSION` in `lib/trial/config.ts`; vectors `test/trial-protocol-vectors.json` and `test/nodupe-trial-protocol-vectors.json` (`revision: 5`) | The app embeds the server public key per `kid` |
| Telemetry protocol | v1 (`proto: 1`) | `lib/telemetry/handler.ts`; vectors `test/telemetry-protocol-vectors.json` | Same sealed envelope; Ed25519 signed events |
| Insights JSON API | v1 | `/api/pinchpdf/insights/v1/` | Read-only, admin login |
| Database schema | migration 0003 | `migrations/` | Applied by hand with `wrangler d1 migrations apply` |
| Trial terms and privacy notices | 2026-11-28 for both products (draft), always the latest at the stable address | `TRIAL_TERMS_VERSION`, `TRIAL_PRIVACY_VERSION`, `NODUPE_TRIAL_TERMS_VERSION`, `NODUPE_TRIAL_PRIVACY_VERSION` in `wrangler.json`; text in `app/{pinchpdf,nodupe}/legal/versions.ts` | `reviewed: false`. The key is the effective date recorded as consent evidence; superseded text is not kept on the site |
| Placeholder list (signals) | 1 | `lib/trial/signals.ts` | Also in the vectors |
| Update check | v1 | `/api/<product>/updates/v1/check`; release signature format `pinchpdf-release-v1` in `lib/updates/releases.ts`; vectors `test/release-vectors.json` | Plain GET. The app verifies the SHA-256, the Ed25519 signature and the Windows code signature |

[Unreleased]: https://github.com/technowizsolutionsllp/TWS-Website/compare/ddbd4cb...telemetry-insights
