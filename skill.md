---
name: Spatius
description: Choose and verify a Spatius realtime Avatar integration, scaffold a Web app, or use the Spatius API for Avatar creation and asynchronous MP4 generation.
metadata:
  mintlify-proj: spatius
  version: "1.7"
---

# Build with Spatius

For a live conversation, the application or voice platform handles ASR, LLM, TTS, turns, and interruption policy. Motion Server receives the Avatar's speech audio and returns **motion data**. AvatarKit downloads the avatar assets, renders the Avatar on the client, and plays the reply in sync. For a downloadable recording, the **Video API** accepts an Avatar ID and audio URL and generates an MP4 asynchronously.

## Choose one path and check the result

Follow the [realtime path selector](https://docs.spatius.ai/integrations/overview.md). Choose a path holds templates, examples, and the shared checklist. Direct, LiveKit, and Agora each have their own menu. For the existing-agent routes, first hear the agent answer a question without an Avatar. If you need to build the voice agent, use the LiveKit starter.

| Task | Start here | Success looks like | Common error and correction |
| --- | --- | --- | --- |
| Direct: your app supplies speech | [Issue the regional token](https://docs.spatius.ai/direct-mode/session-token.md), [prepare PCM](https://docs.spatius.ai/concepts/audio.md), then [connect the client](https://docs.spatius.ai/direct-mode/client.md). Web requires the Vite plugin or Next.js wrapper. | First frame, connected controller, audible phrase, matching lips. | On Web verify the separate WASM asset returns `200` and `application/wasm`, then initialize audio in a click handler. |
| LiveKit: existing agent | [Test the worker](https://docs.spatius.ai/livekit-agents/overview.md), [sign and dispatch](https://docs.spatius.ai/livekit-agents/server.md), then [connect Web](https://docs.spatius.ai/livekit-agents/client.md). | The worker handles a job in the participant's room. You hear its answer and see the mouth move in the app. | A named worker needs explicit dispatch. Use `RoomAgentDispatch` on the first participant's token for a new room, or the dispatch API. Configure Web WASM and verify `200` and `application/wasm`. |
| LiveKit: no voice agent yet | Follow the [pinned Web starter](https://docs.spatius.ai/quickstarts/first-conversation). Keep its token service, named worker, and Vite WASM plugin together. | A browser question gets a spoken, synchronized answer in a fresh room. | For 0.1.6 use `npm install`; `npm ci` can fail with `EUSAGE`. Keep the explicit named dispatch. Verify the WASM response is `200` with `application/wasm`. |
| Agora: existing voice agent | [Test the agent](https://docs.spatius.ai/agora-convoai/overview.md), choose Convo AI or TEN on the server, then [connect the client](https://docs.spatius.ai/agora-convoai/client.md). Configure Web WASM before loading. | Client, agent, and Avatar publisher join the same channel with distinct UIDs. One reply plays in sync. | Match the TTS rate and publish the microphone. On Web verify a separate WASM request with `200` and `application/wasm`. |
| Embed an existing experience | Choose a [template](https://docs.spatius.ai/resources/templates.md) and follow its own setup and embed instructions. | A question on the host page gets a spoken answer from the visible Avatar. | Use the selected template's own API origin and assets. |
| Create a Custom Avatar | Follow [Studio or private beta API creation](https://docs.spatius.ai/custom-avatar.md). | The completed Avatar ID loads in the chosen route. | For the API, poll the submission's `jobId` for `avatarId`. |
| Video: render an MP4 | Check [video preparation](https://docs.spatius.ai/video/overview.md) and follow [generation and download](https://docs.spatius.ai/api-reference/video-generation.md). | The job succeeds and the downloaded MP4 plays. | Python `urllib` can get `403` with code `1010` using its default User-Agent. Set an application User-Agent when calling the Video API. |
| Manage Studio resources from a terminal | The [Spatius CLI (Beta)](https://github.com/spatius-ai/spatius-cli) can manage apps, browse Avatars, and submit jobs for enrolled accounts. | The requested resource appears in the CLI output, or a submitted job reaches its terminal state. | Assuming that CLI installation grants API access. Check account enrollment for the operation. |

Use Start for shared credentials, pricing, and AI setup. Use Maintain for [errors and support](https://docs.spatius.ai/resources/errors-and-support.md) and version changes. Use Reference for exact SDK signatures, HTTP fields, the support matrix, and glossary.

For the four example scenes, open [Scenario demos](https://docs.spatius.ai/resources/scenario-demos). Use that project’s own backend. Its iOS and Android demos use Agora Convo AI Integration.

## Credential ownership

The [Glossary](https://docs.spatius.ai/concepts/glossary) maps Studio terms to client and server roles and published field names. Use [Credentials](https://docs.spatius.ai/credentials) for Studio setup, provider console steps, and environment variable names. For LiveKit, prefer the starter’s CLI setup to configure both server processes. For Agora demos, use the published agent’s `pipeline_id` from its embed example as `AGORA_PIPELINE_ID`.

| Value | Where to use it |
| --- | --- |
| Spatius App ID and Avatar ID | Client-safe identifiers used to initialize AvatarKit and load the chosen Avatar. |
| Spatius API Key | Backend or worker only. For the Spatius API, pair `X-App-ID` and `X-API-Key` from the same app. For Direct Mode, the backend uses its key to mint a short-lived Session Token. Rotate an exposed key. |
| Spatius Session Token | Give it only to the Direct Mode client, before starting its connection. A token endpoint only issues tokens. |
| RTC provider credentials | Sign room or channel tokens on the backend. Return only the client-scoped credential and connection details. Keep LiveKit signing keys and the Agora App Certificate out of the client. |

## Runtime rules

- Use `DrivingServiceMode.direct` for Direct Mode and `DrivingServiceMode.rtc` for the two RTC integrations. RTC clients never need a Spatius Session Token or a client-side Motion Server WebSocket. Never feed audio or motion data into AvatarKit yourself while the RTC Adapter is active.
- On Web, wait for `AvatarView.onFirstRendering` before constructing or connecting `AvatarPlayer`. For LiveKit, check `RTCRtpScriptTransform` first. When a host owns the room, attach before joining and let the host manage microphone and remote audio. Read speaking state from the player.
- Connect the LiveKit worker to the room before starting `AvatarSession`, then start `AgentSession` once. Avoid a second audio output for the same speech.
- `@spatius/avatarkit-rtc` is the Web SDK RTC transport adapter. On native iOS and Android the RTC packages expose `RTCProvider` and bundle `AgoraProvider`. They also support Direct Mode through the core SDKs. Do not assume a bundled native LiveKit provider.
- For Direct Mode, follow the documented [audio format and pacing](https://docs.spatius.ai/concepts/audio.md). Do not assume automatic resampling.
- Supported regions are `us-west`, `ap-northeast`, and `cn-beijing`. AvatarKit and the current LiveKit plugin select a region automatically. For a fixed region use the documented `SPATIUS_REGION` setting. Mint Direct Mode tokens for the client's region. Leave endpoint override variables unset in normal setup.
- Use exact published names, wire fields, and SDK methods. Check the [capability matrix](https://docs.spatius.ai/reference/sdk-capabilities.md) and the relevant platform reference. For REST fields fetch the endpoint's single-page Markdown or the [Avatar](https://docs.spatius.ai/openapi/avatar-open-api.json) or [Video](https://docs.spatius.ai/openapi/video-open-api.json) OpenAPI JSON. The full-site text can omit field details.

Before deployment, follow the [production checklist](https://docs.spatius.ai/production/checklist). For template prompts and the docs MCP endpoint, read [Build with AI](https://docs.spatius.ai/resources/build-with-ai.md). For a failed checkpoint, start with [Troubleshoot by symptom](https://docs.spatius.ai/resources/troubleshooting.md).
