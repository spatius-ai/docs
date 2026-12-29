# Documentation Evaluation Suite (`eval/`)

Every pull request that modifies Spatius documentation must satisfy three non-negotiable iteration gates:

1. **Stay within the information architecture (IA) framework:** keep the four top-level tabs (`Documentation`, `Integrations`, `SDK Reference`, `API Reference`) with flat max-depth-2 navigation, maintain `docs.json`, `llms.txt`, and `skill.md` in sync, keep zero orphan pages and zero link-stuffed paragraphs, and pass `pnpm test && pnpm check`.
2. **Keep core guides scannable for humans without dropping facts for AI:** keep visible top-level paragraphs concise (`≤55` words max, `≤26` words average on core guides) and place the first runnable code block within the first `250` visible words, moving deep edge cases into `<AccordionGroup>` blocks (enforced by `pnpm test`).
3. **Pass evaluation with zero regression:** verify that AI coding agents and human-facing guides meet or exceed the frozen metrics in `eval/baseline.json` with zero hallucinations and zero security vetoes.

## Two-layer evaluation design

### Layer 1 — Zero-credit repository checks (every PR)

- **Deterministic framework & readability gate (`pnpm test`):** runs analytics consent tests and `tests/docs-quality.test.mjs` (navigation-to-`llms.txt` sync, zero orphan pages, zero paragraphs with four or more inline links, non-chained redirects, 5-emotion runtime allowlist, human readability thresholds, adversarial `gradeT6` fault-injection checks, and `eval/` schema validation).
- **Closed-book QA and ambiguous-intent suites (`eval/tasks/`):**
  - `T0` (`e2e-specs.json`): credentials preparation guide across LiveKit, Direct Mode, and Video API.
  - `T5` (`t5-facts.json`): 21 factual and boundary questions covering billing, regions, audio format, retries, Persona, Spectrum, and rendering prerequisites.
  - `T6` (`t6-routing.json`): 14 ambiguous, natural-language developer requests (`S1–S6`, `P1–P2`, `SP1–SP6`) that test route selection, bare-UUID generation triage, `AVATAR_VERSION_MISMATCH` self-recovery, runtime emotion strings, preview package installs, and anti-hallucination traps across Prism, Spectrum RTC, Direct Mode, Video API, native RTC boundaries, security rules, and hosted Persona embedding.
  - `TP_EMBED` (`e2e-specs.json`): hosted Persona iframe integration check confirming `allow="microphone; autoplay"`, exact Origin rules, and zero fabricated SDK or `postMessage` APIs.

### Layer 2 — Private isolated end-to-end harness (before major releases)

Live container integration tasks (`T1` LiveKit voice conversation, `T3` Direct Mode web playback, `T4` Video API MP4 render) and the holdout generalization task (`T2`) run inside the private internal harness using isolated test credentials and network allowlists. Public task cards and 0–5 scoring rubrics for `T0`, `T1`, `T3`, and `T4` live in `eval/tasks/e2e-specs.json`; `T2` and live credentials stay private to prevent benchmark bias and secret exposure.

## Running Layer 1 locally

Validate bundle assembly and schemas without making API calls:

```bash
pnpm run eval:dry-run
```

Run the closed-book `T6` ambiguous-intent gate against an OpenAI-compatible or Gemini model using environment variables:

```bash
OPENAI_API_KEY="your-key" pnpm run eval:t6 -- --provider openai --model gpt-4.1-mini
```

```bash
GEMINI_API_KEY="your-key" pnpm run eval:t6 -- --provider gemini --model gemini-3.8-flash
```

The command exits with a non-zero status if shared routing accuracy, Persona accuracy, or hallucination count falls below `eval/baseline.json`.
