#!/usr/bin/env node
/**
 * Generate single-page `.md` mirrors for every navigable doc page and OpenAPI
 * operation into the Cloudflare preview output directory, and rewrite preview
 * `llms.txt` / `skill.md` links from `https://docs.spatius.ai/` to root-relative
 * paths so zero-context AI agents on preview URLs read the PR's latest Markdown
 * with zero 404s and zero fallback to unmerged production docs.
 *
 * Source files in the repository are NEVER modified.
 */

import fs from 'node:fs';
import path from 'node:path';
import { AI_PAGE_NOTES } from './ai-page-notes.mjs';

const [docsDirArg, assetsDirArg] = process.argv.slice(2);
if (!docsDirArg || !assetsDirArg) {
  console.error('Usage: node scripts/generate-preview-md.mjs <docs-dir> <assets-dir>');
  process.exit(1);
}

const docsDir = path.resolve(docsDirArg);
const assetsDir = path.resolve(assetsDirArg);
const docsJson = JSON.parse(fs.readFileSync(path.join(docsDir, 'docs.json'), 'utf8'));

function slugify(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    meta[kv[1]] = val;
  }
  return { meta, body: m[2] };
}

function transformOutsideFences(text, fn) {
  const fenceRe = /(^|\n)([ \t]*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\2\3[ \t]*(?=\n|$)/g;
  let out = '';
  let last = 0;
  for (const m of text.matchAll(fenceRe)) {
    out += fn(text.slice(last, m.index));
    out += m[0];
    last = m.index + m[0].length;
  }
  out += fn(text.slice(last));
  return out;
}

function renderJsxSnippetSummary(jsxSource, componentName) {
  // For interactive React snippets (e.g. SpectrumBehaviorGallery, SpectrumHeroStrip),
  // emit a concise plain-Markdown note so AI readers don't see raw JSX tags.
  if (componentName === 'BuildWithAiPrompt') {
    return '';
  }
  const labels = [...jsxSource.matchAll(/label:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  if (labels.length > 0) {
    return `> Interactive preview component (\`${componentName}\`): demonstrates ${labels.map((l) => `\`${l}\``).join(', ')}.`;
  }
  return `> Interactive preview component (\`${componentName}\`).`;
}

function expandMdxFile(filePath, depth = 0) {
  if (depth > 8) throw new Error(`Nested MDX snippet limit exceeded at ${filePath}`);
  const raw = fs.readFileSync(filePath, 'utf8');
  const { meta, body } = parseFrontmatter(raw);
  const snippets = new Map();

  const expanded = transformOutsideFences(body, (chunk) => {
    let text = chunk.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
    text = text.replace(
      /^[ \t]*import\s+([^\n]+?)\s+from\s+['"]([^'"]+)['"];?[ \t]*\r?\n?/gm,
      (_match, imported, relPath) => {
        const target = relPath.startsWith('/')
          ? path.join(docsDir, relPath.slice(1))
          : path.resolve(path.dirname(filePath), relPath);
        if (!target.startsWith(docsDir + path.sep) || !fs.existsSync(target)) {
          return '';
        }
        const names = [...imported.matchAll(/\b([A-Z]\w*)\b/g)].map((m) => m[1]);
        for (const name of names) {
          if (target.endsWith('.mdx') || target.endsWith('.md')) {
            snippets.set(name, expandMdxFile(target, depth + 1).body.trim());
          } else {
            snippets.set(name, renderJsxSnippetSummary(fs.readFileSync(target, 'utf8'), name));
          }
        }
        return '';
      }
    );

    for (const [name, content] of snippets.entries()) {
      const tagRe = new RegExp(`<${name}\\b[\\s\\S]*?\\/>`, 'g');
      text = text.replace(tagRe, (fullTag) => {
        if (name === 'BuildWithAiPrompt') {
          const pm = fullTag.match(/prompt=(?:"([^"]+)"|\{'([^']+)'\}|\{"([^"]+)"\})/);
          const extracted = pm && (pm[1] || pm[2] || pm[3]);
          if (extracted) {
            return `> **Suggested coding-agent prompt:** ${extracted.replace(/\\"/g, '"')}`;
          }
          return '';
        }
        return content;
      });
    }
    return text;
  });

  return { meta, body: expanded.trim() };
}

function extractOpenApiOperation(specPath, method, uri) {
  const fullPath = path.join(docsDir, specPath.replace(/^\/+/, ''));
  const spec = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const op = spec.paths?.[uri]?.[method.toLowerCase()];
  if (!op) return null;
  const opWithSecurity = !op.security && spec.security ? { ...op, security: spec.security } : op;
  const fragment = {
    openapi: spec.openapi,
    info: spec.info,
    servers: spec.servers,
    ...(spec.security ? { security: spec.security } : {}),
    paths: { [uri]: { [method.toLowerCase()]: opWithSecurity } },
    components: {},
  };
  const collected = {};
  function walkRefs(obj) {
    if (!obj || typeof obj !== 'object') return;
    if (Array.isArray(obj)) {
      for (const item of obj) walkRefs(item);
      return;
    }
    if (typeof obj.$ref === 'string' && obj.$ref.startsWith('#/components/')) {
      const [, , group, key] = obj.$ref.split('/');
      if (spec.components?.[group]?.[key]) {
        collected[group] ??= {};
        if (!collected[group][key]) {
          collected[group][key] = spec.components[group][key];
          walkRefs(collected[group][key]);
        }
      }
    }
    for (const val of Object.values(obj)) walkRefs(val);
  }
  walkRefs(fragment.paths);
  if (spec.components?.securitySchemes) {
    collected.securitySchemes = spec.components.securitySchemes;
  }
  fragment.components = collected;
  return { op, fragment };
}

function writeAssetMd(relMdPath, content) {
  const cleanRel = relMdPath.replace(/^\/+/, '');
  const dest = path.join(assetsDir, cleanRel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, content, 'utf8');
  return cleanRel;
}

const emittedMd = new Set();

// 1. Emit single-page `.md` mirror for every `.mdx` page outside `snippets/`.
function walkMdx(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(docsDir, full).split(path.sep).join('/');
    if (entry.isDirectory()) {
      if (rel === 'snippets' || rel === 'images' || rel === 'videos' || rel === 'openapi') continue;
      walkMdx(full);
    } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
      const slug = rel.replace(/\.mdx$/, '');
      const { meta, body } = expandMdxFile(full);
      let md = `> ## Documentation Index\n> Fetch the complete index at /llms.txt and exact implementation guardrails at /skill.md before coding.\n\n`;
      md += `# ${meta.title || slug}\n\n`;
      if (meta.description) md += `> ${meta.description}\n\n`;
      md += `${body}\n`;

      const pageNotes = AI_PAGE_NOTES[slug];
      if (pageNotes && pageNotes.length > 0) {
        md += `\n## Agent implementation notes\n\n`;
        for (const note of pageNotes) {
          md += `- ${note}\n`;
        }
      }

      if (meta.openapi) {
        const parts = meta.openapi.trim().split(/\s+/);
        if (parts.length === 3) {
          const [specPath, method, uri] = parts;
          const found = extractOpenApiOperation(specPath, method, uri);
          if (found) {
            md += `\n## OpenAPI specification (\`${method.toUpperCase()} ${uri}\`)\n\n`;
            md += '```json\n' + JSON.stringify(found.fragment, null, 2) + '\n```\n';
          }
        }
      }
      const sanitizedMd = md
        .replace(/https:\/\/docs\.spatius\.ai\/([^\s)"'>]+)/g, '/$1')
        .replace(/https:\/\/docs\.spatius\.ai\b/g, 'this documentation site');
      emittedMd.add(writeAssetMd(`${slug}.md`, sanitizedMd));
    }
  }
}
walkMdx(docsDir);

// 2. Emit single-page `.md` mirrors for generated OpenAPI operation pages
//    (both auto-generated `openapi: { source, directory }` groups and explicit `METHOD /path` entries).
function collectOpenApiSpecs(node, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const item of node) collectOpenApiSpecs(item, out);
    return out;
  }
  if (node.openapi && typeof node.openapi === 'object' && node.openapi.source) {
    out.push({
      specPath: node.openapi.source,
      directory: (node.openapi.directory || 'api-reference').replace(/^\/+|\/+$/g, ''),
    });
  }
  for (const key of ['tabs', 'groups', 'pages']) {
    if (node[key]) collectOpenApiSpecs(node[key], out);
  }
  return out;
}

for (const { specPath, directory } of collectOpenApiSpecs(docsJson.navigation)) {
  const fullSpecPath = path.join(docsDir, specPath.replace(/^\/+/, ''));
  const spec = JSON.parse(fs.readFileSync(fullSpecPath, 'utf8'));
  for (const [uri, methods] of Object.entries(spec.paths || {})) {
    for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
      const op = methods?.[method];
      if (!op) continue;
      const found = extractOpenApiOperation(specPath, method, uri);
      if (!found) continue;
      const tagSlug = slugify(op.tags?.[0] || 'general');
      const summarySlug = slugify(op.summary || `${method}-${uri}`);
      const relMd = `${directory}/${tagSlug}/${summarySlug}.md`;
      if (emittedMd.has(relMd)) continue;

      let md = `# ${op.summary || `${method.toUpperCase()} ${uri}`}\n\n`;
      md += `\`${method.toUpperCase()} ${uri}\`\n\n`;
      if (op.description) md += `${op.description.trim()}\n\n`;
      md += `## OpenAPI specification\n\n`;
      md += '```json\n' + JSON.stringify(found.fragment, null, 2) + '\n```\n';
      emittedMd.add(writeAssetMd(relMd, md));
    }
  }
}

// 2b. Rewrite root-relative internal doc links inside emitted `.md` mirrors
//     (outside fenced code blocks) to `.md` where a mirror exists so AI agents
//     traversing from one `.md` page to another stay in pure Markdown.
for (const relMd of emittedMd) {
  const full = path.join(assetsDir, relMd);
  const src = fs.readFileSync(full, 'utf8');
  const updated = transformOutsideFences(src, (chunk) =>
    chunk.replace(/\]\(\/([^\s)#?]+?)(#[^)]+)?\)/g, (match, target, hash = '') => {
      if (/\.(?:md|mdx|json|txt|png|jpg|jpeg|svg|mp4|webp|css|js)$/i.test(target)) {
        return match;
      }
      const clean = target.replace(/\/+$/, '');
      if (emittedMd.has(`${clean}.md`)) {
        return `](/${clean}.md${hash})`;
      }
      return match;
    })
  );
  if (updated !== src) fs.writeFileSync(full, updated, 'utf8');
}

// 3. Rewrite preview-only `llms.txt` and `skill.md` so all internal doc links
//    resolve on the preview origin instead of unmerged `https://docs.spatius.ai/`.
function rewritePreviewIndex(text, filename) {
  let out = text;

  // Replace the production-only MCP bullet in preview llms.txt so zero-context
  // AI agents read the PR's root-relative `.md` mirrors rather than prod MCP.
  if (filename === 'llms.txt') {
    out = out.replace(
      /^- \[Documentation MCP\]\(https:\/\/docs\.spatius\.ai\/mcp\).*$/m,
      '- **Preview Markdown mirrors** — fetch any root-relative `.md` page or `/openapi/*.json` file below directly on this preview host (do not fall back to the live production site during preview review).'
    );
  }

  // Rewrite every `https://docs.spatius.ai/<path>` link to a root-relative path.
  // If a link targets a doc page without `.md` and its `.md` mirror exists in
  // preview assets, point it to `/<slug>.md` so AI agents get Markdown directly.
  out = out.replace(/https:\/\/docs\.spatius\.ai\/([^\s)"'>]*)/g, (_m, rawRest) => {
    const [pathPart, hashPart] = rawRest.split('#');
    const cleanPath = pathPart.replace(/^\/+/, '').replace(/\/+$/, '');
    const suffix = hashPart ? `#${hashPart}` : '';
    if (!cleanPath) return `/${suffix}`;
    if (
      cleanPath.endsWith('.md') ||
      cleanPath.endsWith('.json') ||
      cleanPath.endsWith('.txt')
    ) {
      return `/${cleanPath}${suffix}`;
    }
    if (emittedMd.has(`${cleanPath}.md`)) {
      return `/${cleanPath}.md${suffix}`;
    }
    return `/${cleanPath}${suffix}`;
  });

  return out;
}

const rewrittenFiles = new Map();
for (const name of ['llms.txt', 'skill.md']) {
  const src = fs.readFileSync(path.join(docsDir, name), 'utf8');
  const rewritten = rewritePreviewIndex(src, name);
  fs.writeFileSync(path.join(assetsDir, name), rewritten, 'utf8');
  rewrittenFiles.set(name, rewritten);
}

// Hard verification (after BOTH files are written): preview index must have ZERO
// links back to docs.spatius.ai and every root-relative `.md` / `.json` target
// must exist in preview assets.
for (const [name, rewritten] of rewrittenFiles.entries()) {
  if (rewritten.includes('docs.spatius.ai')) {
    throw new Error(`Preview ${name} still references docs.spatius.ai`);
  }
  const missing = [];
  for (const m of rewritten.matchAll(/\(\/([^\s)#?]+\.(?:md|json))(?:#[^)]+)?\)/g)) {
    const target = path.join(assetsDir, m[1]);
    if (!fs.existsSync(target)) missing.push(`/${m[1]}`);
  }
  if (missing.length > 0) {
    throw new Error(`Preview ${name} links to missing asset(s): ${[...new Set(missing)].join(', ')}`);
  }
}

console.log(
  `Preview Markdown mirrors ready: ${emittedMd.size} .md pages emitted; llms.txt & skill.md rewritten and verified (0 broken links, 0 prod redirects).`
);
