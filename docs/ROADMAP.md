# GraphVault Roadmap - road to a finished, best-in-class product

> Living document. The agent company updates this after every slice: tick boxes,
> add lessons, re-order by impact. The goal is a **local-first, no-lock-in,
> secure, fast, beautiful** notes app that beats Obsidian / Notepad / CherryTree.

## North star

- **Local-first & private**: works 100% offline, no account required, no telemetry.
- **No lock-in**: plain Markdown on disk; export/import anywhere, anytime.
- **A graph you can think in**: not decoration - a real tool for navigating ideas.
- **Secure & fast**: untrusted input is validated; encryption available; UI stays smooth.

## Status legend

✅ done · 🟡 in progress · ⬜ planned

---

## Competitive edge (market-driven priorities)

Derived from a market + UX review against Obsidian, Notion, Logseq, Roam, and
Anytype. GraphVault is the only tool that is simultaneously open-source,
local-first / zero-telemetry, multi-storage, privacy-first AI, and one codebase
across web + mobile + desktop. The loop prioritizes the bets below in order:

1. **One-click native installers, hosted** - end users download a Windows
   `.exe` / macOS `.dmg` / Linux `.AppImage` from `/download`. Pipeline is built
   **and now verified working** (Milestone 16 - a real local Linux build
   produced valid `.deb`/`.rpm` packages after fixing four previously-hidden
   bugs); it lights up for hosted downloads the moment the owner enables
   GitHub Actions, or can be built locally today (see the README's "Get the
   app" section: `pnpm --filter @graphvault/desktop build`).
2. **Connect to everything (privacy-graded)** - web-clip via the server proxy is
   done; next is live email (IMAP / Gmail / Outlook OAuth, creds server-side).
3. **Cloud drives** - Google Drive + OneDrive (OAuth app-folder, tokens
   server-side) so a vault of `.md` lives anywhere the user already keeps files.
4. **Effortless capture & navigation** - keep sharpening the `+` / quick-capture,
   command palette, and graph so it beats Obsidian on "usable for thinking".
5. **Trust signals** - keep zero-telemetry, encryption, and the security posture
   visible and audited every maintenance sweep.

---

## v0 foundation (shipped)

- ✅ Monorepo, shared wire types, sync protocol draft
- ✅ Sync server (auth + health), security hardening (rate limit, headers, at-rest enc)
- ✅ Web shell: vault editor, markdown render, backlinks, search
- ✅ Graph engine (parse, link/tag index, local/global queries) + Graph UI v1
- ✅ End-to-end sync (scan/diff/pull/push/reconcile + conflict copies)
- ✅ Docker packaging + docs
- ✅ Static export → deployable to any static host (Vercel)

## Milestone 11 - Portability & "your data, any storage" 🟡

- ✅ Export vault as Markdown `.zip` (lossless) and JSON backup
- ✅ Import from `.zip` / `.json` / `.md`, collision-safe (never overwrites)
- ✅ Hardened import (zip-slip / size / count guards) + tests
- ✅ Pluggable storage backend seam: `StorageAdapter` + localStorage + File System Access disk adapter
- ✅ Settings UI to pick storage location (folder on disk) with copy-verify-switch migration
- ✅ Drag-and-drop import + "export to a folder" (File System Access)

> Decision: **open-core** - auditable client + engine, optional paid hosted sync.

## Milestone 12 - Workspace, panes & window controls ✅

- ✅ Resizable panes with drag dividers (sidebar ↔ editor ↔ details)
- ✅ Collapse / expand / maximize-restore controls per pane; layout persisted
- ✅ Editor tabs: open/close/reorder, dirty indicator, "+"; split view (editor+preview / two notes)
- ✅ Per-tab autosave that flushes before switch/close/unmount (no lost edits)
- ✅ Focus mode - distraction-free editing (hide rail/sidebar/details, center
  editor; `Cmd/Ctrl+Shift+F` + Esc + palette; persisted, non-destructive)
- ⬜ Pop-out windows (nice-to-have)

## Milestone 13 - Command palette & power editing ✅

- ✅ Command palette (Cmd/Ctrl+K): quick-open, create note, navigate, toggle preview
- ✅ `[[` wikilink autocomplete and `#` tag autocomplete in the editor
- ✅ Interactive preview: wikilinks navigate, inline `#tags` are clickable filters
- ✅ Collapsible icon-rail shell, tag cloud + tag-filtered note list

## Milestone 14 - Spectacular graph ✅

- ✅ Color by node type (note / attachment / unresolved) + accurate legend
- ✅ Hover glow + neighbor highlight, dim the rest; smooth settled physics
- ✅ Click → select; double-click → open note (`/vault?note=`)
- ✅ Live force controls (link distance, repel, gravity, label threshold)
- ✅ Zoom-to-fit / reset; degree-scaled nodes; reduced-motion aware

## Milestone 15 - Security, encryption & speed 🟡

- ✅ E2E vault encryption library: PBKDF2(310k)+AES-256-GCM, tamper-rejecting, versioned (`lib/crypto`)
- ✅ Security review of render/XSS + import paths (passed)
- ✅ Encryption wired into Settings: `EncryptedVaultStore` decorator + passphrase gate + safe enable/disable
- ✅ Strict CSP (`<meta>` + `vercel.json` headers) + X-Content-Type-Options / Referrer-Policy / X-Frame-Options / Permissions-Policy
- ✅ Performance: virtualized note list + debounced search
- ✅ Automatic backups / version history (IndexedDB, non-destructive restore) - data-loss safety net
- ✅ VPS deployment hardening: production-config safety preflight (fail-fast on
  insecure prod), graceful shutdown, connection/timeout limits, split JSON vs
  blob body caps, hardened Dockerfile/compose (non-root, cap_drop, read-only +
  tmpfs, healthcheck), `docs/hardening.md` (nginx TLS, UFW, fail2ban, systemd)
- ✅ Lazy-load graph (force-graph lib code-split via `next/dynamic` + accessible
  loading skeleton; kept out of First Load JS)
- ⬜ CSP Trusted Types - **investigated, blocked, not shipped.** Built and
  tested the policy/wrapper infra (`apps/web/lib/security/trustedTypes.ts`,
  `toTrustedHTML()` wired into all 3 `dangerouslySetInnerHTML` sites), but did
  **not** add `require-trusted-types-for` / `trusted-types` to the CSP: a real
  headless-Chromium run with the CSP actually enforced (not just a green
  `pnpm build`) found that the third-party `force-graph` library (graph view)
  assigns a bare string to `.innerHTML` in its own `init()` - outside our code,
  and un-interceptable in time from a React parent (child layout effects run
  before a parent's) - which throws and breaks the graph view on every
  Chromium user. The only fixes are a blanket `'default'` Trusted Types policy
  (rejected - defeats the purpose) or patching the dependency (fragile, out of
  scope). Full writeup + exact repro in `apps/web/lib/security/csp.ts` and
  `docs/agent-company/lessons.md`. Re-attempt once `force-graph` is
  Trusted-Types-aware upstream or is swapped out, re-verifying the same way.

## Milestone 14b - Graph v2 extras ✅

- ✅ In-graph search (`/`, highlight/zoom to matches), drag-to-pin nodes, zoom buttons, 200+ label cap perf

## Milestone 16 - Desktop app 🟡

- ✅ **Installable PWA** - manifest + offline service worker + icons + Install button;
  runs as a standalone desktop app from any modern browser, auto-updating (the
  "run it right now, any OS" path)
- ✅ **Native desktop build fixed and verified end-to-end** (previously silently
  broken since the scaffold was first written - never once compiled, in any
  environment, until this fix). Four real, concrete bugs found and fixed:
  1. `Cargo.toml` declared a `"dialog"` feature on the `tauri` crate itself -
     not a valid feature on any 2.x release - which failed dependency
     resolution before compilation could even start, everywhere.
  2. `main.rs` called `.pick_folder().await` on a callback-based (not
     `Future`-returning) API - switched to the crate's own documented
     `blocking_pick_folder()` for use inside an async command.
  3. The result is a `FilePath` enum (path or `file://`/`content://` URL), not
     a `PathBuf` - switched to `.into_path()`, which correctly normalizes a URL
     variant to a real OS path (a bare `Display`/`to_string()` would not).
  4. **`tauri.conf.json`'s `frontendDist` was `"../../apps/web/out"`** -
     resolved (relative to the config file's own directory) to
     `apps/apps/web/out`, which never exists - one `../` short of the repo
     root. This is _why_ every previous "missing web assets" build failure
     looked identical to the separate missing-system-library problem; fixing
     the libraries alone was never going to be enough.
     Verified for real: installed the Linux build toolchain
     (libwebkit2gtk-4.1-dev et al.), ran a full `cargo build --release` (clean,
     zero warnings) and `tauri build`, and got genuine, valid installer packages
  - `GraphVault_0.1.0_amd64.deb` and `GraphVault-0.1.0-1.x86_64.rpm` - out the
    other end. (The `.AppImage` bundling step failed only on a sandboxed-network
    403 fetching a third-party `AppRun` binary from GitHub - not a code issue;
    unaffected on a normal internet connection or GitHub's own CI runners.) This
    also means the CI-based `desktop-release.yml` workflow was never actually
    going to succeed either, independent of the GitHub Actions billing block -
    it hit the identical bug. Both paths are real now.
- ✅ Tauri 2 shell (`apps/desktop`) wraps the web export and builds real
  installers (above). **Native on-disk vault storage is now wired
  end-to-end**: `TauriStorageAdapter`
  (`apps/web/lib/vault/storage/tauriAdapter.ts` - moved there from
  `apps/desktop` so it bundles/code-splits exactly like every other storage
  adapter) is registered in the adapter registry and reachable from Settings
  → Storage location → "Open a vault folder (native)", using the same
  copy-verify-activate `migrateAdapter()` path as WebDAV/S3/File System
  Access. The `fs` plugin's static scope stays permanently empty (least
  privilege); `pick_vault_folder` (`src-tauri/src/main.rs`) is the only place
  a path is ever granted, via `app.fs_scope().allow_directory(path, true)`,
  and only for the single folder the user just picked - added a
  `capabilities/default.json` (`fs:read-all` / `fs:write-all` command
  permissions, no pre-configured path) since the app previously had _zero_
  capabilities and every fs-plugin call would have been denied at runtime.
  **Known gap, documented not fabricated**: the scope grant lives in the
  running process's memory only, so the folder isn't remembered across app
  restarts yet. The standard fix (`tauri-plugin-persisted-scope`) was
  evaluated and rejected - the only version compatible with this project's
  `rust-version = "1.77"` pulls in a `tauri "^2.0.0"` / `wry "^0.44.0"` chain
  that conflicts with the already-resolved `kuchikiki` crate and breaks
  `cargo check` outright. Re-attempt once the `rust-version` floor is raised
  or a compatible release ships.
- ✅ **Native file watching.** `TauriStorageAdapter.watch()` uses the fs
  plugin's own debounced `watch` (800ms) on the vault root, recursive - an
  external editor / `git pull` / sync client changing files on disk now
  refreshes the open vault without a manual reload. No Rust/capability
  changes needed: `watch`/`unwatch` were already covered by the
  `fs:read-all` grant from the earlier native-storage PR. Wired into
  `useVault.ts` by piggybacking on the existing `reload()` call (which
  already runs after every storage-adapter switch and on initial mount) to
  decide whether to (re)watch, rather than adding a new call site; a
  `useRef` indirection breaks the circular dependency between `reload`
  needing to trigger a watcher sync and the sync needing to call `reload`
  when a change fires. Debounced so the app's own `save()` writes to the
  same directory don't cause a reload storm. Verified with unit tests
  (registration args, change callback, unwatch, no-path error) - **the
  actual native runtime behavior (a real external file edit triggering a
  real reload in a running desktop app) was not verified in this sandboxed
  session**: attempted to launch the compiled binary under Xvfb to test
  this end-to-end, but background-process handling in this Bash
  environment made that unreliable, and no X11 screenshot tool was
  available in time to confirm a render either way. Documented honestly
  rather than claimed as fully verified - re-check on a real desktop build.
- ⬜ **Native mobile (Android + iOS)** - investigated, environment-blocked in
  this sandboxed session, not built. Tauri 2 supports both as additional
  build targets for this SAME project (same Rust core, same
  `apps/web/out` frontend - not a separate codebase), but even scaffolding
  (`tauri android init` / `tauri ios init`) requires platform tooling this
  Linux sandbox cannot obtain: Android needs the official SDK from
  `dl.google.com`, which this session's egress policy denies outright
  (confirmed via a direct proxy-level `403`, not assumed); iOS needs Xcode,
  which only runs on macOS - the installed Tauri CLI doesn't even expose an
  `ios` subcommand on Linux. Exact setup steps for the owner (on a machine
  with the real tooling) are in `docs/mobile-setup.md`, including a
  worthwhile pre-decision: `tauri.conf.json`'s `identifier` becomes the
  Android/iOS package name verbatim, and renaming it now (before any store
  listing exists) is free but gets disruptive later - not changed in this
  pass since neither platform could be rebuilt here to confirm the rename
  is safe.

## Milestone 17 - Polish, onboarding & launch 🟡

- ✅ Stunning landing page + dismissible first-run onboarding hints (Cmd-K / `[[` / `#`)
- ✅ Global UX polish (focus rings, transitions, empty-state utilities, motion-safe animations)
- ✅ Fully responsive/mobile: single-pane mobile workspace (Notes/Editor/Details bottom bar), drawers, safe-area insets, `100dvh`
- ✅ Docs: quickstart, self-hosting, security model, data portability; public-launch README (scrubbed); one-command install table
- ✅ Accessibility pass: focus traps + restoration, skip-link, ARIA + live regions, WCAG AA
- ✅ QA gauntlet + review (data-loss / privacy / security CLEAR; 2 fixes applied)
- ✅ Light/dark theming via design tokens (system preference + persisted override) - "Prism2": CSS-variable neutral ramp, no-flash boot, segmented Light/Dark/System toggle
- ✅ "+ to add files" primary action: `AddButton` renders a bottom-thumb FAB in
  the mobile safe-area (mounted in `AppFrame.tsx`) and an inline "+" in the
  file-tree header above `NoteTree` on desktop (`vault/page.tsx`); one tap/click
  opens New note / Import… / New folder
- 🟡 v0.1.0 release **prepped**: all workspace versions bumped to 0.1.0, CHANGELOG
  written, CI green. Final step (owner): `git tag v0.1.0 && git push origin v0.1.0`
  to trigger `desktop-release.yml` (native installers). See `docs/releasing.md`.
- ✅ **Fixed a real, reproducible hydration crash on `/vault`** (React error
  #418) - present since `AddButton`'s mobile FAB was added, and invisible to
  every prior check (`pnpm build`, unit tests, even `smoke:web`) because the
  smoke test reused one browser context across all 9 routes, and visiting any
  OTHER route before `/vault` happened to avoid the mismatch. A genuinely
  fresh visitor landing on `/vault` directly - a bookmark, a deep link, the
  first page of a new session - hit it on every single load: React discarded
  the server HTML and re-rendered from scratch, which is exactly the kind of
  visible content flash a user would describe as "bad flashes/flicker".
  Root cause: `AppFrame.tsx` mounted the FAB behind `pathname === '/vault'`
  with no SSR/first-hydration guard, and `usePathname()` did not agree
  between the statically exported HTML and the client's first render on that
  route. Fixed by gating it on the same post-mount `hydrated` flag already
  used two lines above it for the sidebar's collapsed state - same pattern,
  now applied consistently. **`scripts/smoke-web.mjs` now opens a fresh
  browser context per route** instead of one shared context for all of them,
  specifically so this class of "only wrong on a true first load" bug can
  never hide behind route ordering again.
- ✅ Console-clean pass: added a real `<link rel="icon">` (was a silent
  `/favicon.ico` 404 on every load) and split the CSP into `CSP` (full, for
  the `vercel.json` response header where `frame-ancestors` is actually
  enforced) vs `CSP_META` (`app/layout.tsx`'s `<meta>` tag, `frame-ancestors`
  removed - browsers ignore it there and logged a console error for it on
  every page, every route, for no security benefit).
- ✅ `NoteTree`'s scroll handler now coalesces to one `requestAnimationFrame`
  per frame instead of one React state update (and virtualization recompute)
  per native `scroll` event, which can fire faster than the display refreshes
  during a fast fling.

## Milestone 18 - Universal storage providers (your data, literally anywhere) 🟡

Extend the `StorageAdapter` seam so a vault of plain `.md` files can live on any
backend the user chooses. Client-side where possible; credential-bearing
providers go through the self-hosted server (keys never touch the browser).

- ✅ Seam + localStorage + File System Access (disk) + Tauri (native disk)
- ✅ WebDAV adapter (Nextcloud / any) via self-hosted server proxy - creds never in browser
- ✅ S3-compatible adapter (AWS S3 / MinIO / Backblaze / R2) via server proxy (from-scratch SigV4)
- ✅ Azure Blob + Google Cloud Storage adapters (server-proxied) - Azure Shared
  Key (HMAC) + GCS XML API via AWS SigV4 interop; creds AES-GCM at rest, never in
  browser; single-object (`graphvault-vault.json`) proxy like S3
- ⬜ Google Drive + OneDrive (OAuth, app-folder scope; tokens server-side)
- ✅ Settings provider picker with safe copy-verify-switch migration - all
  server-proxied providers (WebDAV, S3, Azure Blob, GCS) selectable from Settings;
  web `StorageAdapter`s talk only to the self-hosted proxy (creds never in browser)

## Milestone 19 - Browser extension (web-clipper → note) ✅

- ✅ MV3 extension: clip → Markdown → save; cross-browser PNG icons + Firefox id; store-packaging zip
- ✅ Store packaging zip (Chrome / Edge / Firefox) - publishing is a manual upload
- ✅ Post clips directly to the self-hosted server inbox - a "Send to server
  inbox" action posts to the already-shipped `POST /v1/inbox/:token` (token
  minted once from Settings → Advanced → Connectors on the web app); least-
  privilege `optional_host_permissions` requested only when first used; the
  bearer token lives in `chrome.storage.local` (not `.sync`, unlike the local-
  vault URL preference) so it never silently roams the browser account; honest
  per-status error messages (404/413/429/network), never a generic failure

## Milestone 20 - Embed everywhere / integrations ✅

Make GraphVault the most _usable_ knowledge tool - it goes where you are.

- ✅ One-click importers: Obsidian / Notion / Roam / Logseq / plain folders
- ✅ Embeddable read-only graph (`/embed?s=…`, privacy-safe snapshot) + Share button
- ✅ Public shareable graph snapshots (opt-in, no account) - server snapshot store
  (off by default; size/count caps, TTL sweep, hashed delete-token, stricter rate
  limit) + web "short link" (`/embed?id=&srv=`) with the self-contained `s=` link
  kept as fallback
- ✅ CLI (`@graphvault/cli`: list / search / stats / graph) + local HTTP API
  (`graphvault serve`: read-only JSON over `node:http`, localhost-default, zero-dep)
- ✅ URL scheme (`web+graphvault:`) + PWA share_target (`/share`) - clip from any app
- ✅ `graphvault codegraph` - a general-purpose source-code import-graph
  scanner (file → file via static `import`/`require` analysis), not
  Markdown-specific. New pure engine module (`@graphvault/engine`'s
  `buildCodeGraph`/`parseImports`/`findDependencies`/`findDependents`) plus a
  CLI fs-walker (`walkSourceFiles`) and `--json` / `--dependencies <path>` /
  `--dependents <path>` output. Dogfooded against this repo's own packages
  before shipping, which caught a real bug: the first resolver version never
  matched this repo's own `from './foo.js'` → `foo.ts` (standard
  TypeScript-ESM) imports, so it resolved 0% of intra-repo edges on a
  TypeScript-only codebase - fixed and covered by a regression test.

## Milestone 21 - AI assistant (privacy-first, opt-in) 🟡

Off by default. A privacy dial the user controls; note content never leaves the
device unless the user enables a provider.

- ✅ Provider abstraction with a **privacy spectrum**: local (Ollama / OpenAI-
  compatible localhost) → bring-your-own-key (Anthropic / OpenAI) → off (default,
  no network)
- ✅ Assistant panel: summarize / outline / find connections / suggest links &
  tags / "organize this" - confirm-before-send, output sanitised via DOMPurify
- ✅ Clear in-UI privacy notice + per-action consent; no telemetry; keys in
  sessionStorage, redacted from errors, never logged; button hidden when off
- ✅ Graph intelligence: AI-named clusters, related-notes, gap-finding overlays
  (titles + topology only; off by default; confirm-before-send)
- ✅ **Server-side AI proxy (BFF)** - keys live on the user's self-hosted server,
  AES-256-GCM + HKDF encrypted at rest, never the browser; **OpenRouter** as the
  default gateway (`custom` gateway supports any OpenAI-compatible endpoint,
  e.g. Anthropic/OpenAI directly); per-user monetary (`spendCapUsd`) and daily
  request (`dailyRequestCap`) caps enforced server-side, with `spendCapState`
  surfaced to the client so the UI can show remaining budget. SSE streaming
  supported. (Research-backed: client-stored secrets are extractable.)
- ✅ MCP server - expose the vault to external agents (Claude) for interoperability
  (`@graphvault/mcp`: stdio server over the self-hosted HTTP API; read tools -
  list/read/search notes, backlinks, local graph, vault stats; reuses the engine.
  Conflict-safe **write** tools - create/update/append/delete - opt-in via
  `GRAPHVAULT_DEVICE_ID`; never clobbers (server returns conflicts, no blind retry).
  **Resources** - notes as attachable `graphvault://note/<path>` resources (list +
  read, text/markdown). **Prompts** - `summarize_note`, `find_connections`,
  `search_and_synthesize` templates that embed real vault context)
- ✅ Remote MCP connector — use a self-hosted vault as a Claude.ai "custom
  connector" (`GRAPHVAULT_MCP_REMOTE_ENABLED`, off by default): a self-hosted
  OAuth 2.1 authorization server (`/oauth/*`, dynamic client registration,
  PKCE-mandatory, own login+consent page, short-lived rotating tokens — no
  external identity provider) plus MCP-over-HTTP (`/mcp`, Streamable HTTP),
  reusing every `@graphvault/mcp` tool/resource/prompt unmodified. See
  `docs/deployment.md`.
- ✅ **AI proxy response cache** - the buffered `POST /v1/ai/chat` path (used by
  the batch analysis features: related notes, gap finding, cluster naming) now
  short-circuits an identical repeat request (same user, resolved model, and
  message list) from a small in-process, 5-minute-TTL, 500-entry-bounded cache
  instead of calling the upstream provider again - e.g. re-clicking "Suggest
  related notes" on the same unchanged note. A cache hit bypasses the daily
  request/spend cap check entirely, since it never touches the provider and
  costs nothing. Streaming chat is deliberately NOT cached - it exists for the
  live "watch it type" assistant panel UX, where instantly replaying a cached
  response would just read as a glitch. First concrete application of the new
  standing **Backend DNA** policy (see `CLAUDE.md`): rate limiting, caching,
  and fault tolerance are now a silent checklist applied to every backend
  change going forward, not a one-time pass - propagated into the
  `gv-server-engineer`, `gv-security-engineer`, and `gv-qa-reviewer` agent
  definitions so it survives across sessions and different agents picking up
  backend work. Verified with both a pure unit-test suite for the cache
  module (determinism, cross-user/cross-model isolation, TTL expiry, bounded
  FIFO eviction) and a real end-to-end integration test counting actual
  upstream-transport invocations through the live route (proves the wiring,
  not just the cache class, works: identical repeat call → 1 upstream call
  total; a genuinely different prompt from the same user → 2).

## Milestone 22 - Connectors (email & everything, privacy-graded) 🟡

Opt-in, credential-bearing flows go through the self-hosted server; each
connector shows its privacy posture.

- ✅ Connector framework + privacy posture (`local` / `server` / `byo`) + Settings panel
- ✅ RSS / Atom / OPML import (phase 1, `local` - paste/upload, parsed on-device)
- ✅ Email import (`.eml` / `.mbox`, client-side, phase 1)
- ⬜ Live email (IMAP / Gmail / Outlook OAuth) → server-side creds, phase 2
- ✅ URL-fetch / web-clip via server proxy (avoids CORS, keeps creds off the
  browser) - `POST /v1/clip` (SSRF-guarded server fetch + HTML→Markdown), shared
  zod contract, API client `clipUrl`, and a Settings WebClipPanel that lands the
  page as a collision-safe `connectors/webclip/…` note with frontmatter
- ✅ Generic webhook / "connect anything" + per-connector audit log - per-user
  inbox tokens (hashed, vault-scoped, owner-minted) → `POST /v1/inbox/:token`
  lands content as a non-clobbering `Inbox/…` note via the tested blob/sync path;
  size-capped, rate-limited; authenticated audit log of every inbound event

---

## Monetization ✅ decided (open-core), 🟡 Cloud tier not built

Owner decided: **open-core**, MIT, matching Obsidian's proven model for this
category. The app, self-hosting, and every storage backend stay free forever.

- ✅ Plan/tier data model (`packages/shared/src/billing.ts`) - `free` / `cloud`,
  reuses the existing AI spend-cap metering rather than a parallel system.
- ✅ [`docs/PRICING.md`](PRICING.md) - the public pricing page content.
- ⬜ **GraphVault Cloud** (paid, optional): managed sync relay, pooled AI
  credits, managed backups, priority support. Requires a real payment
  processor integration and a business entity - not started; needs an owner
  decision on provider (e.g. Stripe) before implementation.

## Milestone 23 - Obsidian-class UI polish ✅

Direct response to user feedback that the product felt generic.

- ✅ Spectacular, intuitive graph: on-brand lit-sphere nodes with degree-scaled
  glow, curved directional edges, hover-highlighted focus subgraph
- ✅ Self-hosted premium typography (Geist/Inter/JetBrains Mono via
  `next/font/local`, zero external font requests)
- ✅ Animated, dependency-free landing hero (CSS/SVG, motion-safe)
- ✅ Clear public-landing vs private-vault separation (lock cue, one-time
  welcome, "Private vault" sidebar identity)
- ✅ Headless-browser smoke test (`pnpm run smoke:web`) wired into the
  gauntlet - loads every route in real Chromium, catches the class of bug
  (hydration mismatches, stale-SW chunks) that unit tests and `build:web`
  both missed and that once caused a production white-screen
- ✅ README rewritten: concise, accurate, no internal/agent-company exposure
- ✅ De-genericized two of the landing page's most template-feeling sections
  (direct response to feedback that they read as "generic SaaS," identical to
  any other Tailwind template): the 4-card "Core promises" grid now has a
  distinct constellation (node + edge) corner motif per card, matching accent
  color, reusing the exact visual language as the hero and the graph section
  instead of a 5th generic icon-in-a-chip set; the GitHub-star CTA's literal
  "5 filled stars" row (misleading - GraphVault has no review score to show,
  and is the single most reused "app store" cliche in dev-tool marketing) is
  replaced with 5 small nodes joining into a network. Verified in both themes
  with real screenshots, not just described.
- ✅ **Fixed the landing page's sticky nav header - it never actually stuck.**
  User feedback: scrolling the home page feels bad. Investigated with a real
  headless-Chromium check (not assumption): `<header className="sticky
top-0 ...">` reported `y: -2000` after scrolling 2000px - it was scrolling
  away with the page like a normal element, not staying pinned. Root cause:
  the page's `<main>` had `overflow-x-hidden` (added to clip the oversized
  decorative aurora blobs) - per the CSS Overflow spec, setting `overflow-x`
  to anything non-`visible` forces the _computed_ `overflow-y` to `auto` if
  not otherwise specified, which turns `<main>` into its own scroll-context
  ancestor and silently breaks `position: sticky` for every sticky element
  inside it. Fixed by moving the horizontal-overflow guard to `body` in
  `globals.css` instead - `overflow-x` on `body` specifically is a documented
  browser special case that controls the _viewport's_ scroll behavior rather
  than creating a new scrolling container, so it doesn't have the same
  sticky-breaking side effect. Verified: header now stays at `y: 0` at any
  scroll depth, and a real wheel-gesture scroll (not just a suggestible
  `scrollTo()` call) confirmed no horizontal drift on any route.
- ✅ Page-title typography consistency: `Settings` and `Sync status` now use
  `font-display` (Geist), matching the landing page's premium headings -
  previously only the marketing page carried the brand's display typeface,
  so the actual app felt visually disconnected from its own front door the
  moment you opened Settings. Audited every app-internal `<h1>` first
  (Graph's top-bar label and the vault tab title are compact "text-sm"
  micro-labels, not page titles - correctly left as plain `font-sans`
  rather than over-applying a display face to UI chrome that small).
  Broader Settings-page visual polish (the section cards are plain and
  uncolored) was surveyed but not changed - it's an intentional, already-
  internally-consistent restrained design (matches the sidebar's own
  neutral-active-state convention), not a bug, and a fuller redesign there
  needs more specific direction before reworking it.
- ✅ **Fixed: the mobile "+" FAB overlapped the bottom nav bar's "Details"
  tab.** Found via a real mobile-viewport (390×844) screenshot audit - the
  first mobile check this whole session, everything prior was 1440px
  desktop. Measured the actual boxes in headless Chromium: the FAB (`fixed
bottom-0`, viewport-relative) and the mobile pane-switcher nav bar
  (in-document-flow, 54px tall) overlapped by ~38px vertically, with the
  FAB sitting entirely within the "Details" tab's horizontal range -
  silently eating part of its tap target. Fixed by clearing the nav bar's
  height in the FAB's bottom padding (measured, not guessed) and, since
  focus mode already hides that same nav bar (distraction-free editing),
  also hiding the FAB in focus mode - consistent with focus mode already
  hiding every other piece of workspace chrome, and avoiding a new
  "FAB floating with nothing to clear" gap in that mode. Verified with a
  bounding-box measurement before (real overlap) and after (clean 16px
  gap), not just a screenshot glance.
- ✅ **Fixed: a brand-new user's very first screen showed two onboarding
  overlays stacked on top of each other, teaching the same three things
  twice.** Direct response to feedback that the app "feels confusing and
  cluttered" - a fresh-eyes screenshot of the actual first-run flow (not the
  demo-seeded vault used for feature checks) confirmed it: after the
  one-time "This space is yours alone" welcome modal, the 6-step guided
  `Tour` opens - but the lightweight `OnboardingHint` "Quick start" card was
  ALSO mounted and visible underneath it at the same time, both showing the
  identical Cmd-K / `[[` / `#` tips simultaneously (the code even had a
  comment claiming a z-index difference was enough to keep them from
  "competing visually" - it wasn't; they were both plainly visible in the
  same screenshot, one card overlapping the other). Fixed by having the two
  coordinate through a small shared `components/onboarding/keys.ts`: the
  hint now refuses to show until the tour has been dismissed, and the
  tour's `dismiss()` marks the hint dismissed too (whether the user
  finishes all 6 steps or closes it early) - since the tour's first three
  steps already fully cover the hint's three tips, showing the hint
  afterward would just repeat what the user was shown moments earlier. A
  first-time user now sees exactly one onboarding surface, not two.
  Verified with a real click-through of the entire flow in headless
  Chromium (welcome modal → tour, all 6 steps → back to a clean vault) plus
  a `.isVisible()` assertion at every step confirming the hint never
  renders while the tour is open or immediately after - not just a static
  screenshot.
- ✅ **Fixed: the landing page's sticky nav header let scrolled section text
  faintly bleed through it.** Same fresh-eyes audit, next screenshot down
  the page: at a real mouse-wheel-scrolled position, section headings and a
  table divider from the content underneath were legible - faintly - right
  through the header. Root cause: the header is intentionally translucent
  (`bg-neutral-950/95`, a documented perf tradeoff to avoid
  `backdrop-filter: blur()` scroll-jank on an element that's pinned for a
  whole 4+ screen scroll - see the comment in `app/page.tsx`) but has no
  blur to obscure what's behind it, unlike every other translucent
  sticky/fixed surface in the app (which all already pair translucency with
  `backdrop-blur-*`). Fixed by making the header fully opaque
  (`bg-neutral-950`, no alpha) instead of adding blur - eliminates the
  ghosting completely, is strictly _cheaper_ to composite than the alpha
  blend it replaces, and doesn't touch the correct "no blur on this one"
  performance decision at all. Verified with a real mouse-wheel scroll (not
  `scrollTo()`) and a pixel-level crop of just the header region, before
  (legible ghost text) and after (solid).
- ✅ **Graph node panel: inline note preview - read without leaving the
  graph.** Direct response to a competitor demo (an open-source codebase
  graph tool) whose standout idea was: click a node, see the actual content
  right next to the graph, no navigation away. GraphVault's own `NodePanel`
  had exactly this gap - it showed title/tags/backlinks but the only way to
  read a note's actual content was "Open note", which fully left `/graph`
  for `/vault`. Added a **Preview** section (desktop side panel + mobile
  bottom drawer) that renders the selected note's real content inline via
  the same `MarkdownPreview` the vault editor uses - frontmatter stripped,
  wikilinks clickable. Clicking a wikilink inside the preview stays
  in-graph when the target is part of the current view (re-selects that
  node, so you can hop root -> child -> grandchild reading as you go,
  matching the reference demo's "no navigation" feel) or falls back to
  opening it in the vault editor when it's filtered out of the current
  graph. Zero privacy impact - purely a client-side render of content
  already in the browser, unrelated to (and visually separated from) the
  AI sections below it, which keep their existing "titles and topology
  only, confirm-before-send" contract untouched.
  **Perf-budgeted**: the markdown renderer (DOMPurify + parser) added ~23kB
  to the graph route's First Load JS as a plain import, even though
  `NodePanel` never mounts until a node is selected - dynamically imported
  it (`next/dynamic`, `ssr:false`, matching `ForceGraphCanvas`'s existing
  lazy boundary) with a one-line "Loading preview..." fallback, bringing
  the route back to +1kB over its pre-change baseline (174kB -> 175kB).
  Verified end-to-end in real headless Chromium: selecting a node shows
  real rendered content, clicking an in-preview wikilink re-selects the
  target node without changing the URL, and the lazy-loaded preview still
  renders correctly on both desktop and the mobile drawer.
- ✅ **Graph: "Folder" colour-by mode - a direct visual map of the vault's
  folder structure.** Direct response to a reference image of an AI
  "memory" system organised as a branching folder tree, with the ask to
  add "folder mapping" to GraphVault. A literal alternate tree-layout
  rendering mode was considered and explicitly scoped down: it would mean
  overriding the force simulation's `fx`/`fy` for every node via a new
  layout algorithm, touching the already-tuned, stability-sensitive canvas
  renderer for a payoff that colour-based clustering already delivers with
  a fraction of the risk. Added `'folder'` as a fourth `ColorMode`
  (alongside the existing Type / Tag / Cluster) - notes are coloured by
  `GraphNode.folder` using the same deterministic `colorForKey` hash tag
  mode already uses, so folders instantly read as distinct visual clusters
  without moving a single node. Root-level notes (`folder === ''`) get the
  neutral swatch, mirroring how untagged notes are already handled in tag
  mode. The legend gained a matching `legendForFolders` (same 8-item cap
  and pattern as the tag legend), and reused the `facets.folders` list the
  filter panel's existing "Folders" section already computed - zero new
  data derivation needed. **Perf-budgeted**: +1kB on the graph route
  (174kB → 175kB, no new dependency, just a few new branches in
  already-shipped code). Verified with a real seeded 3-folder vault in
  headless Chromium: switching to Folder mode instantly recolours the
  canvas into three visually distinct clusters plus a neutral root node,
  with a legend that matches exactly.
- ✅ **"Liquid Glass" surface treatment + shared icon-button/empty-state
  primitives** - direct response to user feedback that the UI felt
  cluttered, inconsistent, and "not Liquid Glass". New
  `apps/web/components/ui/` (`IconButton`/`XIcon`, `Empty`) consolidates 7
  hand-duplicated close-button implementations (several as small as 16-20px
  tap targets) and 2 duplicated one-line empty-state components into shared,
  consistently-sized primitives (28/32/36px tap targets - never smaller).
  New `.glass`/`.glass-strong` CSS utilities (translucent `neutral-900` +
  `backdrop-blur` + a saturation boost, reusing the existing theme-aware
  `--ring-edge`/elevation tokens) codify the glass look that already existed
  ad hoc on ~13 overlay surfaces (command palette, assistant panel) into a
  reusable system, now also applied to the graph view's floating mobile node
  drawer and the share/embed popover (both genuinely float over the canvas,
  unlike flush-docked chrome like the tab bar, which stays opaque on
  purpose - glass only where something is actually layered underneath).
  Workspace-chrome density fix: tab-bar close buttons and labels, the mobile
  bottom-nav labels, and the collapsed-sidebar-rail label were all bumped
  off their cramped 10-16px floor. **Flagged, not done this slice**:
  `app/settings/page.tsx` is a 4,678-line monolith and is very likely the
  single biggest remaining source of "cluttered/disorganized" - decomposing
  it into per-section files is real, valuable follow-up work, too large/risky
  to bundle into this pass.

## Milestone 24 - CherryTree-style note hierarchy 🟡

Direct response to a request for "a combination of Obsidian and CherryTree":
Obsidian's wikilink graph (already GraphVault's core identity) plus
CherryTree's other core idea - deep, explicit note-under-note nesting,
independent of where files live on disk.

- ✅ **Note hierarchy engine + UI.** Any note can declare a `parent:`
  frontmatter field (a path or a title) placing it under another note in a
  tree, completely independent of the folder it physically lives in - a
  note can have a folder, tags, wikilinks, AND a hierarchy parent, all
  independently, none of which conflict.
  - `@graphvault/engine`'s `buildNoteHierarchy` (+ `NoteHierarchyInput`,
    `HierarchyNode`) - a third, independent graph model alongside the note
    link graph and the code import graph. Cycle-safe (a note whose parent
    chain loops back to itself is placed at the root, never dropped, never
    an infinite loop) and orphan-safe (an unresolvable `parent` is flagged
    - not silently ignored - and placed at the root).
  - `apps/web`'s Notes pane gets a **Folders / Hierarchy** toggle
    (persisted, SSR-hydration-safe): Folders is the existing file-tree view,
    unchanged; Hierarchy renders the new `parent:`-based tree, with an
    inline ⚠ on any note whose declared parent couldn't be resolved.
  - Verified end-to-end with a real seeded vault (multi-level nesting +
    a deliberately-broken parent), not just unit tests - screenshot +
    real click-through confirmed the tree renders and navigates correctly.
- ✅ **Parent-picker UI** - the Details panel gets a "Parent note (hierarchy)"
  section: shows the current parent (clickable to open it, or a ⚠ + "Clear"
  if it's unresolved), a "Remove" action, and a `<input list>` picker
  (native browser autocomplete over every note's title, zero custom dropdown
  code) to set a new one. Writes go through a new pure
  `setFrontmatterField(content, key, value)` (add/replace/remove a single
  scalar frontmatter field, preserving everything else byte-for-byte) - 9
  unit tests, including value-quoting edge cases. Data-safety-critical fix
  applied before shipping: the handler originally would have based the
  rewrite on the note's last-_persisted_ content, which - since this picker
  only ever appears for the currently-open note - would have silently
  discarded any unsaved keystrokes in the editor the moment it was used;
  fixed to rewrite from the live in-editor draft instead. Verified end-to-end
  (set a real parent via the UI, confirmed the persisted file content, and
  confirmed the Hierarchy tree view picks it up), not just unit-tested.
- ✅ **Fixed: the rendered note preview leaked raw frontmatter YAML as garbled
  bold text.** `MarkdownPreview` rendered a note's full raw content -
  frontmatter included - with no stripping, so `parent:`/`tags:`/etc. showed
  up as a literal bold paragraph at the top of every note that had ANY
  frontmatter at all. A pre-existing bug (nothing about the hierarchy
  feature caused it), but newly visible on far more notes now that the
  hierarchy feature encourages adding a `parent:` field. Found via a real
  screenshot survey of the app (not a report with a screenshot attached)
  after "this looks like garbage" feedback with no specifics - checked
  everything recently shipped and found this in the split preview pane.
  Fixed by stripping the frontmatter block (the already-tested
  `splitFrontmatter` from `lib/vault/parse.ts`) before handing content to
  the renderer - one core component, both preview call sites fixed at once.
- ✅ **Fixed: tapping a note on mobile did nothing visible.** A real mobile
  screenshot audit of the new Hierarchy tree (seeded with a nested vault via
  `localStorage`, not the demo notes) found that on the single-pane mobile
  layout, tapping any note in the Notes pane - Folders view or Hierarchy view,
  same underlying `openPath` handler - highlighted it in the list but left
  the user staring at the list; the opened note was rendered in the Editor
  pane underneath, invisible until they separately tapped the "Editor" tab in
  the bottom pane-switcher. `mobilePane` (which of Notes/Editor/Details is
  visible) previously lived as component-local state inside
  `WorkspaceLayout`, out of reach of `vault/page.tsx`'s `openPath` (which
  fires from the note list, search, command palette, and wikilink
  navigation - one choke point). Fixed by lifting `mobilePane` up into
  `VaultPage` (now exported as `MobilePane` from `WorkspaceLayout.tsx`,
  passed down as `mobilePane`/`onMobilePaneChange` props instead of internal
  `useState`) and having `openPath` call `setMobilePane('editor')` - a no-op
  on desktop, which ignores `mobilePane` entirely. Verified with a real
  before/after screenshot (tapping a note now shows the note, with "Editor"
  highlighted in the bottom nav), not just a code read.

## Working agreement (every agent)

1. Inspect before changing; work in ownership-disjoint slices.
2. Build green + tests green before ship. Never silently lose user data.
3. Validate all external/untrusted input. No secrets, no telemetry by default.
4. Update this roadmap and `docs/agent-company/lessons.md` after each slice.
