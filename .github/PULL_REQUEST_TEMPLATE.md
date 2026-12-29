## Summary

- What changed and why:
- Affected documentation section(s):

## Non-negotiable iteration gates

### 1. Information architecture (IA) and framework compliance
- [ ] Preserves the four top-level tabs (`Documentation`, `Integrations`, `SDK Reference`, `API Reference`), flat depth-2 sidebar groups (no nested folders), and registry-linked `Packages & releases` in `docs.json` (any top-level IA change has Product sign-off).
- [ ] Syncs `docs.json`, `llms.txt`, and `skill.md` for all added, renamed, or moved pages, and adds permanent redirects in `docs.json` when changing URLs.
- [ ] Follows inline-linking rules (zero orphan pages, at most three inline links per paragraph, zero broken links).
- [ ] Passes all local repository checks (`pnpm test && pnpm check && pnpm run eval:dry-run`).

### 2. Evaluation and no-regression gate
- [ ] Ran `eval/` (`T6` ambiguous-intent routing and anti-hallucination gate) and verified metrics meet or exceed `eval/baseline.json` with **0 hallucinations** and **0 security vetoes**.
- [ ] For major feature launches or architectural updates: verified full private end-to-end suite (`T0`, `T1`, `T3`, `T4`) plus holdout task `T2` shows net improvement with zero regression.
- [ ] Confirmed factual accuracy against published SDKs, OpenAPI schemas, and live Studio behavior (no `Unlimited` claims, no `psn_` / Avatar UUID confusion, no unreleased feature leaks).

## Evaluation results (attach before merge)

| Check | Baseline (`eval/baseline.json`) | This PR | Status |
| --- | --- | --- | --- |
| `pnpm test && pnpm check` | 0 errors | | |
| `T6` Ambiguous routing & anti-hallucination | 100% shared / 100% Persona / 0 hallucinations | | |
| Private E2E (`T0/T1/T3/T4` + holdout `T2`, if major release) | `T0 >= 4.5`, `T1 >= 2.0`, `T3 >= 4.0`, `T4 >= 5.0` | | |
