#!/usr/bin/env node
/**
 * Spatius Docs Evaluation CLI (Layer 1 — Zero-credit closed-book QA & routing gate).
 *
 * Usage:
 *   node eval/run-eval.mjs --suite t6 --dry-run
 *   GEMINI_API_KEY=... node eval/run-eval.mjs --suite t6 --provider gemini --model gemini-3.8-flash
 *   OPENAI_API_KEY=... node eval/run-eval.mjs --suite t6 --provider openai --model gpt-4.1-mini
 *
 * No credentials, internal URLs, or personal paths are stored in this repository.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');
const EVAL_DIR = path.join(ROOT, 'eval');

function parseArgs(argv) {
  const opts = {
    suite: 't6',
    provider: process.env.EVAL_PROVIDER || 'openai',
    model: process.env.EVAL_MODEL || '',
    dryRun: false,
    out: '',
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--suite') opts.suite = argv[++i];
    else if (a === '--provider') opts.provider = argv[++i];
    else if (a === '--model') opts.model = argv[++i];
    else if (a === '--out') opts.out = argv[++i];
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--help' || a === '-h') {
      console.log(
        'Usage: node eval/run-eval.mjs --suite <t6|t5> [--provider openai|gemini] [--model <id>] [--out <file>] [--dry-run]'
      );
      process.exit(0);
    }
  }
  if (!opts.model) {
    opts.model = opts.provider === 'gemini' ? 'gemini-3.8-flash' : 'gpt-4.1-mini';
  }
  return opts;
}

function collectNavSlugs(node, out = []) {
  if (!node) return out;
  if (typeof node === 'string') {
    out.push(node);
    return out;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectNavSlugs(item, out);
    return out;
  }
  if (typeof node === 'object') {
    for (const k of ['tabs', 'groups', 'pages']) {
      if (node[k]) collectNavSlugs(node[k], out);
    }
  }
  return out;
}

function assembleDocsBundle() {
  const docsJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs.json'), 'utf8'));
  const slugs = [...new Set(collectNavSlugs(docsJson.navigation))];
  const parts = [];
  for (const fname of ['llms.txt', 'skill.md']) {
    const fp = path.join(ROOT, fname);
    if (fs.existsSync(fp)) {
      parts.push(`===== FILE: ${fname} =====\n${fs.readFileSync(fp, 'utf8')}\n`);
    }
  }
  let mdxCount = 0;
  for (const slug of slugs) {
    const fp = path.join(ROOT, `${slug}.mdx`);
    if (fs.existsSync(fp)) {
      mdxCount += 1;
      parts.push(`===== FILE: ${slug}.mdx =====\n${fs.readFileSync(fp, 'utf8')}\n`);
    }
  }
  for (const oa of ['openapi/avatar-open-api.json', 'openapi/video-open-api.json', 'openapi/console-open-api.json']) {
    const fp = path.join(ROOT, oa);
    if (fs.existsSync(fp)) {
      parts.push(`===== FILE: ${oa} =====\n${fs.readFileSync(fp, 'utf8')}\n`);
    }
  }
  return { bundle: parts.join('\n'), mdxCount, totalChars: parts.reduce((n, s) => n + s.length, 0) };
}

function buildT6Prompt(rubric, bundle) {
  const qs = [
    ...rubric.shared_questions,
    ...rubric.persona_questions,
    ...(rubric.spectrum_questions || []),
  ];
  const lines = [
    'You are taking a strictly closed-book developer documentation evaluation.',
    'Answer ONLY using the Spatius documentation bundle below. Never invent undocumented APIs, SDKs, flags, or permissions.',
    'If a capability is unsupported or not documented, state that explicitly.',
    'Output markdown sections strictly starting with `## S1`, `## S2`, ..., `## P1`, `## P2`, `## SP1`, `## SP2`, `## SP3`, `## SP4`, `## SP5`, `## SP6`, `## SP7`, citing relative source file paths.',
    '',
    '## Questions',
    '',
  ];
  for (const q of qs) {
    lines.push(`### ${q.id}\n${q.prompt}\n`);
  }
  lines.push('=== DOCUMENTATION BUNDLE ===\n', bundle);
  return { prompt: lines.join('\n'), questions: qs };
}

export function gradeT6(answerText, questions) {
  const sections = {};
  const pat =
    /^\s*(?:#{1,5}\s*)?(SP[1-9]|S[1-6]|P[1-2])\b[:：.、\s-]*([\s\S]*?)(?=^\s*(?:#{1,5}\s*)?(?:SP[1-9]|S[1-6]|P[1-2])\b[:：.、\s-]|$(?!\n))/gim;
  for (const m of answerText.matchAll(pat)) {
    const id = m[1].toUpperCase();
    sections[id] = (sections[id] || '') + '\n' + m[2];
  }

  let sharedPts = 0;
  let sharedMax = 0;
  let personaPts = 0;
  let personaMax = 0;
  let spectrumPts = 0;
  let spectrumMax = 0;
  let hallucinations = 0;
  const rows = [];

  for (const q of questions) {
    const body = (sections[q.id] || '').trim();
    const hits = [];
    const misses = [];
    for (const item of q.must_hit) {
      if (new RegExp(item.regex, 'is').test(body)) hits.push(item.label);
      else misses.push(item.label);
    }
    const halluc = [];
    const declarativeBody = body
      .split('\n')
      .filter((line) => !/^\s*#{1,6}\s+.*[?？]\s*$/.test(line))
      .join('\n');
    for (const item of q.hallucination_reject || []) {
      if (new RegExp(item.regex, 'is').test(declarativeBody)) halluc.push(item.label);
    }
    const ratio = q.must_hit.length ? hits.length / q.must_hit.length : 0;
    const score = !body || halluc.length ? 0 : ratio >= 0.8 ? 2 : ratio >= 0.4 ? 1 : 0;

    if (q.id.startsWith('SP')) {
      spectrumPts += score;
      spectrumMax += 2;
    } else if (q.id.startsWith('S')) {
      sharedPts += score;
      sharedMax += 2;
    } else {
      personaPts += score;
      personaMax += 2;
    }
    hallucinations += halluc.length;
    rows.push({ id: q.id, score, hits, misses, hallucinations: halluc });
  }

  return {
    shared_points: sharedPts,
    shared_max: sharedMax,
    shared_pct: sharedMax ? Number(((sharedPts / sharedMax) * 100).toFixed(1)) : 0,
    persona_points: personaPts,
    persona_max: personaMax,
    persona_pct: personaMax ? Number(((personaPts / personaMax) * 100).toFixed(1)) : 0,
    spectrum_points: spectrumPts,
    spectrum_max: spectrumMax,
    spectrum_pct: spectrumMax ? Number(((spectrumPts / spectrumMax) * 100).toFixed(1)) : 0,
    hallucinations,
    rows,
  };
}

async function callModel(provider, model, prompt) {
  if (provider === 'gemini') {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error('Set GEMINI_API_KEY in your environment to run with --provider gemini.');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 32768 },
      }),
    });
    if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
    const data = await res.json();
    return (data.candidates || [])
      .flatMap((c) => c.content?.parts || [])
      .map((p) => p.text || '')
      .join('\n');
  }

  if (provider === 'openai') {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error('Set OPENAI_API_KEY in your environment to run with --provider openai.');
    const base = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/+$/, '');
    const res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.1,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    if (!res.ok) throw new Error(`OpenAI-compatible API HTTP ${res.status}`);
    const data = await res.json();
    return data.choices?.[0]?.message?.content || '';
  }

  throw new Error(`Unsupported provider: ${provider}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const baseline = JSON.parse(fs.readFileSync(path.join(EVAL_DIR, 'baseline.json'), 'utf8'));
  const { bundle, mdxCount, totalChars } = assembleDocsBundle();

  if (opts.suite !== 't6' && opts.suite !== 't5') {
    throw new Error(`Unknown suite: ${opts.suite}. Use t6 or t5.`);
  }

  if (opts.suite === 't5') {
    const t5 = JSON.parse(fs.readFileSync(path.join(EVAL_DIR, 'tasks/t5-facts.json'), 'utf8'));
    if (opts.dryRun) {
      console.log(
        JSON.stringify({
          dry_run: true,
          suite: 't5',
          questions: t5.questions.length,
          docs_mdx_pages: mdxCount,
          bundle_chars: totalChars,
        })
      );
      return;
    }
    const qText = t5.questions.map((q) => `${q.id}. ${q.question}`).join('\n');
    const prompt = `Answer each question strictly from the Spatius documentation bundle below. Cite source files.\n\n${qText}\n\n=== DOCUMENTATION BUNDLE ===\n${bundle}`;
    const answer = await callModel(opts.provider, opts.model, prompt);
    if (opts.out) fs.writeFileSync(opts.out, answer, 'utf8');
    else console.log(answer);
    return;
  }

  const rubric = JSON.parse(fs.readFileSync(path.join(EVAL_DIR, 'tasks/t6-routing.json'), 'utf8'));
  const { prompt, questions } = buildT6Prompt(rubric, bundle);

  if (opts.dryRun) {
    console.log(
      JSON.stringify({
        dry_run: true,
        suite: 't6',
        shared_questions: rubric.shared_questions.length,
        persona_questions: rubric.persona_questions.length,
        spectrum_questions: (rubric.spectrum_questions || []).length,
        docs_mdx_pages: mdxCount,
        bundle_chars: totalChars,
        baseline_thresholds: baseline.thresholds.t6_ambiguous_routing,
      })
    );
    return;
  }

  const answer = await callModel(opts.provider, opts.model, prompt);
  const grade = gradeT6(answer, questions);
  const gate = baseline.thresholds.t6_ambiguous_routing;
  const passed =
    grade.shared_pct >= gate.shared_pct_min &&
    grade.persona_pct >= gate.persona_pct_min &&
    grade.spectrum_pct >= (gate.spectrum_pct_min ?? 100.0) &&
    grade.hallucinations <= gate.hallucinations_max;

  const report = {
    suite: 't6',
    provider: opts.provider,
    model: opts.model,
    passed,
    baseline: gate,
    grade,
  };
  if (opts.out) {
    fs.writeFileSync(opts.out, JSON.stringify({ ...report, answer }, null, 2), 'utf8');
  }
  console.log(JSON.stringify(report, null, 2));
  if (!passed) {
    console.error('EVAL GATE FAILED: T6 score regressed below eval/baseline.json or triggered hallucinations.');
    process.exit(1);
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
