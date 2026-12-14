[![Netlify Status](https://api.netlify.com/api/v1/badges/34e366d3-e917-44a7-a53b-4dce62ce9fd3/deploy-status)](https://app.netlify.com/sites/guidosantillan/deploys)

# guidosantillan.com

Source of [www.guidosantillan.com](https://www.guidosantillan.com), built on Cruip's [Simple](https://cruip.com) template for Next.js.

```bash
pnpm install
pnpm dev
pnpm build      # static export to out/, then scripts/check-build.mjs
pnpm lint
pnpm typecheck
pnpm format
```

`pnpm build` fails unless `out/` has exactly the home, contact, `/blog` and 404 pages, with their expected text, images and working internal links, plus robots.txt and sitemap.xml, and no template text. Netlify runs it and publishes `out/` (see `netlify.toml`).

The unmodified template lives on the `cruip-simple` branch; new Cruip releases are committed there and merged into `main`. See [ADR 0001](docs/adr/0001-static-export-and-template-branch.md).

The template is governed by the [Cruip premium license](https://cruip.com/terms/).
