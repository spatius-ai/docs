# Video API documentation release review

Documentation status: Pending release. Update the existing docs PR #56; merging to main publishes through Mintlify. The Studio workbench is a separate, unreleased UI change and is not advertised here.

## Verified source boundary

- Backend: published tag v4.7.4, commit 9ebbd0d13a6d. Checked request normalization, video access, plan concurrency, media validation, script synthesis, public errors and task billing against implementation rather than stale prose in the same release.
- Renderer: production source 13afd86bff58cc548d79606d39b7556414004ba0. Successful task completion resets output expiry to 30 days. Audio defaults to 30 minutes in source, but deployment can override it; preserve the existing production documentation limit of 20 minutes rather than promise a higher deployed limit without evidence.
- Billing: decoded audio plus requested idle time, rounded up together. Fixed transitions are excluded. Preserve record-only consumption and unknown legacy records; a generation failure alone does not confirm refund completion. Record-only refunds reverse usage without increasing the balance. Public synthesis guidance uses the same production audio cap, not its separate internal upper bound.
- Public API: exactly one audio URL or script, free composition, 10-second idle limits, billing fields and source, 402 insufficient credits, 429 concurrency, default video access independent of Avatar enrollment.

## Validation boundary

Validate guides and endpoint schemas together, including navigation, local references and JSON examples. Documentation checks do not execute production charges or establish current provider availability. No production task is created by this content update.

## Publication follow-up

The public API has been deployed; this documentation update is not yet published. After merge, verify the live pages and UTC publication time, then update and deploy the growth dashboard release event. Do not mark the Studio workbench as released with this API documentation.
