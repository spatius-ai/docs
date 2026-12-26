# Spatius Documentation

## Deployments

Open feature pull requests against `main`. Cloudflare posts a preview link on the pull request. After merge, Cloudflare Workers Builds updates [shared staging](https://docs-test.spatius.dev) from `main` using Node.js 22 and `pnpm run build:preview`. The `spatius-docs-preview` Worker serves `.preview-dist` with `X-Robots-Tag: noindex, nofollow`. Anyone with the URL can read it.

Before publishing, check that [Mintlify Git Settings](https://app.mintlify.com/settings/deployment/git-settings) points to `release`. Open a pull request from `main` to `release` and review the full diff. Merging it publishes all included changes to [production](https://docs.spatius.ai). GitHub Actions checks both branches independently of deployment.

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
