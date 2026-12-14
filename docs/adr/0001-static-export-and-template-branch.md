# Static export, with the template on its own branch

The site is built with Next's static export (`output: "export"`) to plain files in `out/`, which Netlify publishes with no server. Cruip's Simple template is kept unmodified on the `cruip-simple` branch; `main` is that branch plus our pages and deletions, so a new Cruip release is committed to `cruip-simple` and merged into `main` as a normal diff.

The site is a few static pages, so a server only adds things that can break; the old site's `robots.txt`, `sitemap.xml` and `/projects` return 500 errors. A post-build check (`scripts/check-build.mjs`) fails the build if a template page or template text reaches `out/`, since merges from `cruip-simple` will bring template files back.

## Considered options

- **Netlify's Next.js runtime.** Keeps server features we don't use and ties the deploy to Netlify's adapter and its Next version support.
- **Upgrading the 2023 copy by hand.** Contentlayer is abandoned and blocks Next upgrades, and every future upgrade would be manual work again.
- **Plain HTML.** No build step, but we'd lose the template's components and Cruip's updates.

## Consequences

- No server features: no API routes, middleware, runtime rendering, or the Next image server (`images.unoptimized`). `robots.txt` and `sitemap.xml` need `dynamic = "force-static"`.
- Files deleted on `main` that Cruip later changes will show up as modify/delete conflicts when merging `cruip-simple`; resolve by keeping the deletion.
