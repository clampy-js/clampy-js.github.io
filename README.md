# Clampy-js website

This is the source branch for the Clampy-js website. It presents the library's
multiline truncation idea as a focused, interactive developer landing page
while using Vite, React, and Dart Sass for a small static build.

## Development

Requires Node 24 and pnpm 10.8.1 (the repository pins pnpm in
`package.json`). Install dependencies and start the local server with:

```sh
pnpm install
pnpm develop
```

Create the production output with `pnpm build`. The generated `dist/` contains
the root page, `/generic/`, `404.html`, and the `clampy-js.com` `CNAME` file.

## GitHub Pages rollout

Publishing is intentionally manual for now. Review the `dist/` output, then
copy it to the repository's configured Pages source when a rollout is approved.
Keep `dist/CNAME` (and therefore the `clampy-js.com` custom domain) in that
published artifact. This branch does not change the Pages source or publish
automatically.
