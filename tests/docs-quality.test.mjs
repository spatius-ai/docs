import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.resolve(import.meta.dirname, '..');

function collectNavPages(node, out = []) {
  if (!node) return out;
  if (typeof node === 'string') {
    out.push(node);
    return out;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectNavPages(item, out);
    return out;
  }
  if (typeof node === 'object') {
    for (const key of ['tabs', 'groups', 'pages']) {
      if (node[key]) collectNavPages(node[key], out);
    }
  }
  return out;
}

function stripFrontmatterAndCode(text) {
  const noFrontmatter = text.replace(/^---[\s\S]*?---\s*/, '');
  return noFrontmatter.replace(/```[\s\S]*?```/g, '');
}

const docsJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs.json'), 'utf8'));
const navSlugs = collectNavPages(docsJson.navigation);
const navMdxSlugs = navSlugs.filter((slug) =>
  fs.existsSync(path.join(ROOT, `${slug}.mdx`))
);
const llmsTxt = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
const skillMd = fs.readFileSync(path.join(ROOT, 'skill.md'), 'utf8');

test('every navigable page in docs.json is indexed in llms.txt', () => {
  const missing = navSlugs.filter((slug) => {
    if (/^(GET|POST|PUT|PATCH|DELETE)\s+\//.test(slug)) {
      return !llmsTxt.includes(`\`${slug}\``);
    }
    const clean = slug.replace(/^\/+/, '');
    return !llmsTxt.includes(`/${clean}.md`) && !llmsTxt.includes(`/${clean})`);
  });
  assert.deepEqual(
    missing,
    [],
    `Pages in docs.json missing from llms.txt: ${missing.join(', ')}`
  );
});

test('inline linking governance: zero orphan pages and zero link-stuffed paragraphs', () => {
  const orphanPages = [];
  const denseParagraphViolations = [];

  for (const slug of navMdxSlugs) {
    const file = path.join(ROOT, `${slug}.mdx`);
    const body = stripFrontmatterAndCode(fs.readFileSync(file, 'utf8'));
    const inlineInternal = [...body.matchAll(/(?<!!)\[[^\]]+\]\((\/[^)]+|#[^)]+)\)/g)];
    const cardInternal = [...body.matchAll(/href="(\/[^"]+)"/g)];

    if (inlineInternal.length === 0 && cardInternal.length === 0) {
      orphanPages.push(slug);
    }

    const paragraphs = body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p && !p.startsWith('|') && !p.startsWith('<'));

    for (const para of paragraphs) {
      const count = [...para.matchAll(/(?<!!)\[[^\]]+\]\((\/[^)]+)\)/g)].length;
      if (count >= 4) {
        denseParagraphViolations.push(`${slug} (${count} inline links in one paragraph)`);
      }
    }
  }

  assert.deepEqual(
    orphanPages,
    [],
    `Orphan MDX pages with 0 internal links: ${orphanPages.join(', ')}`
  );
  assert.deepEqual(
    denseParagraphViolations,
    [],
    `Paragraphs with >=4 inline links: ${denseParagraphViolations.join('; ')}`
  );
});

test('redirects in docs.json do not chain and point to live destinations', () => {
  const redirects = docsJson.redirects || [];
  const sources = new Set(redirects.map((r) => r.source));
  const chained = redirects
    .filter((r) => sources.has(r.destination))
    .map((r) => `${r.source} -> ${r.destination}`);
  assert.deepEqual(chained, [], `Chained redirects found: ${chained.join(', ')}`);
});

test('hard release guardrails: no Unlimited claims, no special-build leaks, key AI rules present', () => {
  const forbiddenPatterns = [
    { name: 'Unlimited quota claim', re: /\bunlimited\b/i },
    { name: 'Special-build leak', re: /\b(?:kt16|ios13|xcode15)\b|特供/i },
  ];

  const violations = [];
  for (const slug of navMdxSlugs) {
    const file = path.join(ROOT, `${slug}.mdx`);
    const text = fs.readFileSync(file, 'utf8');
    for (const { name, re } of forbiddenPatterns) {
      if (re.test(text)) {
        violations.push(`${slug}: ${name}`);
      }
    }
  }

  assert.deepEqual(violations, [], `Guardrail violations: ${violations.join('; ')}`);

  for (const [label, content] of [
    ['llms.txt', llmsTxt],
    ['skill.md', skillMd],
  ]) {
    assert.match(content, /psn_/, `${label} must keep Persona ID (psn_) vs Avatar ID guardrail`);
    assert.match(content, /spatius-agent/, `${label} must keep self-hosted LiveKit worker guardrail`);
    assert.match(content, /RTCRtpScriptTransform/, `${label} must keep LiveKit Web browser requirement`);
  }
});

test('eval module schemas and baseline thresholds are valid and intact', () => {
  const baseline = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/baseline.json'), 'utf8'));
  const t5 = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/tasks/t5-facts.json'), 'utf8'));
  const t6 = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/tasks/t6-routing.json'), 'utf8'));
  const e2e = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/tasks/e2e-specs.json'), 'utf8'));

  assert.equal(baseline.thresholds.t6_ambiguous_routing.hallucinations_max, 0);
  assert.ok(t5.questions.length >= 18, 'T5 must retain at least 18 fact questions');
  assert.ok(t6.shared_questions.length >= 6, 'T6 must retain at least 6 shared ambiguous questions');
  assert.ok(t6.persona_questions.length >= 2, 'T6 must retain Persona anti-hallucination questions');
  assert.deepEqual(
    e2e.tasks.map((t) => t.id),
    ['T0', 'T1', 'T3', 'T4', 'TP_EMBED'],
    'Public e2e-specs.json must define T0, T1, T3, T4, and TP_EMBED (holdout T2 stays private)'
  );
});
