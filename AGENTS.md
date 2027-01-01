# AGENTS.md

Repository guidance for any AI coding agent (Claude Code, Codex, Cursor, Copilot, Aider, etc.) working in this codebase.

## What this repo is

Mintlify documentation site for **Spatius** (audio-driven real-time avatar platform).

- Target `main` for shared Cloudflare staging. Treat updates to `release` as production deployments. See the Deployments section in `README.md` for the Mintlify branch setting and release flow.

## Local preview

```bash
npm i -g mint   # one-time install
mint dev        # serves on http://localhost:3000, hot-reloads on file save
mint update     # bump CLI when dev fails or shows "update available"
```

Run Mintlify commands from the directory containing `docs.json`.

## Non-negotiable iteration gates (multi-contributor rules)

Multiple product and engineering teams contribute to this repository. Every pull request must satisfy three hard gates before merge:

1. **Stay within the IA framework:** keep the four top-level tabs (`Documentation`, `Integrations`, `SDK Reference`, `API Reference`), flat sidebar groups (max depth 2—no nested collapsible sub-folders), and no hand-maintained SDK Changelog tab in `docs.json`. Feature owners author and maintain pages within their feature's group without reorganizing top-level navigation. Run `pnpm test && pnpm check && pnpm run eval:dry-run` before opening or updating a PR.
2. **Decouple human clarity from AI precision:** keep human-facing overview and quickstart pages scannable (`≤55` words max per paragraph, `≤26` words average, first runnable code within `250` words, low parenthetical disclaimer density, and Spectrum as the default first tab). Put AI-only implementation gotchas and edge-case rules in `llms.txt`, `skill.md`, and `scripts/ai-page-notes.mjs` (injected into `.md` mirrors without cluttering human HTML) or collapsed `<AccordionGroup>` blocks (enforced by `pnpm test`).
3. **Pass evaluation with zero regression:** run the repository evaluation suite (`eval/README.md`) and confirm metrics meet or exceed `eval/baseline.json` with zero hallucinations and zero security vetoes. Major feature launches and architectural updates must also pass the private isolated end-to-end suite (`T0`, `T1`, `T3`, `T4`) and holdout task `T2` before release.

## Checks

Install dependencies before running the repository checks:

```bash
pnpm install
```

Run all checks before opening or updating a PR:

```bash
pnpm test
pnpm check
pnpm run eval:dry-run
```

## Navigation: `docs.json` is the single source of truth

Use the four top-level tabs in `docs.json`: **Documentation** (Get started, Hosted Persona, Persona configuration, Avatars, Generate videos, Resources), **Integrations** (Start here, LiveKit Agents, Agora Convo AI, Direct Mode), **SDK Reference** (Client SDKs, Web SDK with Spectrum first, Native & Flutter), and **API Reference** (flat OpenAPI groups + Session tokens). Keep sidebar navigation flat (max depth 2—no nested collapsible folders), avoid hand-maintained SDK version tables (link to official package registries in `resources/versions.mdx`), preserve public paths, and index every operation in `llms.txt`.

For a managed Persona, build and publish in Studio and connect through a share link or iframe. The Persona ID identifies the published configuration. The Avatar ID identifies its reusable appearance. For an Avatar integration, the public paths are LiveKit Agents Integration, Agora Convo AI Integration (including TEN Framework), and Direct Mode Integration. The first two have recommended provider integrations. Templates, the CLI, and the asynchronous Spatius API are developer tools and workflows.

Read `persona/quickstart` first for a managed call. Verify the published Persona ID and the visitor's reply through a share link or web embed. For client audio use the Avatar ID. Start at `getting-started` and use `integrations/overview` to choose a route. With no working voice agent, generate the app in `livekit-agents/quickstart`. For a verified voice agent, use `livekit-agents/overview` or `agora-convoai/overview`. For speech supplied by the client (Prism only), use `direct-mode/quickstart`. Use `custom-avatar` for a source photo or `video/generate` for an MP4. Read `credentials` before connecting the selected route.

**Withdrawn integration (do not reintroduce):** Backend Mode is withdrawn from all public documentation. Do not present, compare, recommend, or link it, including incidental mentions, mode tables, diagrams, demo links, and FAQ answers. Do not document client SDK APIs or driving-mode values that only serve it (the application feeding audio or motion data into AvatarKit itself), and do not reintroduce the Python, Go, or JavaScript Server SDK reference pages, the Server Error Handling page, or a Server SDK capability section. The removed URLs are kept only as `docs.json` redirects.

**Realtime routes** cover these seven sections in reading order. An existing-agent route can span the overview, backend, and client pages. Other task guides use the sections relevant to their task.

1. **What you'll build** gives the result a reader can see or hear.
2. **Before you start** names the account, server-only credentials, client-safe values, tools, and required runtime capabilities.
3. **Steps** follows one runnable example. Give complete commands or code for the chosen path, name the working directory, and pin reproducible examples to a release or commit and its lockfiles.
4. **Check it works** gives observable checkpoints from startup through the user's first successful result.
5. **Troubleshooting** starts with a symptom, then gives a likely cause, a way to confirm it, and a repair.
6. **Before production** explains which development services or settings to replace and links to the shared checklist.
7. **Next steps** links to Custom Avatars, the shared experience guides, and the relevant reference.

Reference pages, troubleshooting lookups, and directories can use the structure that suits the lookup. Integration overviews help readers choose a starting point based on what they already have. Keep existing-project server and client instructions linked to each other and to the first-run guide. Keep the public page inventory in the root `llms.txt` in sync with navigation, including generated OpenAPI pages.

When you rename, move, or delete a page, also add entries to `docs.json > redirects` for both the page path and its `.md` variant so existing inbound links keep resolving (`{ "source": "/old/path", "destination": "/new/path", "permanent": true }`). Point every redirect directly at a live page; never chain one redirect to another.

## IA convention: Concepts vs Reference (hybrid)

`concepts/` pages are **mental model + cross-cutting warnings** for the avatar pipeline. They are **not** API exhaustion. The pipeline pages cover:

- `concepts/how-it-works.mdx` — how speech becomes a locally rendered Avatar
- `concepts/avatar.mdx` — what an Avatar is, how IDs/loading/caching behave
- `concepts/avatar-background.mdx` — how Studio backgrounds and app UI backgrounds compose
- `concepts/audio.mdx` — accepted audio format, when to send, how to interrupt
- `concepts/lifecycle.mdx` — Initialize → Load → Render → Connect, plus Cleanup
- `client-sdk/events.mdx` — connection/conversation state, errors, reconnect

Rules for editing concept pages:

- **Do** include task-oriented narrative, mental model framing, shared-state warnings, links between concepts, and links out to `sdk-reference/` for exact signatures.
- **Don't** put cross-platform code-tab walls (Web / iOS / Android / Flutter snippets), method signatures, return-type tables, or anything that would need to be rewritten when an SDK ships a new version. Use `sdk-reference/web-sdk/reference.mdx` for Web, or `sdk-reference/{ios,android,flutter}-sdk/api-reference.mdx` for native clients.
- **Don't** add "Driving Modes" or integration selection content here — comparison lives in `integrations/overview.mdx`, and exact setup lives under the corresponding **Integrate → Avatar** group.

## Brand and naming (strict)

Use these names verbatim everywhere — including running prose, headings, code comments, diagram labels, and link text. Inconsistency in this list causes the most reader confusion and the most cross-page drift.

| Term | Meaning |
|------|---------|
| **Spatius** | The product. Use the current product name. Preserve a verified historical package identifier only when mapping it to its replacement in the migration guide. |
| **Motion Server** | The cloud service. Input: agent audio. Output: motion data. |
| **motion data** | The driving data stream produced by Motion Server, ~10–15 KB/s, consumed by the on-device avatar to speak. Lowercase except at sentence start. |
| **Avatar** / **avatar assets** | The rendered 3D character and its resources (model, textures, metadata). "Avatar" refers to the entity; "avatar assets" refers to the downloadable bundle. |
| **Public Avatar** | An official Avatar or one another user made public. Copy its Avatar ID from the Avatar Library and use it directly. |
| **Custom Avatar** | An Avatar created by the user. Use this name for every user-created Avatar. Keep API field names and URL paths as published. |
| **AvatarKit** | The client-side core SDK that handles rendering and playback. |
| **`@spatius/avatarkit-rtc`** | The RTC adapter package. Always lowercase, hyphenated, fully scoped. |
| **LiveKit Agents Integration** | The public name for the recommended integration that uses `livekit-plugins-spatius`. The Integrate group label is "LiveKit"; do not call the integration "LiveKit Integration" or "LiveKit Plugin". |
| **Agora Convo AI Integration** | The public name for the recommended integration that uses Agora Convo AI or TEN Framework. The Integrate group label is "Agora". |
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

## Inline linking & cross-module navigation rules

Internal links help both human readers and AI retrieval agents traverse related modules without turning prose into a wall of underlined text:

- **Target density:** Aim for **0.5–1.0 internal inline links per 100 words** on guide pages (overview/routing pages may go up to ~2.0/100 words).
- **Zero orphan pages:** Every navigable `.mdx` page (excluding `snippets/`) must include at least one internal cross-module link (inline or in `## Next steps`) to a prerequisite, pricing/limits boundary, troubleshooting page, or reference page.
- **No link-stuffed paragraphs:** Keep running prose to **at most 3 inline links per paragraph**. When listing 4+ platform references or destinations, use a table, bullet list, or `<CardGroup>` instead of chaining inline links in one sentence.
- **Link on first high-value mention only:** Link the first occurrence of cross-module prerequisites (`credentials`, `sdk-reference/web-sdk/toolchain`, `pricing/overview`, `resources/troubleshooting`, `concepts/lifecycle`, `concepts/audio`). Do not link the same destination 3 or more times in one page section.
- **Keep AI entry points in sync:** Whenever you add, move, rename, or materially change a route, update `docs.json`, `llms.txt`, and `skill.md` in the same PR.

## Ownership & release hygiene

- **Information architecture (IA) & onboarding alignment:** Product owns the top-level tabs, navigation groups in `docs.json`, Studio-to-Docs route naming alignment, and periodic AI integration evaluation. Feature owners author and maintain content within their feature's existing group; engineering reviews factual accuracy against live code and published SDKs.
- **Hard content guardrails:**
  - Never use the word `Unlimited` for plan quotas, concurrency, or session lengths.
  - Never conflate `psn_...` (Persona ID for hosted share links and embeds) with Avatar ID (UUID used by Avatar SDKs and Video API).
  - Keep Spectrum public documentation scoped to RTC Mode, WebGPU recommended with built-in WebGL2 fallback in `@spatius/avatarkit@2` (`2.0.0+`, without guaranteeing WebGPU performance parity), and the five official emotions (product/UI names: Neutral, Happy, Sad, Angry, Surprised; exact runtime API strings on current Spectrum Avatars: `neutral`, `happy`, `sad`, `anger`, `surprise`—always treat `available_emotions` / `availableEmotions` as the single source of truth). Do not document Spectrum Direct Mode or unapproved internal emotion enums.

## Video API contract checks

Compare guides, pricing, authentication, shared errors, and the OpenAPI schema against the same published backend tag and renderer release. Runtime validation overrides stale proto comments (for example, idle time is capped at 10 seconds). Separate decoded audio plus requested idle time from final MP4 duration; fixed transitions are not billable. Validate response examples alongside the schema, including timestamps, list versus detail field paths, billing values, and the distinction between result retention and download-link expiry. Verify billing field presence and JSON types, record-only usage, completed refunds, and legacy unknown values. For record-only tasks, distinguish usage reversal from returning credits to the balance. Do not expose an internal synthesis limit as an additional public allowance when the deployed renderer enforces a lower limit. Keep unreleased Studio workbench flows separate from released public API features. Check the product summary and routing guidance in `skill.md`, the welcome page, and the architecture overview for claims contradicted by a new API.

## Source-of-truth for SDK behavior

When documenting SDK behavior, the authoritative source is the published SDK source — not memory, not the existing docs. Verify method names and semantics against the SDK before asserting them in a concept page.

Date release snapshots, link to published packages, and distinguish current releases from the versions locked by a specific example. Use exact versions in reproducible task pages. For unpinned dependencies, state the range and avoid claiming a tested combination. Keep moving version tables in the versions guide.

## SDK release documentation scope

Public SDK pages cover mainline GA releases by default. Spectrum Web `2.x` (`@spatius/avatarkit@2` and `@spatius/avatarkit-rtc@2`, `2.0.0+`, npm `latest`) is documented separately at `sdk-reference/web-sdk/spectrum.mdx` for RTC Mode only. Keep Prism `1.x` (`@1`) API contracts on their existing pages and always pin `@1` in Prism install commands because npm `latest` is `2.x`; do not extend Web `2.x` claims to native SDKs. Customer-specific and legacy-compatibility builds belong in their branch README, CHANGELOG, release notes, or private delivery documentation—never add customer-specific compatibility suffixes, download links, or custom build requirements to this public site.

Before submitting an SDK documentation PR, classify the source releases by branch and delivery purpose, then verify the changed versions, links, and requirements against published mainline packages. Keep ordinary mainline toolchain requirements supported by published package evidence, and record the mainline release tag and PR in your submission.

## Public SDK API coverage check

For each newly published public API, compare the release-tag source and changelog against the relevant navigable API reference page. Record the method name, signature, defaults, return type, errors and lifecycle semantics, including platform differences such as asynchronous Flutter calls. Verify the exact method name appears in the page and the page is listed in `docs.json`. When a new SDK generation ships, check platform restrictions in skill.md, llms.txt and scripts/ai-page-notes.mjs against the same tagged APIs and generated Markdown. Distinguish selectable view modes from bundled transports. Record the source release tag and page in the PR; passing site checks alone does not establish API coverage.

## Reproducible documentation checks

Run the grammar check through `pnpm run check:grammar`, which installs and invokes the project-local Vale binary explicitly. Keep the Vale version and rule-package URLs pinned; upgrade and validate them together. When local and CI results differ, compare the actual executable versions and downloaded rules before changing content or disabling checks. Verify the latest PR commit's CI result before reporting that PR checks passed.
