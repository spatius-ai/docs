---
name: Spatius
description: Choose and verify a Spatius realtime Avatar integration, scaffold a Web app, or use the Spatius API for Avatar creation and asynchronous MP4 generation.
metadata:
  mintlify-proj: spatius
  version: "1.6"
---

# Build with Spatius

For a live conversation, the application or voice platform handles ASR, LLM, TTS, turns, and interruption policy. Motion Server receives the Avatar's speech audio and returns **motion data**. AvatarKit downloads the avatar assets, renders the Avatar on the client, and plays the reply in sync. For a downloadable recording, the **Video API** accepts an Avatar ID and audio URL and generates an MP4 asynchronously.

## Choose one path and check the result

| Task | Start here | Success looks like | Common error and correction |
| --- | --- | --- | --- |
| New Web voice app (default) | Follow the [first Web conversation](https://docs.spatius.ai/quickstarts/first-conversation) from an empty directory. Use its pinned `create-spatius-app` release and LiveKit starter. | The worker receives a job for the browser's room. The user hears an answer and sees matching mouth movements. | Combining the scaffold with a different demo's token service, worker, or ports. Use the generated project's own commands and locks. |
| Embed an existing experience | Choose one of the [nine templates](https://docs.spatius.ai/resources/templates.md) and follow its README for deployment and embedding. | A question on the host page gets a spoken answer from the visible Avatar. | Copying a widget snippet from another template. Use the chosen template's own asset and API origin rules. |
| Add an Avatar to an existing LiveKit worker | Read [agent setup](https://docs.spatius.ai/livekit-agents/server.md) then [Web client](https://docs.spatius.ai/livekit-agents/client.md). Use `livekit-plugins-spatius` and the Web RTC Adapter. | The dispatched worker and the participant join the same room. The Avatar responds in the app. | A black frame in Agent Console or Playground. Verify playback in the AvatarKit client. |
| Use Agora Convo AI Integration | Choose [Agora Convo AI](https://docs.spatius.ai/agora-convoai/convo-ai-agent.md) or [TEN Framework](https://docs.spatius.ai/agora-convoai/ten-extension.md), then [connect the client](https://docs.spatius.ai/agora-convoai/client.md). | The client, agent, and avatar publisher join the same channel with distinct UIDs. A reply is audible and visible. | An Avatar joins but stays silent. Match the agent's TTS output rate to the configured avatar sample rate. |
| Play your own speech audio in real time | Follow [Direct Mode Integration](https://docs.spatius.ai/direct-mode/client.md) and the [Session Token flow](https://docs.spatius.ai/api-reference/auth.md). | After the first frame and connection, the Avatar plays the supplied speech in sync. | Sending microphone input or audio in a different format. Send the Avatar's reply in the format configured for the view. |
| Create a Custom Avatar | Follow [Spatius API authentication](https://docs.spatius.ai/api-reference/authentication.md) and [Avatar creation](https://docs.spatius.ai/api-reference/avatars/create-an-avatar.md). | The job reaches `succeeded` and returns an `avatarId` you can load. | Passing the submission's `jobId` to AvatarKit. Poll the job for its result. |
| Render an MP4 | Follow [video generation](https://docs.spatius.ai/api-reference/video-generation.md). Video access is enabled separately. | The job succeeds and its detail includes a working `videoUrl`. | Treating acceptance as a finished video. Poll the job before downloading the file. |
| Manage Studio resources from a terminal | The [Spatius CLI (Beta)](https://github.com/spatius-ai/spatius-cli) can manage apps, browse Avatars, and submit jobs for enrolled accounts. | The requested resource appears in the CLI output, or a submitted job reaches its terminal state. | Assuming that CLI installation grants API access. Check account enrollment for the operation. |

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
