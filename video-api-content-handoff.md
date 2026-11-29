# Video API content handoff (Pending release)

Status: local content changes only. Nothing has been committed, pushed, or published. Updated 2026-11-29 against the integrated Video API and billing branches. Historical planning notes below do not imply missing billing implementation. The final scope adds concise, accurate explanations to existing pages; it does not introduce a new product page or rewrite unrelated content.

## Repositories and working directories

- Website: `spatialwalk/spatius-site`, isolated working directory `/Users/Zhuanz/Project/video-api-content-worktrees/website`, based on `ee93596` (local `origin/main`).
- Documentation: `spatius-ai/docs`, isolated working directory `/Users/Zhuanz/Project/video-api-content-worktrees/docs`, based on `c5e5672` (`main`).
- Both branches are named `feature/video-api-content-review`. The original user working directories have not been modified.

## Final scope

- Website: update only the existing English and Chinese `ai-avatar-api-vs-ai-video-generation-api` articles. Scope the statement about not returning a finished video to the realtime SDK, distinguish the private beta from the unreleased product plan, and update the source modification date. No new routes, navigation, styles, images, or pricing cards.
- Documentation: add clearly marked unreleased sections to `api-reference/video-generation.mdx` and `pricing/video-generation.mdx`, preserving existing examples and endpoint references. Cover script and audio inputs, upload boundaries, framing, input limits, planned concurrency and watermarks, per-second pricing, and retention for 30 days after successful generation.
- Website links target a new anchor on an existing documentation page. Coordinate the two releases; neither has been published.

## Outstanding dependencies

1. Backend PR #1782 now implements the shared task-billing integration, refunds and recovery. Public release work must synchronize the OpenAPI document and guides with the merged contract and deployed behavior. The content-only changes here do not claim that deployment is complete.
2. Pricing, default access, Free concurrency of 1, paid concurrency of 10, Enterprise settings, and refunds are product targets, not claims about current availability. Existing private-beta pricing and rate limits have not been independently verified as production facts; existing customers should confirm current terms with support.
3. JSON fragments remain illustrative. Local application verification has exercised real synthesis/rendering and isolated ledger charge/refund paths; it does not establish the deployed public API, production storage or production settlement. Validate public examples against the release environment before changing availability wording.
4. Integration into the main website and Studio pricing pages, product promotion, and complete endpoint documentation remain release work. Before launch, validate single charging, actual GPU output, capacity, final watermark artwork, and retention and cleanup measured from successful generation.
5. At production release, verify the PR and UTC release time, update `spatius-growth-dashboard/data/seo-changelog.md`, then deploy and verify the dashboard event. This change remains Pending release; no PR, production timestamp, or deployed event is claimed.

## Validation

- Documentation: spelling passed across 50 files; grammar passed across 51 files; `mint validate` and `mint broken-links` passed. JSON syntax and mutually exclusive audio/script fragments were checked.
- Website: both modified articles compiled as MDX; `check:content` passed across 258 articles with 2 existing baseline findings; the existing content tests passed 8/8. Source image checks passed; no images were added or modified.
- `git diff --check` passed in both working directories. The original user working directories retained their initial status.
- Full website build passed with the existing local Node 22.23.4 binary directory placed first in `PATH`: `npm run build` produced 423 pages and completed redirect generation, article heading checks, and the consent bundle. No runtime or dependency download was needed. This supersedes the earlier system Node version blocker.
- Built-output checks passed: SEO (419 indexable pages, 419 sitemap URLs, 473 JSON-LD blocks), internal canonical links, and the image pipeline.
- The content checks themselves do not establish production readiness. Backend and local-generation verification are documented separately in backend-ng/docs/video-local-environment.md; deployment acceptance remains separate.
