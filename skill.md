---
name: spatius
description: Use when building real-time voice agents with Spatius and AvatarKit, integrating LiveKit Agents, Agora Convo AI or Direct Mode, using the Spatius MCP Server, creating an Avatar, generating a video, checking job status, or troubleshooting audio, rendering, authentication and connections. Also use it to discover public and custom Avatars, check available Credits or review subscription plans, limits and scheduled changes.
metadata:
  mintlify-proj: spatius
  version: "1.6"
---

# Spatius Skill

Install from the site root with `npx skills add https://docs.spatius.ai`.
Use `/skill.md` to read the file directly. Omit that path from the install command.

## Choose the task

Check the target platform, installed SDK versions, existing voice pipeline and RTC provider.
Ask only for missing details. Never ask the user to paste an API key into chat.

| Goal | Start here |
| --- | --- |
| Build a new React app with Cloudflare Workers | Use the official `npx create-spatius-app my-app` scaffold. Choose `--stack cloudflare-livekit` or `--stack cloudflare-agora`. Add `--dry-run` to preview the changes. |
| Try a complete scenario locally | Run [spatius-scenario-demo](https://github.com/spatius-ai/spatius-scenario-demo). Its backend has no authentication. Keep it local for testing. |
| Add a live Avatar to an existing app | Choose the integration below and install the SDK for the target platform. |
| Find public or custom Avatars for video | Browse public Prism presenters or check successful custom creations. Verify the model and Avatar ID before drafting. |
| Check available Credits or subscription details | Read the current balance for spendable Credits. Read the plan for monthly Credits, limits and scheduled changes. |
| Look up an Avatar, create an Avatar or video, or check a job now | Use the Spatius MCP Server. Get human approval before submitting a job. |
| Add Avatar creation or video generation to an app | Implement the asynchronous Avatar or Video API on the backend. |
| Look up documentation | Search the documentation MCP server or open the relevant guide below. |

For the scenario demo, follow the [Web](https://docs.spatius.ai/quickstarts/web-sdk.md),
[iOS](https://docs.spatius.ai/quickstarts/ios-sdk.md) or [Android](https://docs.spatius.ai/quickstarts/android-sdk.md) quickstart.
Web includes LiveKit and Agora. The native demos use Agora. See [demo projects](https://docs.spatius.ai/resources/demo-projects.md) for individual integrations.

## Choose a real-time integration

Motion Server converts the Avatar's speech audio into motion data.
AvatarKit loads avatar assets, renders the Avatar on the client and plays speech in sync with its motion.
The application or voice agent handles ASR, the LLM, TTS, turn-taking and interruptions.

| Existing setup | Recommended path |
| --- | --- |
| LiveKit Agents worker | LiveKit Agents Integration with the Python plugin. |
| Agora Convo AI or TEN Framework | Agora Convo AI Integration with Spatius as the avatar provider. |
| Custom ASR → LLM → TTS pipeline | Locate the TTS output first. For server-side TTS, prefer LiveKit Agents or Agora Convo AI to avoid relaying audio through the client. For client-side TTS, use Direct Mode. |
| Speech already reaches the client or the app needs a minimal client connection | Direct Mode Integration. The client sends speech directly to Motion Server. |
| Only need a token for Direct Mode | Implement the regional Session Token API call on the backend. |

If the client already receives a TTS stream from your server, follow the
[Direct Mode example](https://github.com/spatius-ai/spatius-integration-demo/tree/main/direct-mode).
Send TTS output to Motion Server. Route microphone input to ASR.

Read the [architecture](https://docs.spatius.ai/concepts/how-it-works.md) and
[compare integrations](https://docs.spatius.ai/integrations/overview.md) if the choice is unclear.

## Match the SDK to the platform

Check the [capability matrix](https://docs.spatius.ai/reference/sdk-capabilities.md) and the linked SDK reference for exact signatures.
Use the platform's spelling of `DrivingServiceMode`. Never use the deprecated `backend` or `BACKEND` values in new integrations.

| Platform and reference | Core package | Direct Mode | RTC mode | RTC adapter |
| --- | --- | --- | --- | --- |
| [Web (TypeScript)](https://docs.spatius.ai/sdk-reference/web-sdk/reference.md) | `@spatius/avatarkit` | `DrivingServiceMode.direct` | `DrivingServiceMode.rtc` | `@spatius/avatarkit-rtc` |
| [iOS (Swift)](https://docs.spatius.ai/sdk-reference/ios-sdk/api-reference.md) | `SpatiusAvatarKit` (CocoaPods) | `.direct` | `.rtc` | `AvatarKitRTC` |
| [Android (Kotlin)](https://docs.spatius.ai/sdk-reference/android-sdk/api-reference.md) | `ai.spatius:avatarkit` | `DrivingServiceMode.DIRECT` | `DrivingServiceMode.RTC` | `ai.spatius:avatarkit-rtc` |
| [Flutter (Dart)](https://docs.spatius.ai/sdk-reference/flutter-sdk/api-reference.md) | `spatius_avatarkit` | `DrivingServiceMode.direct` | No public RTC path | Do not generate RTC code. |

- Web uses only `@spatius/*` for Spatius packages. Configure the [WASM assets](https://docs.spatius.ai/sdk-reference/web-sdk/toolchain.md) before initialization.
  Wait for `avatarView.onFirstRendering` before you start the Direct Mode controller. For RTC, wait for the same event before you create or connect an `AvatarPlayer`.
- On iOS, use Swift Package Manager or add `https://github.com/spatius-ai/avatarkit-specs.git` alongside the CocoaPods CDN.
  The core Swift import remains `import AvatarKit`.
- On Android, declare Agora's SDK explicitly for Agora RTC. The [Agora client guide](https://docs.spatius.ai/agora-convoai/client.md) requires `io.agora.rtc:full-sdk:4.5.2` and excludes `4.6.x`.
- The [Web RTC adapter](https://docs.spatius.ai/sdk-reference/web-sdk/rtc-adapter.md) supports LiveKit and Agora.
  iOS and Android bundle `AgoraProvider`. Native LiveKit requires a custom `RTCProvider`.

## Credentials and regions

| Variable | Use |
| --- | --- |
| `SPATIUS_APP_ID` | Initialize AvatarKit. Pair this App ID with its own API key for MCP and REST. |
| `SPATIUS_AVATAR_ID` | Load the chosen Avatar. The LiveKit plugin can also take `avatar_id` directly. |
| `SPATIUS_API_KEY` | Inject into a trusted backend, worker or MCP client process only. |

The App ID and Avatar ID are safe for clients. Keep the API key out of app bundles, public environment variables, logs, prompts and tool arguments.
Rotate a leaked key immediately.

Use [Regions and endpoints](https://docs.spatius.ai/api-reference/regions.md) for `us-west`, `ap-northeast` and `cn-beijing`.
AvatarKit and the LiveKit plugin select a region automatically by default.

- For Direct Mode, issue each Session Token in the **same region** as the client. Pin the client region if the backend uses a fixed region.
  The Beijing Console host is `console.cn-beijing.spatialwalk.top`. Use the exact host from the table instead of constructing it.
- For the LiveKit plugin, set `SPATIUS_REGION` only to pin a region.
  Reserve `SPATIUS_CONSOLE_ENDPOINT` and `SPATIUS_INGRESS_ENDPOINT` for advanced overrides.
- For Agora Convo AI and TEN, set the `region` field in the provider or extension configuration.

## Direct Mode

Follow the [client guide](https://docs.spatius.ai/direct-mode/client.md) and [authentication flow](https://docs.spatius.ai/api-reference/auth.md).

1. On the backend, call `POST /v1/console/session-tokens` on the regional Console host over HTTPS.
   Authenticate with **only** `X-API-Key`. Send `expireAt` as an absolute Unix timestamp in seconds, with `now < expireAt < now + 86400`.
   Return the short-lived `sessionToken` to the client. This [token endpoint](https://docs.spatius.ai/api-reference/api-reference.md) only issues tokens.
2. Initialize AvatarKit in Direct Mode and set the Session Token. Load and mount the Avatar.
3. On Web, call `controller.initializeAudioContext()` inside a user gesture such as a click.
4. Once the view is ready, call `start()` and wait for the connection before sending speech.
5. Close the connection and release the view when done. Fetch a fresh token for a new session.

### Send speech without stalls

Follow the [audio guide](https://docs.spatius.ai/concepts/audio.md) for format, timing and interruption.

- Use mono 16-bit PCM (`s16le`). Decode compressed audio first unless the SDK explicitly supports that input.
- Set the sample rate on each `AvatarView` (Flutter uses `AvatarWidget`). Web defaults to 16000 Hz.
  For 24000 Hz TTS, set the view to 24000 Hz or resample the audio before sending it.
  Changing the format interrupts the turn and disconnects Direct Mode. Reconnect before sending more audio.
- Send chunks as soon as TTS generates them. Never throttle delivery to 1x playback speed.
  If the source itself runs at 1x, pre-buffer the start of **each turn**, send the buffer, then forward arriving chunks immediately.
  Reset that buffer on interruption and at the next turn.
- Mark the final chunk with `end` so queued playback can finish. On Web, use `controller.send(lastChunk, true)`.
  Use `interrupt()` only to cancel a turn, such as when the user speaks over the Avatar.

## RTC playback

Use the RTC provider's room or channel token. RTC clients need no Spatius Session Token or client connection to Motion Server.
Let the adapter deliver audio and motion data to AvatarKit. Do not feed a second stream into the renderer.

### LiveKit Agents Integration

Install `livekit-plugins-spatius` in the Python worker. Follow the [overview](https://docs.spatius.ai/livekit-agents/overview.md),
[worker setup](https://docs.spatius.ai/livekit-agents/server.md) and [client guide](https://docs.spatius.ai/livekit-agents/client.md).

1. Join the room with `await ctx.connect()`.
2. Start the Avatar with `await avatar.start(session, room=ctx.room)`.
3. Start the agent session once. Merge `RoomOptions(audio_output=False)` into its room options so only the Avatar plays speech.

### Agora Convo AI Integration

Choose the [Agora agent](https://docs.spatius.ai/agora-convoai/convo-ai-agent.md) or
[TEN extension](https://docs.spatius.ai/agora-convoai/ten-extension.md) from the [integration overview](https://docs.spatius.ai/agora-convoai/overview.md).
Use the same channel and distinct UIDs for the client, agent and avatar publisher.
Match the provider sample rate to TTS. Generate RTC tokens on the backend and keep the App Certificate there.

## Account billing reads

Read the [subscription](https://docs.spatius.ai/api-reference/subscription/get-account-subscription.md) for plan entitlements and the [credit balance](https://docs.spatius.ai/api-reference/credits/get-credit-balance.md) for available credits. Both use matching `X-App-ID` and `X-API-Key` headers from the backend and return account-wide values. Do not treat `monthlyCredits` as the remaining balance or a failed balance read as zero. Preserve `availableCredits` as an integer string; it is omitted when `isUnlimited` is true. A non-Free subscription can have `billingPeriod: "none"` without invalidating its entitlements.

## Avatar and Video jobs

### Choose the interface

| Task | Endpoint and authentication |
| --- | --- |
| Operate on the user's behalf | [Spatius MCP Server](https://docs.spatius.ai/agent-tools/mcp.md) at `https://mcp.spatius.ai/mcp`. Use Streamable HTTP POST with either `X-App-ID` and `X-API-Key` together or `Authorization: Bearer <appId>:<apiKey>`. No OAuth or DCR. |
| Search documentation | `https://docs.spatius.ai/mcp` requires no authentication. Never send app credentials here. |
| Write backend REST code | Use `https://console.spatius.ai/v1/open` with both `X-App-ID` and `X-API-Key` on every API request. See [API authentication](https://docs.spatius.ai/api-reference/authentication.md). |

The Spatius MCP Server exposes ten reads and two creation tools. Check `tools/list` for discovery and `result.isError` after each call. Discovery does not validate the credentials.

| Action | MCP | REST relative to the base URL |
| --- | --- | --- |
| Browse public Avatars | `spatius_public_avatar_list` | `GET /public-avatars` |
| Check Studio and API creations | `spatius_custom_avatar_list` | `GET /custom-avatars` |
| Read available Credits | `spatius_credits_get` | `GET /credits` |
| Check plan, limits and scheduled changes | `spatius_subscription_get` | `GET /subscription` |
| Find owned Avatars | `spatius_avatar_list`, `spatius_avatar_get` | `GET /avatars`, `GET /avatars/{avatarId}` |
| Create an Avatar | `spatius_avatar_create` | `POST /avatars` |
| Check Avatar jobs | `spatius_avatar_job_list`, `spatius_avatar_job_get` | `GET /avatar-jobs`, `GET /avatar-jobs/{jobId}` |
| Create a video | `spatius_video_create` | `POST /videos` |
| Check video jobs | `spatius_video_list`, `spatius_video_get` | `GET /video-jobs`, `GET /video-jobs/{jobId}` |

The custom list requires an Open API policy. A missing policy returns 403. Reads work even when creation is disabled. On 403, stop that lookup. For the custom list, say only "Custom Avatar access is unavailable. The list is unknown. Ask your administrator to check the Open API policy." Translate this message as needed. Do not suggest a settings page, access application or retry. Filter by `statuses`. The filtered total is in `pagination.totalCount`, while `counts` covers all statuses. Poll individual jobs using the original `jobId`.

Credits and subscription tools take `{}`. Apps on the same account share the balance and plan. If `balance.isUnlimited` is true, the amount is absent. A failed read means unknown balance. Never infer usage, job eligibility or Avatar Creations quota from monthly or available Credits. The monthly allowance and current balance can differ. Subtracting them does not measure usage.

When listing public presenters, end with "These are candidates. Access is checked at submission." Translate as needed. Never say the catalog confirms eligibility. For video shortlists, return only confirmed Prism matches and omit other records. Link the official video pricing page when estimating costs.

### Video budget and eligibility

For every budget or feasibility question, use these two lines in the user's language. Keep them together, even in a short answer.

- **Budget** — “Available: X Credits. Estimate: Y Credits. The balance is Z above or below the estimate.” On a failed read, say “Balance unknown” and skip the comparison. Never substitute monthly Credits.
- **Can I generate it?** — “Unknown. Credits alone cannot confirm submission, Avatar access, rendering success or the final charge.”

Never answer yes or no from a surplus or shortfall. Never suggest a test submission or promise a delivery time. Choosing an Avatar or sharing audio is not approval. Wait for explicit approval of the full request before submitting.

### Before submitting through MCP or REST

- **Avatar creation** requires [separate access](https://app.spatius.ai/feedback/create).
  Confirm portrait rights, provide a publicly accessible `imageUrl` and optionally set `name`.
  An accepted job reserves quota. Review [Avatar creation pricing](https://docs.spatius.ai/pricing/custom-avatar-creation.md).
- **Video creation** is available by default, subject to plan, balance and account restrictions.
  Review the [Video API guide](https://docs.spatius.ai/api-reference/video-generation.md) and [video pricing](https://docs.spatius.ai/pricing/video-generation.md).

For a video, prepare the request before seeking approval.

1. Video requires Prism. There is no default Avatar.
   For public Avatars, keep the default Prism filter in `spatius_public_avatar_list` and pass the selected `id` as `avatarId`.
   For custom Avatars, take `avatarId` from a `spatius_custom_avatar_list` item with `status=CUSTOM_AVATAR_STATUS_SUCCESS` and `avatarModel=prism`.
   Never infer the model from `spatius_avatar_list` or a UUID. Check an unknown model in the [Studio library](https://app.spatius.ai/avatars/library).
   Owned Avatar list and detail calls cannot validate public IDs. The Video API checks access at submission and before rendering.
2. Provide exactly one of a publicly accessible `audioUrl` or a `script` with `text` and `voiceId`.
   There is no API to list voices with an API key. Never guess a voice ID. Ask for a valid ID or use audio.
3. Omit `backgroundUrl` for transparent video, or supply a public image URL for a single MP4. Use `video.backgroundFit` to scale the image and `video.avatarPosition` and `video.avatarScale` to frame the Avatar.
4. Generate and save the optional UUID `requestId` with the original request body.
   MCP neither generates nor returns this key. Without the key, each submission creates a new request.

For either creation, show the inputs and relevant pricing link. **Wait for explicit human approval before submitting.**
Never submit a job to test credentials. Never resubmit automatically.

### Follow the job

Save the returned `jobId`. Poll the detail endpoint or corresponding MCP tool until the job reaches a terminal state.

- **Avatar** — Poll every 5–10 seconds. Read `job.avatarId` only after success.
- **Video** — Poll about every 15 seconds. Download files **without app authentication headers**.
  For transparent jobs, `videoUrl` returns WebM and REST job details also include `hevcVideoUrl` for the transparent MP4. Other jobs return a single MP4 at `videoUrl`.
  Check `videoUrlExpiresAt` for the primary file and `hevcVideoUrlExpiresAt` for the HEVC file. On expiry or `503`, repeat `GET /video-jobs/{jobId}`. For the primary file you can also repeat `spatius_video_get`.
  Never create a new job to refresh links. Refreshing does not extend output retention.
- **Failure** — Inspect `job.status` and `job.error`. A successful read can describe a failed job.

### Recover from a submission timeout

Check the job list first and follow any matching job by ID. A missing list entry does not prove that submission failed.

- For video, if the outcome remains unclear, get explicit confirmation before retrying with the **same UUID and identical body**, including omitted fields.
  If either is missing, stop and contact support. A new render after a terminal failure needs fresh approval and a new UUID.
- Avatar creation has no `requestId`. Reconcile the job manually and contact support if the result remains unclear.

## Troubleshooting

Check [client errors](https://docs.spatius.ai/resources/client-error.md) or [API errors and limits](https://docs.spatius.ai/api-reference/errors.md) first.

| Symptom | First checks |
| --- | --- |
| Silence, stalls or wrong playback speed | Check the Web audio gesture, mono PCM format, view sample rate, send timing and per-turn buffer. |
| LiveKit startup error or doubled speech | Run `await ctx.connect()` before `await avatar.start(...)`. Set `audio_output=False` on the agent session. |
| Direct Mode handshake failure | Check token expiry, issuing region against the client region and network connectivity. Reconnect with a fresh token. |
| REST 401 / 403 / 409 / 429 | For 401, check the credential pair. For 403, verify access. For 409, compare retry inputs. For 429, back off or wait for a free slot. |
| MCP HTTP 200 with `isError: true` | Inspect `result.structuredContent.stage` and `status` for the tool failure. Check `job.error` separately for job failures. |

For other issues, consult the [FAQ](https://docs.spatius.ai/resources/faq.md) or [reference overview](https://docs.spatius.ai/reference/overview.md).

## Verify the result

- For live playback, check the first frame, a single synchronized voice, interruption without stale audio and cleanup on exit.
- For a job, distinguish acceptance from completion. Report the job ID and verified result or the last observed status.
- Keep credentials out of diagnostics. Report what you tested and what still needs verification.
