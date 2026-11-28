# AGENTS.md

Repository guidance for any AI coding agent (Claude Code, Codex, Cursor, Copilot, Aider, etc.) working in this codebase.

## What this repo is

Mintlify documentation site for **Spatius** (audio-driven real-time avatar platform). Content repository with Node tests for the analytics consent flow. Production deploy is automatic on push to `main` via the Mintlify GitHub app.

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
pnpm test
pnpm check
```

## Navigation: `docs.json` is the single source of truth

Mintlify reads `docs.json` and serves only what is referenced from `navigation.tabs[*].groups[*].pages`. Files on disk that are not referenced exist but are unreachable through the sidebar. If you add a new `.mdx` and it doesn't appear in the sidebar, the most likely cause is a missing `docs.json` entry. Always check `docs.json` before assuming a page is reachable.

Use four top-level tabs: **Guides**, **SDK Reference**, **API Reference**, and **Changelog**.

- **Guides** follows reader tasks. **Choose a starting point** routes readers to a preview, template, existing app, first app, API, or coding agent. In **Build your first app**, the single **Web** entry is the pinned `create-spatius-app` first-conversation tutorial. Label the iOS and Android quickstarts as Agora scenario demos. **Examples and troubleshooting** owns the **Scenario demos** page for Web, iOS, and Android. Point default Web links in Welcome, the AI index, and the skill to the first-conversation tutorial.
- **Connect an existing app** groups LiveKit Agents, Agora ConvoAI (including agent setup), and Direct Mode. **Understand the Avatar** holds concepts and the **Glossary**. Define each term with its point of use, published field or setting where applicable, and a link. Link the glossary from the AI index and skill. **Go to production** holds the prelaunch checklist. Link every check to its published source. **Pricing** owns plan limits and billing terms.
- **SDK Reference** owns the reference overview, capability matrix, Web (including its RTC Adapter), iOS, Android, Flutter, and client error handling.
- **API Reference** owns all backend HTTP interfaces. Put regions and endpoints in **Start Here** and the regional token endpoint and auth flow in **Sessions**. The Avatar API and Video API groups contain their operation pages generated from the two files in `openapi/`. Their access requirements and authentication differ from Session Token issuance.
- **Changelog** owns **Versions and changes** in **Releases**. Date release records, list them newest first, and give the version and public source for each entry. Keep example dependency pins distinct from package publication dates.

LiveKit Agents Integration, Agora Convo AI Integration (including TEN Framework), and Direct Mode Integration are the public realtime paths. The first two have recommended provider integrations. Templates, the CLI, and the asynchronous Spatius API are developer tools and workflows.

**Withdrawn integration (do not reintroduce):** Backend Mode is withdrawn from all public documentation. Do not present, compare, recommend, or link it, including incidental mentions, mode tables, diagrams, demo links, and FAQ answers. Do not document client SDK APIs or driving-mode values that only serve it (the application feeding audio or motion data into AvatarKit itself), and do not reintroduce the Python, Go, or JavaScript Server SDK reference pages, the Server Error Handling page, or a Server SDK capability section. The removed URLs are kept only as `docs.json` redirects.

**Task pages** use these headings in order:

1. **What you'll build** gives the result a reader can see or hear.
2. **Before you start** names the account, server-only credentials, client-safe values, tools, and required runtime capabilities.
3. **Steps** follows one runnable example. Give complete commands or code for the chosen path, name the working directory, and pin reproducible examples to a release or commit and its lockfiles.
4. **Check it works** gives observable checkpoints from startup through the user's first successful result.
5. **Troubleshooting** starts with a symptom, then gives a likely cause, a way to confirm it, and a repair.
6. **Next steps** links to the next task or its detailed reference.

Reference pages, troubleshooting lookups, and directories can use the structure that suits the lookup. Integration overviews help readers choose a starting point based on what they already have. Keep existing-project server and client instructions linked to each other and to the first-run guide. Keep the public page inventory in the root `llms.txt` in sync with navigation, including generated OpenAPI pages.

When you rename, move, or delete a page, also add entries to `docs.json > redirects` for both the page path and its `.md` variant so existing inbound links keep resolving (`{ "source": "/old/path", "destination": "/new/path", "permanent": true }`). Point every redirect directly at a live page; never chain one redirect to another.

## IA convention: Concepts vs Reference (hybrid)

`concepts/` pages are **mental model + cross-cutting warnings** for the avatar pipeline. They are **not** API exhaustion. The pipeline pages cover:

- `concepts/how-it-works.mdx` — how speech becomes a locally rendered Avatar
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
| **Public Avatar** | An official Avatar or one another user made public. Copy its Avatar ID from the Avatar Library and use it directly. |
| **Custom Avatar** | An Avatar created by the user. Use this name for every user-created Avatar; never "Personal Avatar". Keep API field names and URL paths as published. |
| **AvatarKit** | The client-side core SDK that handles rendering and playback. |
| **`@spatius/avatarkit-rtc`** | The RTC adapter package. Always lowercase, hyphenated, fully scoped. |
| **LiveKit Agents Integration** | The public name for the recommended integration that uses `livekit-plugins-spatius`. The concise navigation label is "LiveKit Agents"; do not call the integration "LiveKit Integration" or "LiveKit Plugin". |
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

## Source-of-truth for SDK behavior

When documenting SDK behavior, the authoritative source is the published SDK source — not memory, not the existing docs. Verify method names and semantics against the SDK before asserting them in a concept page.

Date release snapshots, link to published packages, and distinguish current releases from the versions locked by a specific example. Use exact versions in reproducible task pages. For unpinned dependencies, state the range and avoid claiming a tested combination. Keep moving version tables in the versions guide.
