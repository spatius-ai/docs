#!/usr/bin/env bash
set -euo pipefail

# Mint copies static files from its working directory into the export.
# Give it just the documentation inputs, including local edits.
root=$(pwd)
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
mkdir "$stage/docs" "$stage/assets"
git ls-files --cached --others --exclude-standard -z -- \
  docs.json '*.md' '*.mdx' '*.css' '*.js' images/ snippets/ openapi/ \
  ':!AGENTS.md' ':!CLAUDE.md' ':!README.md' ':!scripts/' ':!tests/' |
  tar -cf - --null -T - | tar -xf - -C "$stage/docs"

(cd "$stage/docs" && mint export --output "$stage/export.zip")
unzip -q "$stage/export.zip" -d "$stage/assets" -x 'serve.js' 'Start Docs.*'
test -s "$stage/assets/index.html"

# Serve the source specifications and Mintlify redirects alongside the HTML.
cp -R "$stage/docs/openapi" "$stage/assets/"
cp "$stage/docs/skill.md" "$stage/assets/"
# Mint links to /llms.txt in the page metadata but can omit it from static exports.
if [[ ! -f "$stage/assets/llms.txt" ]]; then
  (
    cd "$stage/assets"
    printf '# Spatius\n\n## Documentation\n\n'
    find . -name index.html ! -path ./index.html | sort |
      sed -E 's|^\./(.*)/index\.html$|- [\1](/\1)|'
  ) > "$stage/assets/llms.txt"
fi

node --input-type=module <<'JS' > "$stage/assets/_redirects"
import { readFileSync } from "node:fs";
const { redirects = [] } = JSON.parse(readFileSync("docs.json", "utf8"));
for (const { source, destination, permanent } of redirects) {
  console.log(source, destination, permanent === false ? 307 : 308);
}
JS
printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > "$stage/assets/_headers"
rm -rf "$root/.preview-dist"
mv "$stage/assets" "$root/.preview-dist"
