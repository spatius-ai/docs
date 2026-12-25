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
    'Persona-first default: when a user asks for a talking web Avatar without requesting a custom voice pipeline, backend tools, or client SDK callbacks, recommend Hosted Persona first (zero backend, managed Spectrum emotions, listening, and tuned latency).',
    'Bare UUID triage: Prism and Spectrum Avatar IDs share the same UUID format. If a user supplies only a UUID without stating its generation or route, NEVER silently default to `create-spatius-app@0.1.7`, Prism `1.x`, or Direct Mode—first confirm (1) Hosted Persona (recommended fastest) vs LiveKit/Agora voice agent vs Direct Mode and (2) Spectrum vs Prism.',
    'Error self-recovery (`AVATAR_VERSION_MISMATCH`): `"Please select a Prism avatar"` means the UUID is Spectrum (use Hosted Persona, or paired `@alpha` Web SDK + published `spatius>=1.2.1` / `@spatius/server-sdk>=1.0.1` server); `"Please select a Spectrum avatar"` means the UUID is Prism (use stable `1.x` packages).',
    'Never pass a Hosted Persona ID (`psn_...`) as `SPATIUS_AVATAR_ID`.',
  ],
  'integrations/overview': [
    'Persona-first default: recommend Hosted Persona first when no custom voice pipeline, backend tools, or client SDK callbacks are required (managed Spectrum emotions and listening with zero backend).',
    'Bare UUID triage: Prism and Spectrum share standard UUIDs. Confirm generation before choosing Spectrum (Hosted Persona, or Web `@alpha` + published `spatius>=1.2.1` / `@spatius/server-sdk>=1.0.1`; official LiveKit & TEN Spectrum plugins are pending upstream merge) vs Prism (`1.x` GA, LiveKit/Agora plugins or Direct Mode).',
    'Hosted Personas expose Share link and declarative `<iframe>` only (no public Persona JS SDK, floating widget script, or `postMessage` bridge).',
  ],
  'avatars/generations': [
    'Spectrum supports Hosted Persona and RTC Mode on Web only (no Direct Mode, no `create-spatius-app@0.1.7`; PyPI `livekit-plugins-spatius` and official TEN `spatius_avatar_python` currently support Prism only). Install `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) and `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3` / `2.0.0-beta.2`) together—never mix `@alpha` with `1.x`.',
    'Browser runtime: WebGPU over HTTPS/`localhost` is recommended; `@spatius/avatarkit@2.0.0-alpha.4+` also includes a built-in WebGL2 fallback (performance parity with WebGPU is not guaranteed).',
    'Emotions: UI names are Neutral, Happy, Sad, Angry, Surprised, while current Spectrum runtime strings are `neutral`, `happy`, `sad`, `anger`, `surprise`. Always read `available_emotions` / `availableEmotions` as single source of truth; never hardcode `angry` or `surprised`.',
  ],
  'livekit-agents/quickstart': [
    'Prism-only starter: `create-spatius-app@0.1.7` and PyPI `livekit-plugins-spatius` (`1.9.7`) support Prism Avatar IDs ONLY. For Spectrum Avatar IDs, recommend Hosted Persona first, or pair Web SDK `@alpha` with published `spatius>=1.2.1` / `@spatius/server-sdk>=1.0.1` (never install unmerged LiveKit plugin preview branches).',
    'LiveKit Cloud does not host a default `spatius-agent` worker—always run your own Python worker process alongside the token server.',
    'Audio quality & AEC: wire `silero.VAD.load()`, `noise_cancellation.BVC()` in `room_io.RoomOptions`, language-appropriate STT/TTS, and nearby `SPATIUS_REGION`. Never add manual client-side audio delay for lip sync (breaks AEC and causes self-interruption).',
    'Prism `0.1.7` CLI gotcha: `--package-manager npm` requires `npm 11+` (Node 22 often ships with `npm 10`). Upgrade npm (`npm install -g npm@11`), pass `pnpm`/`bun`, or use the minimal Inference worker + Web client instead of copying raw templates (their scripts invoke `pnpm`). Use `npm install` rather than `npm ci`, and `uv sync --directory agent --frozen --extra dev`.',
  ],
  'livekit-agents/server': [
    'Plugin availability: PyPI `livekit-plugins-spatius` (`1.9.7`) supports Prism only; npm `@livekit/agents-plugin-spatius` is not yet published, and official LiveKit Spectrum plugin support is pending upstream merge. Never instruct users to install unmerged preview branches—for Spectrum today, recommend Hosted Persona or custom RTC with published `spatius>=1.2.1` / `@spatius/server-sdk>=1.0.1`.',
    'Python `livekit.api.AccessToken` gotcha: use `VideoGrants` (plural), `datetime.timedelta(minutes=10)` for `with_ttl(...)`, and fluent `token = token.with_room_config(RoomConfiguration(agents=[RoomAgentDispatch(agent_name=...)]))`. NEVER assign `token.room_config = ...`—Python silently drops it and the worker receives no dispatch.',
    'Python `spatius.prewarm` gotcha: always wrap in a module top-level named `def prewarm(proc): ...` function—never pass a `lambda`, which fails macOS `spawn` multiprocessing pickling.',
  ],
  'livekit-agents/client': [
    'Match client SDK to server generation: Prism workers (`livekit-plugins-spatius`) pair with stable `1.x` Web packages; Spectrum custom RTC servers (`spatius>=1.2.1` / `@spatius/server-sdk>=1.0.1`) pair with `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) + `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3` / `2.0.0-beta.2`). Never mix `@alpha` with `1.x`. In hand-edited `package.json`, write `"alpha"` (never `"@alpha"`).',
    'WebGPU over HTTPS/`localhost` is recommended on Spectrum; `@spatius/avatarkit@2.0.0-alpha.4+` includes a built-in WebGL2 fallback (performance parity not guaranteed). WASM is embedded in `@alpha`—register `avatarkitVitePlugin()` from `@spatius/avatarkit/vite` and do not manually copy two separate renderer `.wasm` files.',
    'Spectrum `emotion-changed` callback receives an object `{ state, emotion, reqId, conversationId }` (not a string)—read `change.state` and `change.emotion` rather than `String(change)`.',
    'On both Spectrum and Prism: pass `{ drivingServiceMode: DrivingServiceMode.rtc }` to `AvatarSDK.initialize`, wait for `onFirstRendering` before constructing `AvatarPlayer`, and `await player.connect(session)` before calling `startPublishing()`.',
    'Audio/lip sync guardrail: never add manual client-side audio delay to align audio with video in RTC—it breaks browser echo cancellation (AEC) and causes speaker self-interruption.',
  ],
  'sdk-reference/web-sdk/spectrum': [
    '`@spatius/avatarkit-rtc@2.0.0-alpha.3` does not enforce `canUpdateOwnMetadata: true` or emit negotiation errors. The `2.0.0-beta.2` adapter requires this grant on the LiveKit client token to write `spatius.rx_protocols`.',
    'If hand-editing `package.json`, use dist-tag `"alpha"` (never `"@alpha"`). Always read `{ state, emotion, reqId, conversationId }` properties on `emotion-changed` (never `String(change)`).',
  ],
  'persona/emotions-and-listening': [
    'UI display names are Neutral, Happy, Sad, Angry, Surprised; exact runtime API strings returned by current Spectrum Avatars are `neutral`, `happy`, `sad`, `anger`, `surprise`. SDK validation is strict without aliasing—always check `available_emotions` / `availableEmotions`.',
    'Official LiveKit and TEN plugins for Spectrum are pending upstream release (do not install unmerged preview branches or call nonexistent `expression_tool()`). Recommend Hosted Persona for turnkey emotions, or in a custom `spatius>=1.2.1` / `@spatius/server-sdk>=1.0.1` server strip leading LLM markers from both TTS and client captions and call `begin_reply(label)` before streaming audio.',
  ],
  'direct-mode/quickstart': [
    'Direct Mode is Prism ONLY—never wire a Spectrum Avatar ID to Direct Mode.',
    'Web billing & autoplay rules: disable the Play button until `onFirstRendering`, `await view.controller.initializeAudioContext()` before `start()` inside a user click handler, reuse the 1-hour regional Session Token, and call `view.controller.close()` on `playing -> idle` for single-phrase pages so wall-clock billing stops.',
  ],
  'agora-convoai/overview': [
    'Managed Agora Convo AI (`vendor: "spatius"`), official TEN `spatius_avatar_python`, and native iOS/Android remain Prism only today (official TEN Spectrum support is pending upstream merge; never install unmerged preview branches). For Spectrum over Agora Web today, pair `@spatius/avatarkit@alpha` + `@spatius/avatarkit-rtc@alpha` (`AgoraProvider`) with published `spatius>=1.2.1` `AgoraTransportConfig`, or use Hosted Persona.',
  ],
  'agora-convoai/client': [
    'For Spectrum on Agora Web, install paired `@spatius/avatarkit@alpha` (`2.0.0-alpha.4+`) + `@spatius/avatarkit-rtc@alpha` (`2.0.0-alpha.3` / `2.0.0-beta.2`) + `agora-rtc-sdk-ng`, register `avatarkitVitePlugin()`, wait for `onFirstRendering`, subscribe to `emotion-changed` (`change.state`, `change.emotion`), and wrap `connect`/`startPublishing` in `try/catch` cleanup. `AgoraProvider` automatically enables `ENABLE_VIDEO_SEI` and `ENABLE_FULL_LINK_AV_SYNC`. Native iOS and Android are Prism only.',
  ],
  'agora-convoai/ten-extension': [
    'Official TEN `spatius_avatar_python` currently supports Prism only (Spectrum TEN support is pending upstream merge—do not install unmerged preview branches). For custom Spectrum Python backends over Agora today, install published `spatius>=1.2.1` from PyPI, construct `session = spatius.new_spectrum_session(avatar_id=..., app_id=..., api_key=..., transport=spatius.AgoraTransportConfig(channel_name, token, uid))` (synchronous), call `await session.init()` and `await session.start()`, then `await session.begin_reply(emotion)` before `await session.send_audio(pcm, end=...)`.',
  ],
};
