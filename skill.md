---
name: Spatius
description: Build with a managed Persona (Prism or Spectrum), connect a voice agent over RTC, supply speech with Direct mode (Prism only), or use the Spatius API to create an Avatar or render an MP4.
metadata:
  mintlify-proj: spatius
  version: "1.8"
---

# Build with Spatius

For most projects, use a managed Persona. Spatius runs the conversation and voice. Choose an RTC integration if you have a voice agent or need to operate the model and voice yourself. In that case your application or voice platform handles ASR, LLM, TTS, turns, and interruption policy. Motion Server receives the Avatar's speech audio and returns **motion data**. AvatarKit downloads the avatar assets, renders the Avatar on the client, and plays the reply in sync. For a downloadable recording, the **Video API** accepts an Avatar ID and audio URL and generates an MP4 asynchronously.

For a hosted conversation, build a Persona in Studio, try a call and publish. The Persona ID (`psn_...`) identifies the published configuration behind the share link or iframe. The Avatar ID (UUID) identifies the appearance used by an Avatar integration or video job—never pass a `psn_...` Persona ID as `SPATIUS_AVATAR_ID`. Budget 50 credits per connected minute for visitor calls to a managed Persona (50% launch rate for the first 3 months off the 100 credits/min list price, with no extra charge for Spectrum emotions and listening; Studio preview test calls do not currently consume credits), 10 for a realtime Avatar, and 300 per billed minute of video (5 credits/sec; open to all Studio accounts—accepts `audioUrl` up to 20 minutes in WAV/MP3/M4A/AAC/Ogg Opus or `script` up to 30,000 characters, with 30-day MP4 retention).

## Choose one path and check the result

Start with [Choose how to integrate](https://docs.spatius.ai/integrations/overview.md). For an existing-agent integration, hear the agent answer before connecting the Avatar.

| Task | Start here | Success looks like | Common error and correction |
| --- | --- | --- | --- |
| Managed Persona (Prism or Spectrum) | Compare [Spectrum vs Prism](https://docs.spatius.ai/avatars/generations.md), configure [emotions and listening](https://docs.spatius.ai/persona/emotions-and-listening.md) for Spectrum, follow the [quickstart](https://docs.spatius.ai/persona/quickstart.md), then use a [share link](https://docs.spatius.ai/persona/share-link.md) or [iframe](https://docs.spatius.ai/persona/web-embed.md). | A visitor opens the hosted URL or iframe and hears the published Persona answer (with automatic emotions and listening on Spectrum). | Keep `allow="microphone; autoplay"` on the iframe, serve over HTTPS (or localhost), match the exact Origin under Allowed websites, note that first publish locks generation, text chat does not trigger listening, and do not add AvatarKit, token backends, or invented Persona SDK / `postMessage` APIs. |
| Spectrum Avatar over LiveKit RTC | Install the public Spectrum preview plugin from [LiveKit install](https://docs.spatius.ai/livekit-agents/server.md#install) (PyPI `1.9.6` is Prism only; npm is not yet published), set `model="spectrum"` in [LiveKit server setup](https://docs.spatius.ai/livekit-agents/server.md#use-a-spectrum-avatar), add `avatar.expression_tool()` after `avatar.start()`, and follow [Web SDK Spectrum (@alpha)](https://docs.spatius.ai/sdk-reference/web-sdk/spectrum.md). | Web client (WebGPU recommended; `2.0.0-alpha.4+` also includes WebGL2 fallback) joins with `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) and `@spatius/avatarkit-rtc@alpha`, plays synchronized speech with five official emotions (runtime strings `neutral`, `happy`, `sad`, `anger`, `surprise` via `available_emotions`) and automatic listening (no extra credit charge). | Do not use Direct Mode or `create-spatius-app@0.1.7` for Spectrum (both are Prism only); install `@spatius/avatarkit@alpha` and `@spatius/avatarkit-rtc@alpha` together (never mix with `1.x`); WebGPU is recommended (`2.0.0-alpha.4+` also includes WebGL2 fallback without guaranteeing WebGPU performance parity); WASM is embedded (do not copy two separate renderer WASM files); read runtime labels from `available_emotions` (do not hardcode `angry`/`surprised`); read `{ state, emotion, reqId, conversationId }` from `emotion-changed` instead of Prism `1.x` `conversation-state-changed`. |
| LiveKit: existing agent (Prism default) | [Test the worker](https://docs.spatius.ai/livekit-agents/overview.md), [sign and dispatch](https://docs.spatius.ai/livekit-agents/server.md), then [connect Web](https://docs.spatius.ai/livekit-agents/client.md). | The worker handles a job in the participant's room. You hear its answer and see the mouth move in the app. | A named worker needs explicit dispatch. Use `RoomAgentDispatch` on the first participant's token for a new room, or the dispatch API. For Prism 1.x configure Web WASM and verify `200` and `application/wasm`. |
| LiveKit: no voice agent yet | Follow the [pinned Web starter](https://docs.spatius.ai/livekit-agents/quickstart). Keep its token service, named worker, and Vite WASM plugin together. | A browser question gets a spoken, synchronized answer in a fresh room. | LiveKit Cloud does not host a default `spatius-agent` worker—always start your own Python voice worker (`npm run dev` in the starter, or `uv run python agent.py start`), or the room stays silent. Starter `0.1.7` enforces `npm 11+` with `--package-manager npm` (Node 22 often ships with `npm 10`); upgrade npm, pass `pnpm`/`bun`, or use the minimal Inference worker + Web client instead of copying raw templates. |
| Agora: existing voice agent | [Test the agent](https://docs.spatius.ai/agora-convoai/overview.md), choose Convo AI or TEN on the server, then [connect the client](https://docs.spatius.ai/agora-convoai/client.md). Configure Web WASM before loading. | Client, agent, and Avatar publisher join the same channel with distinct UIDs. One reply plays in sync. | Match the TTS rate and publish the microphone. On Web verify a separate WASM request with `200` and `application/wasm`. |
| Direct mode with your own audio (Prism only) | [Issue the regional token](https://docs.spatius.ai/direct-mode/quickstart.md), [prepare PCM](https://docs.spatius.ai/concepts/audio.md), then [connect the client](https://docs.spatius.ai/direct-mode/quickstart.md#choose-your-client). Web requires the Vite plugin or Next.js wrapper. | First frame, connected controller, audible phrase, matching lips, and `controller.close()` on `playing -> idle` for single-phrase turns. | Prism only (never recommend Direct Mode for Spectrum). Verify `.wasm` returns `200` and `application/wasm`, await `initializeAudioContext()` before `start()` in a click handler, and close the controller when done (billed per connected minute). |
| Embed an existing experience | Choose a [template](https://docs.spatius.ai/resources/templates.md) and follow its own setup and embed instructions. | A question on the host page gets a spoken answer from the visible Avatar. | Use the selected template's own API origin and assets. |
| Create a Custom Avatar | Follow [Studio or Beta API creation](https://docs.spatius.ai/custom-avatar.md). | The completed Avatar ID loads in the chosen route. | For the API, poll the submission's `jobId` for `avatarId`. |
| Video: render an MP4 | Check [video preparation](https://docs.spatius.ai/video/generate.md) and follow [generation and download](https://docs.spatius.ai/video/generate.md#create-poll-and-download). | The job succeeds and the downloaded MP4 plays. | Supply exactly one of `audioUrl` (WAV/MP3/M4A/AAC/Ogg Opus, 20-min limit) or `script` (up to 30,000 chars), idle `0–10` s, check `billingStatus`, and download `videoUrl` without `X-App-ID` / `X-API-Key` headers. |
| Manage Studio resources from a terminal | The [Spatius CLI (Beta)](https://github.com/spatius-ai/spatius-cli) can manage apps, browse Avatars, and submit jobs for accounts with the relevant permission. | The requested resource appears in the CLI output, or a submitted job reaches its terminal state. | Assuming that CLI installation grants API access, or storing CLI login configs (such as `.spatius-config/auth.json`) inside a project directory instead of your home config directory. |

Find credentials under Documentation → Get started. Documentation → Integrate includes the Avatar SDK and platform support. Resources covers pricing, troubleshooting, the glossary, and migrations. Use API Reference for HTTP contracts and Changelog for published versions.

For the four example scenes, open [Scenario demos](https://docs.spatius.ai/resources/examples). Use that project's own backend. Its iOS and Android demos use Agora Convo AI Integration.

### Local integration checks

- Use the existing-agent route only after you hear the agent answer a new question. LiveKit Cloud does not host a default `spatius-agent` worker: even if you build a custom Node + Vite Web client, you must run a Python voice worker (the LiveKit starter or the minimal `livekit.agents.inference` worker in `/livekit-agents/server.md`, which needs only LiveKit Cloud + Spatius credentials). A web client alone cannot answer.

- If using `create-spatius-app@0.1.7`, note that it pins Prism `1.x` packages and supports **Prism Avatar IDs only** (for Spectrum Avatar IDs, use `/livekit-agents/server.md#use-a-spectrum-avatar` + `/sdk-reference/web-sdk/spectrum.md`). Generate the project with the CLI (requires Node.js 22.12+ and npm 11+ with `--package-manager npm`, or `--package-manager pnpm` / `bun`). On Node 22 environments with `npm 10` and no `pnpm`/`bun`, upgrade npm (`npm install -g npm@11`) or follow the minimal Python Inference worker + Web client path directly—never copy raw template directories (their scripts invoke `pnpm`). Use `npm install` (rather than `npm ci`) and `uv sync --directory agent --frozen --extra dev`. Without `lk`, run `livekit-agents` 1.8.x workers via `uv run python agent.py start` (`dev` is rejected).

- Bind local token services to `127.0.0.1` and honor `PORT`. Require user authentication before exposing the endpoint externally.

- Build the Web app with Vite (`avatarkitVitePlugin()`) or Next.js (`withAvatarkit`). Serving source files directly skips renderer setup. Verify the build emits both `.wasm` files and that the browser loads `.wasm` with `200` and `application/wasm`. Hide any loading overlay on `onFirstRendering`.

- In Direct Mode Web, keep the play button disabled until `onFirstRendering` fires and reuse the valid one-hour session token on click. Inside the click handler, `await view.controller.initializeAudioContext()` before `start()`. For single-phrase pages, track `onConversationState` (`playing` → `idle`) and call `view.controller.close()` when playback ends so billing stops.

- In LiveKit Web, pass `{ drivingServiceMode: DrivingServiceMode.rtc }` to `AvatarSDK.initialize(appId, config)` and `await player.connect(session)` before `startPublishing()` or `publishAudio(track)`.

## Credential ownership

The [Glossary](https://docs.spatius.ai/concepts/glossary) maps Studio terms to client and server roles and published field names. Use [Credentials](https://docs.spatius.ai/credentials) for Studio setup, provider console steps, and environment variable names. For LiveKit, prefer the starter’s CLI setup to configure both server processes. For Agora demos, use the published agent’s `pipeline_id` from its embed example as `AGORA_PIPELINE_ID`.

| Value | Where to use it |
| --- | --- |
| Spatius App ID and Avatar ID | Client-safe identifiers used to initialize AvatarKit and load the chosen Avatar. |
| Spatius API Key | Backend or worker only. For the Spatius API, pair `X-App-ID` and `X-API-Key` from the same app. For Direct Mode, the backend uses its key to mint a short-lived Session Token. Rotate an exposed key. |
| Spatius Session Token | Give it only to the Direct Mode client, before starting its connection. A token endpoint only issues tokens. |
| RTC provider credentials | Sign room or channel tokens on the backend. Return only the client-scoped credential and connection details. Keep LiveKit signing keys and the Agora App Certificate out of the client. |

## Runtime rules for Avatar integrations

- Use `DrivingServiceMode.direct` for Direct Mode and `DrivingServiceMode.rtc` for the two RTC integrations. RTC clients never need a Spatius Session Token or a client-side Motion Server WebSocket. Never feed audio or motion data into AvatarKit yourself while the RTC Adapter is active.

- On Web, wait for `AvatarView.onFirstRendering` before constructing or connecting `AvatarPlayer`. For LiveKit, check `RTCRtpScriptTransform` first. When a host owns the room, attach before joining and let the host manage microphone and remote audio. Read speaking state from the player.

- Connect the LiveKit worker to the room before starting `AvatarSession`, then start `AgentSession` once. Avoid a second audio output for the same speech.

- `@spatius/avatarkit-rtc` is the Web SDK RTC transport adapter. On native iOS and Android the RTC packages expose `RTCProvider` and bundle `AgoraProvider`. They also support Direct Mode through the core SDKs. Do not assume a bundled native LiveKit provider.

- For Direct Mode, follow the documented audio format and pacing. Do not assume automatic resampling.

- Supported regions are `us-west`, `ap-northeast`, and `cn-beijing`. AvatarKit and the current LiveKit plugin select a region automatically. For a fixed region use the documented `SPATIUS_REGION` setting. Mint Direct Mode tokens for the client's region. Leave endpoint override variables unset in normal setup.

- Use exact published names, wire fields, and SDK methods. Check the [capability matrix](https://docs.spatius.ai/reference/sdk-capabilities.md) and the relevant platform reference.

For REST fields fetch the endpoint's single-page Markdown or the [Avatar](https://docs.spatius.ai/openapi/avatar-open-api.json) or [Video](https://docs.spatius.ai/openapi/video-open-api.json) OpenAPI JSON. The full-site text can omit field details.

Before deployment, follow the [production checklist](https://docs.spatius.ai/production/checklist). For template prompts and the docs MCP endpoint, read [Build with AI](https://docs.spatius.ai/resources/build-with-ai.md).

## Common gotchas (Spectrum & Prism)

- **Spectrum is RTC Mode only (and not `create-spatius-app@0.1.7`):** never wire Spectrum Avatars to Direct Mode or the `0.1.7` Prism starter. Direct Mode and `0.1.7` apply to Prism only.
- **Spectrum LiveKit plugin preview install (before upstream release):** PyPI `livekit-plugins-spatius` (`1.9.6` / `2.0.0b3`) supports Prism only, and npm `@livekit/agents-plugin-spatius` is not yet published. Before upstream PRs merge, install Spectrum LiveKit plugins from the public preview branches in `/livekit-agents/server.md#install`.
- **Forward-compatible `canUpdateOwnMetadata: true` on LiveKit viewer tokens:** published `@spatius/avatarkit-rtc@2.0.0-alpha.3` does **not** currently enforce this grant or emit the five protocol negotiation error codes (`LIVEKIT_METADATA_PERMISSION_REQUIRED`, etc.), and no fixed enforcement rollout date is promised. Granting `canUpdateOwnMetadata: true` now is safe and keeps your token server forward-compatible if automatic `spatius.rx_protocols` negotiation rolls out later.
- **Mixing `1.x` and `@alpha` Web packages (and hand-edited `package.json` dist-tags):** always install `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) and `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3`) together for Spectrum—never combine `@alpha` with `1.x`. If you edit `package.json` manually instead of running `npm install @spatius/avatarkit@alpha`, write `"alpha"` (or exact pinned versions like `"2.0.0-alpha.4"` / `"2.0.0-alpha.3"`), **never** `"@alpha"` (npm rejects `"@alpha"`).
- **WebGPU, WebGL2 fallback, and embedded WASM on Spectrum:** **WebGPU** over HTTPS or `localhost` is recommended (verified for best performance); `@spatius/avatarkit@2.0.0-alpha.4+` also includes a built-in **WebGL2 fallback** backend (performance parity with WebGPU is not guaranteed). Renderer WASM is embedded inside the `@alpha` package—register `avatarkitVitePlugin()` from the installed `@alpha` package and do not manually copy two separate renderer `.wasm` files.
- **Stale event names and `emotion-changed` object payload on Spectrum:** use `player.on('emotion-changed', (change) => ...)` instead of Prism `1.x` `conversation-state-changed` or `conversationState`. The callback argument `change` is an **object** `{ state, emotion, reqId, conversationId }` (not a plain string)—read `change.state` and `change.emotion` rather than `String(change)` (which displays `[object Object]`).
- **Five official emotions & exact runtime strings:** product/UI names are Neutral, Happy, Sad, Angry, and Surprised, while current Spectrum Avatars return exact runtime API strings **`neutral`, `happy`, `sad`, `anger`, and `surprise`**. Always read `avatar.available_emotions` / `avatar.availableEmotions` as the single source of truth—never hardcode `angry` or `surprised` (strict validation throws `Unsupported emotion`), and never invent extra labels or promise mid-sentence emotion changes.
- **Spectrum model flag, `expression_tool()` order, and Python `prewarm` pickling:** instantiate `AvatarSession(model="spectrum")` (`{ model: 'spectrum' }` in Node.js), and call `avatar.expression_tool()` / `avatar.expressionTool()` **after** `await avatar.start(...)` so the tool receives the Avatar's actual supported labels. When using `spatius.prewarm(proc, model="spectrum")` in Python, wrap it in a module top-level named function (`def prewarm(proc): spatius.prewarm(proc, model="spectrum")`) and pass `AgentServer(setup_fnc=prewarm)`—never pass a `lambda`, which crashes macOS multiprocessing (`spawn`) during `pickle`.
- **Python LiveKit viewer token (`with_room_config`, `VideoGrants`, `timedelta`) & linking the Node.js preview plugin:** when minting LiveKit viewer tokens in Python (`livekit.api.AccessToken`), use `VideoGrants` (plural), pass `datetime.timedelta(minutes=10)` to `with_ttl(...)` (Node.js `livekit-server-sdk` accepts `'10m'`), and attach room dispatch via the fluent method `token = token.with_room_config(RoomConfiguration(agents=[RoomAgentDispatch(agent_name=...)]))`—**never** copy the Node.js property-assignment style (`token.room_config = ...`), because the Python SDK does not raise an error and silently drops `roomConfig` so the worker never receives a dispatch job. After building the Node.js preview monorepo (`spatius-ai/livekit-agents-js@feat/spatius-avatar`), link the built plugin into your app via a local path such as `pnpm add <path-to-livekit-agents-js>/plugins/spatius` (or a `workspace:` / `file:` dependency).
- **Persona ID vs Avatar ID:** `psn_...` identifies a hosted Persona configuration; never pass it as `SPATIUS_AVATAR_ID` or Video API `avatarId` (UUID).
- **Persona generation lock and listening scope:** first Publish locks a Persona to Prism or Spectrum; listening animations respond to visitor voice speech start/end, not text input.

## Verification checklist

- [ ] API keys, LiveKit signing secrets, and Agora App Certificates stay server-side only; local token endpoints bind to `127.0.0.1`.
- [ ] For Hosted Persona embeds: `allow="microphone; autoplay"` is present, host is HTTPS or `localhost`, exact Origin is listed under Allowed websites, and no AvatarKit/`postMessage`/Persona SDK code is added.
- [ ] For Spectrum Web clients: `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) and `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3`) are installed together, browser uses WebGPU (recommended) or built-in WebGL2 fallback, viewer LiveKit token grants `canUpdateOwnMetadata: true`, and `emotion-changed` (`change.state` / `change.emotion`) + `error` callbacks are wired.
- [ ] For LiveKit workers: `await ctx.connect()` runs before `await avatar.start(...)`, agent direct room audio is disabled (`audio_output=False` / `audioEnabled: false`), and for Spectrum `model="spectrum"` is passed with `expression_tool()` registered after `avatar.start()`.
- [ ] For Prism `1.x` Web apps: `onFirstRendering` completes before creating/connecting `AvatarPlayer`, and `.wasm` assets serve with HTTP `200` and `Content-Type: application/wasm`.
- [ ] For Direct Mode (Prism only): `initializeAudioContext()` runs inside a user click before `start()`, and `controller.close()` runs after playback ends so wall-clock billing stops.

For a failed checkpoint, start with [Troubleshoot by symptom](https://docs.spatius.ai/resources/troubleshooting.md).
