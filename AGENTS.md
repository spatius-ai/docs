# AGENTS.md

Repository guidance for any AI coding agent (Claude Code, Codex, Cursor, Copilot, Aider, etc.) working in this codebase.

## What this repo is

Mintlify documentation site for **Spatius** (audio-driven real-time avatar platform). Pure content repo — no app build step and no test suite. Production deploy is automatic on push to `main` via the Mintlify GitHub app.

## Local preview

```bash
npm i -g mint   # one-time install
mint dev        # serves on http://localhost:3000, hot-reloads on file save
mint update     # bump CLI when dev fails or shows "update available"
```

A `dockerfile` exists for parity (`node:22-alpine` running `mint dev` on port 3000); host-level `mint` is the daily driver.

## Checks

Install dependencies before running the repository checks:

```bash
pnpm install
```

Run all checks before opening or updating a PR:

```bash
pnpm check
```

## Navigation: `docs.json` is the single source of truth

Mintlify reads `docs.json` and serves only what is referenced from `navigation.tabs[*].groups[*].pages`. Files on disk that are not referenced exist but are unreachable through the sidebar. If you add a new `.mdx` and it doesn't appear in the sidebar, the most likely cause is a missing `docs.json` entry. Always check `docs.json` before assuming a page is reachable.

Top-level structure (Guides tab):

1. **Start Here** — `getting-started`, `concepts/how-it-works`
2. **Quickstarts** — complete scenario first-runs from `spatius-scenario-demo` for Web, iOS, and Android only (`quickstarts/{web-sdk,ios-sdk,android-sdk}`). There is no Quickstarts Overview page. The current native scenario clients use Agora, but this must be described as a demo implementation choice, never as the complete iOS or Android platform capability. Flutter remains in SDK Reference and integration guides, not Quickstarts.
3. **Integrations** — starts with `integrations/overview`, followed by `LiveKit Agents` (tagged `Recommended`), `Agora ConvoAI` (tagged `Recommended`), then `Direct Mode`. Direct Mode contains only `Client`. These concise labels may also be used in the comparison table; integration page titles use the full public names.
4. **Concepts** — `concepts/{avatar,avatar-background,audio,lifecycle,state-events}` (mental model + cross-cutting warnings; `how-it-works` lives in Start Here as orientation).
5. **Examples & Support** — `resources/demo-projects` (matrix) and `faq`.

Other tabs:

- **SDK Reference** → all SDK/reference material: client SDKs, Session Token API pages, shared Regions & Endpoints, and Client Error Handling. This tab is the single place to look up exact classes, methods, enums, request fields, endpoint regions, and error codes.
- **API Reference** → the public REST Spatius API for programmatic avatar creation and asynchronous video generation. Hand-written pages live in `api-reference/` (overview, authentication, errors); endpoint pages are auto-generated from `openapi/avatar-open-api.json` and `openapi/video-open-api.json` via group-level `openapi` keys in `docs.json`. The Video API guide is `api-reference/video-generation.mdx`; video access and rate counters are independent of Avatar access; queued and processing jobs share the account’s plan-based video concurrency limit.

**Public integration boundary:** Guides expose exactly three integrations under one `Integrations` group: LiveKit Agents Integration, Agora Convo AI Integration (including TEN Framework), and Direct Mode Integration. The first two carry the `Recommended` navigation tag. Do not add a fourth integration path or "your own transport" entries. The phrases "Realtime Platform Integrations," "Build with Spatius SDKs," and "Server-Side Integrations" are not user-facing navigation categories.

**Withdrawn integration (do not reintroduce):** Backend Mode is withdrawn from all public documentation. Do not present, compare, recommend, or link it, including incidental mentions, mode tables, diagrams, demo links, and FAQ answers. Do not document client SDK APIs or driving-mode values that only serve it (the application feeding audio or motion data into AvatarKit itself), and do not reintroduce the Python, Go, or JavaScript Server SDK reference pages, the Server Error Handling page, or a Server SDK capability section. The removed URLs are kept only as `docs.json` redirects.

**Integration content hierarchy:** `integrations/overview.mdx` owns cross-path comparison and selection. LiveKit Agents and Agora Convo AI Overviews contain only architecture, one short runtime-boundary explanation, and 2–3 next-step cards. Other installation, credentials, configuration, and runnable code belong in Agent setup or Client pages. Package matrices, platform differences, and exact APIs belong in SDK Reference. Do not create a separate Direct Mode Overview page.

When you rename, move, or delete a page, also add entries to `docs.json > redirects` for both the page path and its `.md` variant so existing inbound links keep resolving (`{ "source": "/old/path", "destination": "/new/path", "permanent": true }`). Point every redirect directly at a live page; never chain one redirect to another.

## IA convention: Concepts vs Reference (hybrid)

`concepts/` pages are **mental model + cross-cutting warnings** for the avatar pipeline. They are **not** API exhaustion. The five pages are:

- `concepts/avatar.mdx` — what an Avatar is, how IDs/loading/caching behave
- `concepts/avatar-background.mdx` — how Studio backgrounds and app UI backgrounds compose
- `concepts/audio.mdx` — accepted audio format, when to send, how to interrupt
- `concepts/lifecycle.mdx` — Initialize → Load → Render → Connect, plus Cleanup
- `concepts/state-events.mdx` — connection/conversation state, errors, reconnect

Rules for editing concept pages:

- **Do** include task-oriented narrative, mental model framing, shared-state warnings, links between concepts, and links out to `sdk-reference/` for exact signatures.
- **Don't** put cross-platform code-tab walls (Web / iOS / Android / Flutter snippets), method signatures, return-type tables, or anything that would need to be rewritten when an SDK ships a new version. Those live in `sdk-reference/{web,ios,android,flutter}-sdk/api-reference.mdx` (and `web-sdk/reference.mdx`).
- **Don't** add "Driving Modes" or integration selection content here — comparison lives in `integrations/overview.mdx`, and exact setup lives under **Integrations**.

## Brand and naming (strict)

Use these names verbatim everywhere — including running prose, headings, code comments, diagram labels, and link text. Inconsistency in this list causes the most reader confusion and the most cross-page drift.

| Term | Meaning |
|------|---------|
| **Spatius** | The product. Never use earlier internal brand names (any variant of the prior org or product spelling). |
| **Motion Server** | The cloud service. Input: agent audio. Output: motion data. |
| **motion data** | The driving data stream produced by Motion Server, ~10–15 KB/s, consumed by the on-device avatar to speak. Lowercase except at sentence start. |
| **Avatar** / **avatar assets** | The rendered 3D character and its resources (model, textures, metadata). "Avatar" refers to the entity; "avatar assets" refers to the downloadable bundle. |
| **AvatarKit** | The client-side core SDK that handles rendering and playback. |
| **`@spatius/avatarkit-rtc`** | The RTC adapter package. Always lowercase, hyphenated, fully scoped. |
| **LiveKit Agents Integration** | The public name for the recommended integration that uses `livekit-plugins-spatius`. The concise navigation label is "LiveKit Agents"; do not call the integration "LiveKit Integration" or "LiveKit Plugin". Its navigation follows the same `Overview` → `Agent setup` → `Client` structure as Agora. |
| **Agora Convo AI Integration** | The public name for the recommended integration that uses Agora Convo AI or TEN Framework. The concise navigation label is "Agora ConvoAI". |
| **Direct Mode Integration** | The public name for the path that maps to `DrivingServiceMode.direct` in SDK code. |
| **`ConnectionState`** / **`ConversationState`** | The two state enum types. Always in code style with this exact casing. |

Do not invent synonyms (e.g. "drive data", "animation stream", "mocap stream", "Spatius Server", "renderer SDK", "RTC plugin"). If you find an existing page using a different term, either fix it in the same change or flag it explicitly — silent drift is the failure mode this section exists to prevent.

### RTC Adapter naming

- `@spatius/avatarkit-rtc` is the **Web SDK RTC transport adapter**. Treat it as part of the Web SDK family alongside `@spatius/avatarkit`, not as a peer of the iOS / Android / Flutter SDKs.
- Do not describe `@spatius/avatarkit-rtc` itself as a diagnostic, smoke test, debug helper, or standalone integration. It is a client package used by LiveKit Agents and Agora Convo AI.
- **LiveKit Agents Integration** and **Agora Convo AI Integration** are the two recommended integrations. The **RTC Adapter** (`@spatius/avatarkit-rtc`) is the Web SDK adapter that renders the avatar stream from their supported RTC rooms.
- Agora Convo AI client integrations support Web, iOS, and Android. Web uses `@spatius/avatarkit-rtc`; iOS uses `AvatarKitRTC`; Android uses `ai.spatius:avatarkit-rtc`.
- The iOS and Android RTC SDKs expose a public `RTCProvider` abstraction and currently bundle `AgoraProvider`; they do not yet bundle a native `LiveKitProvider`. Describe this as a packaged-provider boundary, never as iOS or Android supporting only Agora—the core platform SDKs also support Direct Mode.

## Brand-asset reference

| Asset | Value |
|------|------|
| Product | Spatius |
| Studio | `https://app.spatius.ai` |
| Website | `https://spatius.ai` |
| Docs | `https://docs.spatius.ai` |
| GitHub org | `spatius-ai` |
| Scenario quickstart repo | `https://github.com/spatius-ai/spatius-scenario-demo` |
| Integration demo repo | `https://github.com/spatius-ai/spatius-integration-demo` |
| npm | `@spatius/avatarkit`, `@spatius/avatarkit-rtc` |
| Python | `livekit-plugins-spatius` |
| Android (Maven) | `ai.spatius:avatarkit` |
| iOS | `AvatarKit.xcframework` (downloaded from `spatius-ai/avatarkit-ios-release`) |
| Flutter | `spatius_avatarkit` |
| Env vars | `SPATIUS_API_KEY`, `SPATIUS_APP_ID`, `SPATIUS_AVATAR_ID`, `SPATIUS_REGION` (`us-west`, `ap-northeast`, and `cn-beijing`). Vite-built frontends use `VITE_SPATIUS_*`. |
| Logo files | Favicon uses `/images/spatius-logo-mark-black.svg` and `/images/spatius-logo-mark-white.svg`. Navbar logo uses the original wordmark PNGs: `/images/spatius-logo-wordmark-black.png` and `/images/spatius-logo-wordmark-white.png`. |

## Endpoint discipline

- Spatius currently operates in three regions: `us-west`, `ap-northeast`, and `cn-beijing`. Other historical region slugs are removed. Endpoint domains use `*.{region}.spatius.ai` except for the `cn-beijing` Console API host, which is `console.cn-beijing.spatialwalk.top`. Never use a `*.cloud` TLD under any historical brand.
- Reference URLs (for advanced users): `https://console.us-west.spatius.ai/v1/console`, `wss://api.us-west.spatius.ai/v2/driveningress`, `https://console.ap-northeast.spatius.ai/v1/console`, `wss://api.ap-northeast.spatius.ai/v2/driveningress`, `https://console.cn-beijing.spatialwalk.top/v1/console`, `wss://api.cn-beijing.spatius.ai/v2/driveningress`.
- **Quickstarts and normal demo setup** ask users to set only `SPATIUS_REGION` (defaulting to `us-west`). Do **not** ask users to set `SPATIUS_CONSOLE_ENDPOINT` or `SPATIUS_INGRESS_ENDPOINT` in any setup flow — those exist as commented-out "Advanced override" env vars only.
- **LiveKit Agents Integration exception:** The current plugin resolves its region automatically. Omit `SPATIUS_REGION` from the default worker environment example; document it only as an optional region pin. Always show `ctx.connect()` before `AvatarSession.start()`, followed by `AgentSession.start()`, and keep the worker's direct audio output disabled when the avatar provides playback. Do not require an avatar-ID environment variable when the application passes `avatar_id` explicitly.

## Mintlify-specific conventions used here

- **MDX components**: `<Tabs>`, `<Tab>`, `<Steps>`, `<Step>`, `<Note>`, `<Warning>`, `<Card>`, `<CardGroup>`, `<Frame>`, `<Accordion>`, `<AccordionGroup>` — all built-in.
- **Mermaid blocks**: use ` ```mermaid actions={false} ` and pass the `themeVariables` block already used in `concepts/lifecycle.mdx` for visual consistency. Wrap in a white-bg `<div>` so dark theme doesn't invert the diagram badly.
- **Custom JSX snippets**: `snippets/spatius-diagrams.jsx` exports React/SVG components (e.g. `SpatiusArchitectureDiagram`) consumed in mdx via `import` then `<SpatiusArchitectureDiagram />`. Styled by classes in `custom.css` (CSS variables prefixed `--spatius-diagram-*`).
- **`customCSS`**: `/custom.css` is wired in `docs.json`; it ships globally so changes affect every page.
- **Frontmatter**: `title`, `sidebarTitle` (when nav label should differ from page H1), `description`. Sidebar always shows `sidebarTitle ?? title`, **not** the slug — renaming a page's slug doesn't change its sidebar label, you must edit frontmatter too.

## Page-bottom CTA convention

Pages that include a follow-up CTA use the heading `## Next steps`. Don't introduce variants like "Get Started", "Go next", "Examples", or "Beyond quickstarts". Each `## Next steps` block contains 1–3 title-only, self-closing `<Card>`s pointing to logical follow-ups; do not repeat destination descriptions inside the cards.

## Video API contract checks

Compare guides, pricing, authentication, shared errors, and the OpenAPI schema against the same published backend tag and renderer release. Runtime validation overrides stale proto comments (for example, idle time is capped at 10 seconds). Separate decoded audio plus requested idle time from final MP4 duration; fixed transitions are not billable. Validate response examples alongside the schema, including timestamps, list versus detail field paths, billing values, and the distinction between result retention and download-link expiry. Verify billing field presence and JSON types, record-only usage, completed refunds, and legacy unknown values. For record-only tasks, distinguish usage reversal from returning credits to the balance. Do not expose an internal synthesis limit as an additional public allowance when the deployed renderer enforces a lower limit. Keep unreleased Studio workbench flows separate from released public API features. Check the product summary and routing guidance in skill.md, the welcome page, and the architecture overview for claims contradicted by a new API.

## Source-of-truth for SDK behavior

When documenting SDK behavior, the authoritative source is the published SDK source — not memory, not the existing docs. Verify method names and semantics against the SDK before asserting them in a concept page.

Do not hardcode concrete SDK or package versions in user-facing documentation. Prefer unversioned package-manager commands, latest-release links, or a `<latest-version>` placeholder when manifest syntax requires a version. Link to published package metadata for compatibility ranges. API/protocol versions, toolchain requirements, and lockfile versions are not subject to this rule.

## SDK release documentation scope

Public SDK pages cover mainline GA releases by default. The explicitly requested next-generation Web alpha is documented separately at `sdk-reference/web-sdk/next-generation.mdx`, with `@alpha` installation and published alpha artifact verification. Keep stable API contracts on their existing pages; this exception does not extend alpha claims to native SDKs. Customer-specific and compatibility builds (including kt16, iOS 13 and Xcode 15 lines) belong in their branch README, CHANGELOG, release notes or customer delivery documentation. Do not add their versions, install/download instructions or special compatibility/dependency requirements to this site, even when the version has no alpha suffix or is publicly downloadable.

Before submitting an SDK documentation PR, classify the source releases by branch and delivery purpose, then check the changed versions, links and requirements against published mainline source. Search the diff for `compat`, `kt16`, `ios13`, `xcode15` and `特供` and review matches in context. Keep ordinary mainline toolchain requirements supported by mainline evidence. Record the mainline release and PR, or mark the documentation step not applicable for a special build.

## Public SDK API coverage check

For each newly published public API, compare the release-tag source and changelog against the relevant navigable API reference page. Record the method name, signature, defaults, return type, errors and lifecycle semantics, including platform differences such as asynchronous Flutter calls. Verify the exact method name appears in the page and the page is listed in `docs.json`. Record the source release tag and page in the PR; passing site checks alone does not establish API coverage.

## Reproducible documentation checks

Run the grammar check through `pnpm run check:grammar`, which installs and invokes the project-local Vale binary explicitly. Keep the Vale version and rule-package URLs pinned; upgrade and validate them together. When local and CI results differ, compare the actual executable versions and downloaded rules before changing content or disabling checks. Verify the latest PR commit's CI result before reporting that PR checks passed.
