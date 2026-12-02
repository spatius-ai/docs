# Spatius Documentation

## Development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint) to preview your documentation changes locally. To install, use the following command:

```
npm i -g mint
```

Run the following command at the root of your documentation, where your `docs.json` is located:

```
mint dev
```

View your local preview at `http://localhost:3000`.

## Cloudflare PR previews

Cloudflare Workers Builds runs `pnpm build:preview` on the checked-out branch.
It uses `mint export` to generate the site, including the API reference pages.
Open the Cloudflare link on the pull request to review changes. Pushing another
commit updates the same preview URL.

| Workers Builds setting | Value |
| --- | --- |
| Worker | `spatius-docs-preview` |
| Production branch for the testing Worker | `main` |
| Build command | `pnpm build:preview` |
| Deploy command | `pnpm exec cf deploy .preview-dist` |
| Preview command | `pnpm exec cf previews deploy .preview-dist` |

The [testing Worker](https://spatius-docs-preview.472617147.workers.dev) and its
public branch previews use the default `workers.dev` domain. Mintlify serves
the [production docs](https://docs.spatius.ai).

To test the build locally, use Node.js 22.23 or a newer supported LTS release,
run `pnpm install --frozen-lockfile`, then run `pnpm build:preview`. The exported
site is in `.preview-dist/`.
