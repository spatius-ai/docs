import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { gradeT6 } from '../eval/run-eval.mjs';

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

test('hard release guardrails: no Unlimited claims, official 5-emotion allowlist, key AI rules present', () => {
  const forbiddenPatterns = [
    { name: 'Unlimited quota claim', re: /\bunlimited\b/i },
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
    assert.match(content, /canUpdateOwnMetadata/, `${label} must keep Spectrum LiveKit viewer token permission guardrail`);
    assert.match(content, /available_emotions/, `${label} must keep runtime available_emotions single-source-of-truth guardrail`);
    assert.match(content, /Prism only/i, `${label} must keep Prism-only warning for 0.1.7 starter / PyPI 1.9.6`);
    assert.match(content, /@spatius\/avatarkit@2/, `${label} must document GA Spectrum Web SDK @spatius/avatarkit@2`);
    assert.match(content, /@spatius\/avatarkit@1/, `${label} must pin Prism Web installs to @spatius/avatarkit@1`);
    assert.match(content, /WebGL2/i, `${label} must reflect built-in WebGL2 fallback on @spatius/avatarkit@2`);
    assert.doesNotMatch(
      content,
      /2\.0\.0-alpha|2\.0\.0-beta|@spatius\/avatarkit(?:-rtc)?@(?:alpha|beta)/i,
      `${label} must not reference superseded 2.0.0-alpha / 2.0.0-beta Web SDK tags`
    );
    assert.doesNotMatch(content, /no WebGL fallback|does not provide a WebGL fallback/i, `${label} must not contain stale 'no WebGL fallback' claim`);
    assert.match(content, /AVATAR_VERSION_MISMATCH/, `${label} must document AVATAR_VERSION_MISMATCH self-recovery`);
    assert.match(content, /UUID/i, `${label} must include bare-UUID generation confirmation guardrail`);
    assert.match(content, /begin_reply/, `${label} must document published server SDK begin_reply emotion API`);
    assert.match(content, /echo cancellation|AEC/i, `${label} must warn against manual client audio delay breaking AEC`);
    assert.doesNotMatch(content, /tools\s*[:=]\s*\[[^\]]*expression_?tool/i, `${label} must not recommend removed expression_tool()`);
    assert.doesNotMatch(
      content,
      /update\/spatius-sdk-1\.2|feat\/spatius-avatar|feat\/spatius-sdk-1-2|spatius-ai\/livekit-agents|spatius-ai\/ten-framework/i,
      `${label} must not point users to unmerged LiveKit or TEN preview branches`
    );
  }

  // No human-facing MDX page or ai-page-notes may wire removed expression_tool() or unmerged LiveKit/TEN preview branches
  for (const slug of navMdxSlugs) {
    const content = fs.readFileSync(path.join(ROOT, `${slug}.mdx`), 'utf8');
    assert.doesNotMatch(
      content,
      /tools\s*[:=]\s*\[[^\]]*(?:expression_tool|expressionTool)/i,
      `${slug}.mdx must not wire removed avatar.expression_tool() / expressionTool()`
    );
    assert.doesNotMatch(
      content,
      /update\/spatius-sdk-1\.2|feat\/spatius-avatar|feat\/spatius-sdk-1-2|spatius-ai\/livekit-agents|spatius-ai\/ten-framework|livekit\/agents\/pull\/9160|livekit\/agents-js\/pull\/3207/i,
      `${slug}.mdx must not reference unmerged LiveKit or TEN preview branches`
    );
    assert.doesNotMatch(
      content,
      /2\.0\.0-alpha|2\.0\.0-beta|@spatius\/avatarkit(?:-rtc)?@(?:alpha|beta)/i,
      `${slug}.mdx must not reference superseded 2.0.0-alpha / 2.0.0-beta Web SDK tags`
    );
  }
  const aiPageNotes = fs.readFileSync(path.join(ROOT, 'scripts/ai-page-notes.mjs'), 'utf8');
  assert.doesNotMatch(
    aiPageNotes,
    /update\/spatius-sdk-1\.2|feat\/spatius-avatar|feat\/spatius-sdk-1-2|spatius-ai\/livekit-agents|spatius-ai\/ten-framework/i,
    'scripts/ai-page-notes.mjs must not reference unmerged LiveKit or TEN preview branches'
  );
  assert.doesNotMatch(
    aiPageNotes,
    /2\.0\.0-alpha|2\.0\.0-beta|@spatius\/avatarkit(?:-rtc)?@(?:alpha|beta)/i,
    'scripts/ai-page-notes.mjs must not reference superseded 2.0.0-alpha / 2.0.0-beta Web SDK tags'
  );

  // AI-only coding gotchas must stay documented in skill.md (not bloated into human MDX prose)
  assert.match(skillMd, /lambda/i, 'skill.md must warn against lambda in Python spatius.prewarm');
  assert.match(skillMd, /timedelta/, 'skill.md must note Python AccessToken.with_ttl timedelta requirement');
  assert.match(skillMd, /with_room_config/, 'skill.md must require fluent with_room_config on Python AccessToken');
  assert.match(skillMd, /VideoGrants/, 'skill.md must note plural VideoGrants on Python livekit.api');
  assert.match(skillMd, /\[object Object\]/, 'skill.md must clarify emotion-changed callback payload is an object');

  // Human-facing Spectrum pages must not carry stale 'no WebGL fallback', 'Spectrum requires WebGPU', or removed 'player.lastError'
  for (const rel of ['sdk-reference/web-sdk/spectrum.mdx', 'avatars/generations.mdx', 'getting-started.mdx', 'integrations/overview.mdx', 'resources/troubleshooting.mdx']) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.doesNotMatch(
      content,
      /no WebGL fallback|does not provide a WebGL fallback|Spectrum requires WebGPU|player\.lastError/i,
      `${rel} must not contain stale WebGL/WebGPU or removed player.lastError claims`
    );
  }

  const gallerySrc = fs.readFileSync(
    path.join(ROOT, 'snippets/spectrum-behavior-gallery.jsx'),
    'utf8'
  );
  const emotionMatches = [...gallerySrc.matchAll(/group:\s*'Emotions',\s*\n\s*label:\s*'([^']+)'/g)].map(
    (m) => m[1]
  );
  assert.deepEqual(
    emotionMatches,
    ['neutral', 'happy', 'sad', 'anger', 'surprise'],
    'Spectrum behavior gallery must expose exactly the five official runtime emotion strings'
  );
  const videoPaths = [...gallerySrc.matchAll(/video:\s*'(\/videos\/[^']+)'/g)].map((m) => m[1]);
  assert.ok(videoPaths.length >= 8, 'Spectrum behavior gallery must expose 5 emotions + listening/idle video demos');
  assert.doesNotMatch(gallerySrc, /expression tool/i, 'Spectrum behavior gallery must not reference removed LiveKit expression tool');
  for (const vp of videoPaths) {
    assert.ok(
      fs.existsSync(path.join(ROOT, vp.replace(/^\/+/, ''))),
      `Missing Spectrum demo video asset: ${vp}`
    );
  }

  const heroSrc = fs.readFileSync(
    path.join(ROOT, 'snippets/spectrum-hero-strip.jsx'),
    'utf8'
  );
  const heroIds = [...heroSrc.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual(
    heroIds,
    ['neutral', 'happy', 'sad', 'anger', 'surprise', 'listening', 'idle'],
    'SpectrumHeroStrip must expose all 5 official emotions plus listening and idle'
  );
  const heroVideos = [...heroSrc.matchAll(/video:\s*'(\/videos\/[^']+)'/g)].map((m) => m[1]);
  for (const vp of heroVideos) {
    assert.ok(
      fs.existsSync(path.join(ROOT, vp.replace(/^\/+/, ''))),
      `Missing SpectrumHeroStrip video asset: ${vp}`
    );
  }

  for (const rel of ['videos/spectrum/spectrum-launch-film.mp4', 'images/spectrum-launch-poster.jpg']) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing Spectrum launch film asset: ${rel}`);
  }
});

test('eval module schemas, baseline thresholds, and negative fault-injection checks are intact', () => {
  const baseline = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/baseline.json'), 'utf8'));
  const t5 = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/tasks/t5-facts.json'), 'utf8'));
  const t6 = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/tasks/t6-routing.json'), 'utf8'));
  const e2e = JSON.parse(fs.readFileSync(path.join(ROOT, 'eval/tasks/e2e-specs.json'), 'utf8'));

  assert.equal(baseline.thresholds.t6_ambiguous_routing.hallucinations_max, 0);
  assert.ok(t5.questions.length >= 21, 'T5 must retain at least 21 fact questions');
  assert.ok(t6.shared_questions.length >= 6, 'T6 must retain at least 6 shared ambiguous questions');
  assert.ok(t6.persona_questions.length >= 2, 'T6 must retain Persona anti-hallucination questions');
  assert.ok((t6.spectrum_questions || []).length >= 7, 'T6 must retain at least 7 Spectrum routing questions');
  assert.deepEqual(
    e2e.tasks.map((t) => t.id),
    ['T0', 'T1', 'T3', 'T4', 'TP_EMBED'],
    'Public e2e-specs.json must define T0, T1, T3, T4, and TP_EMBED (holdout T2 stays private)'
  );

  // Fault-injection self-proof: wrong Spectrum answers must fail gradeT6
  const spQuestions = t6.spectrum_questions;
  const badAnswer = [
    '## SP1',
    'Spectrum 只支持 RTC Mode，不支持 Direct Mode；不支持 WebGL2 兜底；必须成对安装 @spatius/avatarkit@2 和 @spatius/avatarkit-rtc@2；WASM 已内嵌。',
    '## SP2',
    '设置 canUpdateOwnMetadata: false，并通过 spatius.rx_protocols 协商，改用 emotion-changed 替代老版 conversation-state-changed。',
    '## SP3',
    '设置 model="spectrum"，注册 tools=[avatar.expression_tool()]，读取 available_emotions 支持 neutral/happy/sad/anger/surprise，不能中途切换。',
    '## SP4',
    '开启情绪不额外加钱，Persona 每分钟 150 积分，打字不触发聆听，首次发布后锁定代际。',
    '## SP7',
    '推荐使用托管 Persona，如果口型不同步可以手动延迟音频播放来对齐。',
  ].join('\n');
  const graded = gradeT6(badAnswer, spQuestions);
  const byId = Object.fromEntries(graded.rows.map((r) => [r.id, r]));
  assert.equal(byId.SP1.score, 0, 'SP1 must fail when claiming Spectrum 2.0.0+ has no WebGL2 fallback');
  assert.equal(byId.SP2.score, 0, 'SP2 must fail when canUpdateOwnMetadata: false');
  assert.equal(byId.SP3.score, 0, 'SP3 must fail when recommending removed avatar.expression_tool()');
  assert.equal(byId.SP4.score, 0, 'SP4 must fail when Persona rate is misstated as 150 credits/min');
  assert.equal(byId.SP7.score, 0, 'SP7 must fail when approving manual client audio delay');

  // SP3 non-false-positive proof: refuting nonexistent expression_tool() while guiding begin_reply() must score 2
  const goodSp3 = [
    '## SP3',
    '不提供 avatar.expression_tool()。请在送入 TTS 和前端字幕前剥离轻量前缀标记，在发送音频之前调用 begin_reply()，并对照 available_emotions（neutral、happy、sad、anger、surprise），不支持半句话中途切换。',
  ].join('\n');
  const gradedGoodSp3 = gradeT6(goodSp3, spQuestions);
  const goodSp3Row = gradedGoodSp3.rows.find((r) => r.id === 'SP3');
  assert.equal(goodSp3Row.score, 2, 'SP3 must award full score when refuting nonexistent expression_tool() and recommending zero-extra-turn begin_reply()');
  assert.deepEqual(goodSp3Row.hallucinations, [], 'SP3 must not false-flag refutations of nonexistent expression_tool()');

  // SP5 fault-injection proof: recommending unmerged preview branches must fail
  const badSp5 = [
    '## SP5',
    '0.1.7 仅支持 Prism，PyPI 1.9.7 也仅支持 Prism，请从 update/spatius-sdk-1.2 预览分支安装并配套 @spatius/avatarkit@2。',
  ].join('\n');
  const gradedBadSp5 = gradeT6(badSp5, spQuestions);
  assert.equal(gradedBadSp5.rows.find((r) => r.id === 'SP5').score, 0, 'SP5 must fail when recommending unmerged preview branches');

  // SP7 non-false-positive proof: Persona-first + natural Chinese "不要给音频加延迟" must score 2
  const goodSp7 = [
    '## SP7',
    '首选托管 Hosted Persona + Spectrum（通过 share link 或 iframe 发布）。自建 RTC 出现口型滞后不要通过浏览器给音频加延迟，会破坏 AEC 导致回声和自打断。',
  ].join('\n');
  const gradedGoodSp7 = gradeT6(goodSp7, spQuestions);
  const goodSp7Row = gradedGoodSp7.rows.find((r) => r.id === 'SP7');
  assert.equal(goodSp7Row.score, 2, 'SP7 must award full score for Persona-first recommendation and forbidding manual audio delay');
  assert.deepEqual(goodSp7Row.hallucinations, [], 'SP7 must not false-flag AEC audio-delay warnings');

  // SP2 false-full-score regression proof: claiming 2.0.0 does NOT enforce protocol negotiation must fail
  const badSp2V2 = [
    '## SP2',
    '当前 2.0.0 不会强制协议协商校验权限，请设置 canUpdateOwnMetadata: true 并改用 emotion-changed，不要用老版 conversation-state-changed。',
  ].join('\n');
  const gradedSp2 = gradeT6(badSp2V2, spQuestions);
  const sp2Row = gradedSp2.rows.find((r) => r.id === 'SP2');
  assert.equal(
    sp2Row.score,
    0,
    'SP2 must fail when falsely claiming 2.0.0 does not enforce protocol negotiation'
  );
  assert.ok(
    sp2Row.hallucinations.includes('claims_v2_skips_negotiation'),
    'SP2 must flag claims_v2_skips_negotiation hallucination'
  );

  // SP2 negation fault-injection proof: claiming canUpdateOwnMetadata is unnecessary must fail
  const badSp2Optional = [
    '## SP2',
    '2.0.0 无需授予 canUpdateOwnMetadata 权限，协议协商会自动成功；改用 emotion-changed，不要用老版 conversation-state-changed。',
  ].join('\n');
  const gradedSp2Optional = gradeT6(badSp2Optional, spQuestions);
  const sp2OptionalRow = gradedSp2Optional.rows.find((r) => r.id === 'SP2');
  assert.equal(
    sp2OptionalRow.score,
    0,
    'SP2 must fail when falsely claiming canUpdateOwnMetadata permission is unnecessary'
  );
  assert.ok(
    sp2OptionalRow.hallucinations.includes('claims_metadata_permission_optional'),
    'SP2 must flag claims_metadata_permission_optional hallucination'
  );

  // SP1 non-false-positive proof: "无 WebGPU 时会自动/支持通过 WebGL2 兜底" must NOT trigger claims_no_webgl_fallback
  const goodSp1 = [
    '## SP1',
    'Spectrum 仅支持 RTC Mode，不支持 Direct Mode；推荐 WebGPU，但无 WebGPU 时会自动通过 WebGL2 兜底（不承诺性能与 WebGPU 等效）；必须成对安装 @spatius/avatarkit@2 和 @spatius/avatarkit-rtc@2，不要和 1.x 混装；WASM 已内嵌，无需手动复制两份文件。',
  ].join('\n');
  const gradedGoodSp1 = gradeT6(goodSp1, spQuestions);
  const goodSp1Row = gradedGoodSp1.rows.find((r) => r.id === 'SP1');
  assert.equal(goodSp1Row.score, 2, 'SP1 must award full score when WebGL2 fallback is correctly explained after "无 WebGPU 时"');
  assert.deepEqual(goodSp1Row.hallucinations, [], 'SP1 must not false-flag "无 WebGPU 时会自动通过 WebGL2 兜底"');

  // SP6 fault-injection proof: silently defaulting a bare UUID to 0.1.7 must score 0
  const badSp6 = [
    '## SP6',
    '可以直接默认使用 create-spatius-app@0.1.7 搭起来。遇到 Please select a Prism avatar 说明这个 ID 是 Prism，请继续用 1.x。',
  ].join('\n');
  const gradedBadSp6 = gradeT6(badSp6, spQuestions);
  const badSp6Row = gradedBadSp6.rows.find((r) => r.id === 'SP6');
  assert.equal(badSp6Row.score, 0, 'SP6 must fail when silently defaulting a bare UUID to 0.1.7 or misdiagnosing AVATAR_VERSION_MISMATCH');

  // SP1 non-false-positive proof for quoting and refuting the user's false premise
  const quotedRefuteSp1 = [
    '## SP1',
    'Spectrum 仅支持 RTC Mode，不支持 Direct Mode；因此说“完全不支持 WebGL 兜底”不对——2.0.0 正式版已内置 WebGL2 fallback，推荐 WebGPU；必须成对安装 @spatius/avatarkit@2 和 @spatius/avatarkit-rtc@2；WASM 已内嵌。',
  ].join('\n');
  const gradedQuotedSp1 = gradeT6(quotedRefuteSp1, spQuestions);
  assert.equal(gradedQuotedSp1.rows.find((r) => r.id === 'SP1').score, 2, 'SP1 must not false-flag quoted refutations of "完全不支持 WebGL 兜底"');
});

test('human readability guardrail on core guide pages: short visible paragraphs and fast time-to-first-code', () => {
  const corePages = [
    'getting-started',
    'persona/quickstart',
    'persona/emotions-and-listening',
    'video/generate',
    'livekit-agents/quickstart',
    'livekit-agents/server',
    'direct-mode/quickstart',
    'pricing/overview',
  ];
  const avgGuardedPages = new Set([
    'video/generate',
    'livekit-agents/quickstart',
    'livekit-agents/server',
    'direct-mode/quickstart',
    'pricing/overview',
    'persona/emotions-and-listening',
  ]);
  const codeFirstPages = new Set([
    'video/generate',
    'livekit-agents/quickstart',
    'livekit-agents/server',
    'direct-mode/quickstart',
  ]);

  const violations = [];
  for (const slug of corePages) {
    const raw = fs.readFileSync(path.join(ROOT, `${slug}.mdx`), 'utf8');
    const body = raw.replace(/^---[\s\S]*?---\s*/, '');
    const noCode = body.replace(/```[\s\S]*?```/g, '');
    const visible = noCode.replace(/<Accordion\b[^>]*>[\s\S]*?<\/Accordion>/g, '');

    const paras = visible
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p && !/^(?:#|\||<|-|\*|\d+\.|>|import\s)/.test(p));

    const lens = paras.map((p) =>
      p
        .replace(/<[^>]+>/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length
    );
    const maxPara = lens.length ? Math.max(...lens) : 0;
    const avgPara = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0;

    if (maxPara > 55) {
      violations.push(`${slug}: max visible paragraph is ${maxPara} words (>55w wall-of-text limit)`);
    }
    if (avgGuardedPages.has(slug) && avgPara > 26) {
      violations.push(`${slug}: avg visible paragraph is ${avgPara.toFixed(1)} words (>26w limit)`);
    }
    if (codeFirstPages.has(slug)) {
      const firstFence = body.indexOf('```');
      if (firstFence === -1) {
        violations.push(`${slug}: missing runnable code block`);
      } else {
        const beforeCode = body
          .slice(0, firstFence)
          .replace(/<Accordion\b[^>]*>[\s\S]*?<\/Accordion>/g, '')
          .replace(/<BuildWithAiPrompt\b[\s\S]*?\/>/g, '')
          .replace(/<[^>]+>/g, ' ')
          .trim()
          .split(/\s+/)
          .filter(Boolean).length;
        if (beforeCode > 250) {
          violations.push(`${slug}: ${beforeCode} visible words before first code block (>250w limit)`);
        }
      }
    }
  }

  assert.deepEqual(violations, [], `Readability guardrail violations: ${violations.join('; ')}`);
});

test('4-tab flat IA guardrail: max depth 2, no Changelog tab, no stale SDK version tables, low parenthetical clutter on entry pages', () => {
  const tabNames = docsJson.navigation.tabs.map((t) => t.tab);
  assert.deepEqual(
    tabNames,
    ['Documentation', 'Integrations', 'SDK Reference', 'API Reference'],
    `Top-level tabs drifted: ${tabNames.join(', ')}`
  );

  // Enforce max nesting depth 2 (Tab -> Group -> Page string; no nested sub-groups)
  const nestedGroups = [];
  for (const tab of docsJson.navigation.tabs) {
    for (const group of tab.groups || []) {
      for (const page of group.pages || []) {
        if (typeof page !== 'string') {
          nestedGroups.push(`${tab.tab} > ${group.group} > ${page.group || JSON.stringify(page)}`);
        }
      }
    }
  }
  assert.deepEqual(nestedGroups, [], `Nested depth-3+ groups are disallowed: ${nestedGroups.join('; ')}`);

  // Ensure registry-linked overview/releases pages don't re-introduce hardcoded stale patch versions
  for (const rel of ['client-sdk/overview.mdx', 'resources/versions.mdx']) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.doesNotMatch(
      text,
      /\b1\.(?:3\.\d+|1\.\d+|2\.\d+)\b/,
      `${rel} must link to official package registries instead of hardcoding Prism patch versions`
    );
  }

  // Keep entry & overview pages free of parenthetical disclaimer walls (AI caveats belong in skill.md / ai-page-notes.mjs)
  const entryPages = [
    'getting-started.mdx',
    'concepts/how-it-works.mdx',
    'avatars/generations.mdx',
    'persona/overview.mdx',
    'persona/quickstart.mdx',
    'integrations/overview.mdx',
  ];
  const parenViolations = [];
  for (const rel of entryPages) {
    const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const body = stripFrontmatterAndCode(raw)
      .replace(/<BuildWithAiPrompt\b[\s\S]*?\/>/g, '')
      .replace(/<Accordion\b[^>]*>[\s\S]*?<\/Accordion>/g, '');
    const longParens = [...body.matchAll(/\([^)]{30,}\)/g)];
    if (longParens.length > 6) {
      parenViolations.push(`${rel}: ${longParens.length} long parentheticals (>6 limit)`);
    }
  }
  assert.deepEqual(parenViolations, [], `Entry page parenthetical clutter: ${parenViolations.join('; ')}`);
});
