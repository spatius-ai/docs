/**
 * Page-scoped AI implementation notes injected ONLY into generated single-page
 * `.md` mirrors (never rendered in human-facing HTML).
 *
 * This decouples human readability (clean, scannable prose on overview & guide
 * pages) from zero-context AI coding safety (exact runtime edge cases even when
 * an agent skips `/llms.txt` and reads a single `.md` page directly).
 */

export const AI_PAGE_NOTES = {
  'getting-started': [
    'Bare UUID triage: Prism and Spectrum Avatar IDs share the same UUID format. If a user supplies only a UUID without stating its generation or route, NEVER silently default to `create-spatius-app@0.1.7`, Prism `1.x`, or Direct Mode—first confirm (1) Spectrum vs Prism and (2) Hosted Persona vs LiveKit/Agora voice agent vs Direct Mode.',
    'Error self-recovery (`AVATAR_VERSION_MISMATCH`): `"Please select a Prism avatar"` means the UUID is Spectrum (use LiveKit `model="spectrum"` + paired `@alpha` Web SDK); `"Please select a Spectrum avatar"` means the UUID is Prism (use stable `1.x` packages).',
    'Never pass a Hosted Persona ID (`psn_...`) as `SPATIUS_AVATAR_ID`.',
  ],
  'integrations/overview': [
    'Bare UUID triage: Prism and Spectrum share standard UUIDs. Confirm generation before choosing Spectrum (`@alpha` + LiveKit `model="spectrum"`, RTC Mode only) vs Prism (`1.x` GA, RTC or Direct Mode).',
    'Hosted Personas expose Share link and declarative `<iframe>` only (no public Persona JS SDK, floating widget script, or `postMessage` bridge).',
  ],
  'avatars/generations': [
    'Spectrum supports RTC Mode only (no Direct Mode, no `create-spatius-app@0.1.7`). Install `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) and `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3`) together—never mix `@alpha` with `1.x`.',
    'Browser runtime: WebGPU over HTTPS/`localhost` is recommended; `@spatius/avatarkit@2.0.0-alpha.4+` also includes a built-in WebGL2 fallback (performance parity with WebGPU is not guaranteed).',
    'Emotions: UI names are Neutral, Happy, Sad, Angry, Surprised, while current Spectrum runtime strings are `neutral`, `happy`, `sad`, `anger`, `surprise`. Always read `avatar.available_emotions` / `avatar.availableEmotions` as single source of truth; never hardcode `angry` or `surprised`.',
  ],
  'livekit-agents/quickstart': [
    'Spectrum vs Prism split: `create-spatius-app@0.1.7` pins Prism `1.x` packages and supports Prism Avatar IDs ONLY. For Spectrum Avatar IDs, use the Spectrum tab (preview plugin branch + `model="spectrum"` + Web `@alpha` packages).',
    'LiveKit Cloud does not host a default `spatius-agent` worker—always run your own Python/Node worker process alongside the token server.',
    'Audio quality, latency & emotions: wire `silero.VAD.load()`, `noise_cancellation.BVC()` in `room_io.RoomOptions`, language-appropriate STT/TTS, nearby `SPATIUS_REGION`, and explicit system instructions to call `set_reply_expression` before every reply (or call `avatar.set_reply_expression(...)` programmatically to skip the extra LLM tool-call roundtrip).',
    'Prism `0.1.7` CLI gotcha: `--package-manager npm` requires `npm 11+` (Node 22 often ships with `npm 10`). Upgrade npm (`npm install -g npm@11`), pass `pnpm`/`bun`, or use the minimal Inference worker + Web client instead of copying raw templates (their scripts invoke `pnpm`). Use `npm install` rather than `npm ci`, and `uv sync --directory agent --frozen --extra dev`.',
  ],
  'livekit-agents/server': [
    'Plugin availability: PyPI `livekit-plugins-spatius` (`1.9.6` / `2.0.0b3`) supports Prism only; npm `@livekit/agents-plugin-spatius` is pending upstream publish. For Spectrum today, install from the public preview branches shown in `#install`.',
    'Python `livekit.api.AccessToken` gotcha: use `VideoGrants` (plural), `datetime.timedelta(minutes=10)` for `with_ttl(...)`, and fluent `token = token.with_room_config(RoomConfiguration(agents=[RoomAgentDispatch(agent_name=...)]))`. NEVER assign `token.room_config = ...`—Python silently drops it and the worker receives no dispatch.',
    'Python `spatius.prewarm` gotcha: always wrap in a module top-level named `def prewarm(proc): ...` function—never pass a `lambda`, which fails macOS `spawn` multiprocessing pickling.',
    'Spectrum runtime emotion strings: always treat `avatar.available_emotions` / `avatar.availableEmotions` (`neutral`, `happy`, `sad`, `anger`, `surprise`) as the single source of truth; never hardcode `angry` or `surprised`. Register `avatar.expression_tool()` strictly AFTER `await avatar.start(...)`.',
    'Node.js preview plugin: after building `spatius-ai/livekit-agents-js@feat/spatius-avatar`, link locally via `pnpm add /path/to/livekit-agents-js/plugins/spatius` (do not run `npm install github:...` because of `workspace:*` deps).',
  ],
  'livekit-agents/client': [
    'Spectrum Web client requires paired `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) and `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3`); never mix `@alpha` with `1.x`. In hand-edited `package.json`, write `"alpha"` (never `"@alpha"`).',
    'WebGPU over HTTPS/`localhost` is recommended; `@spatius/avatarkit@2.0.0-alpha.4+` includes a built-in WebGL2 fallback (performance parity not guaranteed). WASM is embedded in `@alpha`—register `avatarkitVitePlugin()` from `@spatius/avatarkit/vite` and do not manually copy two separate renderer `.wasm` files.',
    'Spectrum `emotion-changed` callback receives an object `{ state, emotion, reqId, conversationId }` (not a string)—read `change.state` and `change.emotion` rather than `String(change)`.',
    'On both Spectrum and Prism: pass `{ drivingServiceMode: DrivingServiceMode.rtc }` to `AvatarSDK.initialize`, wait for `onFirstRendering` before constructing `AvatarPlayer`, and `await player.connect(session)` before calling `startPublishing()`.',
  ],
  'sdk-reference/web-sdk/spectrum': [
    'Published `@spatius/avatarkit-rtc@2.0.0-alpha.3` does NOT currently enforce `canUpdateOwnMetadata: true` or emit the five protocol negotiation error codes (`LIVEKIT_METADATA_PERMISSION_REQUIRED`, etc.), and no fixed enforcement date is promised. Granting `canUpdateOwnMetadata: true` now is safe and forward-compatible.',
    'If hand-editing `package.json`, use dist-tag `"alpha"` (never `"@alpha"`). Always read `{ state, emotion, reqId, conversationId }` properties on `emotion-changed` (never `String(change)`).',
  ],
  'persona/emotions-and-listening': [
    'UI display names are Neutral, Happy, Sad, Angry, Surprised; exact runtime API strings returned by current Spectrum Avatars are `neutral`, `happy`, `sad`, `anger`, `surprise`. SDK validation is strict without aliasing—always check `avatar.available_emotions` / `avatar.availableEmotions`.',
  ],
  'direct-mode/quickstart': [
    'Direct Mode is Prism ONLY—never wire a Spectrum Avatar ID to Direct Mode.',
    'Web billing & autoplay rules: disable the Play button until `onFirstRendering`, `await view.controller.initializeAudioContext()` before `start()` inside a user click handler, reuse the 1-hour regional Session Token, and call `view.controller.close()` on `playing -> idle` for single-phrase pages so wall-clock billing stops.',
  ],
  'agora-convoai/overview': [
    'Spectrum over Agora RTC works today on Web (`@spatius/avatarkit@alpha` + `@spatius/avatarkit-rtc@alpha` `AgoraProvider`) paired with `spatius-ai/ten-framework@feat/spatius-sdk-1-2` (`"model": "spectrum"`) or `spatius>=1.2.1` `AgoraTransportConfig`. Managed Agora Convo AI (`vendor: "spatius"`) and native iOS/Android remain Prism only.',
  ],
  'agora-convoai/client': [
    'For Spectrum on Agora Web, install paired `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) + `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3`) + `agora-rtc-sdk-ng`, register `avatarkitVitePlugin()`, wait for `onFirstRendering`, subscribe to `emotion-changed` (`change.state`, `change.emotion`), and wrap `connect`/`startPublishing` in `try/catch` cleanup. `AgoraProvider` automatically enables `ENABLE_VIDEO_SEI` and `ENABLE_FULL_LINK_AV_SYNC`. Native iOS and Android are Prism only.',
  ],
  'agora-convoai/ten-extension': [
    'For Spectrum in TEN Framework, clone `spatius-ai/ten-framework@feat/spatius-sdk-1-2`, set `"spectrum_controls": true` and `"params.model": "spectrum"` (see example graph `spatius_spectrum_vad`). For custom Python backends without TEN, construct `session = spatius.new_spectrum_session(avatar_id=..., app_id=..., api_key=..., transport=spatius.AgoraTransportConfig(channel_name, token, uid))` (synchronous), call `await session.init()` and `await session.start()`, then `await session.begin_reply(emotion)` before `await session.send_audio(pcm, end=...)`.',
  ],
};
