# blog.acidineydias.dev

A static Astro publication with two collections, articles and poems, in English and Portuguese. It shares its design with the personal site through `@acidiney/ui`, builds to `dist/`, and deploys to Netlify.

## Requirements

- Node 24 and pnpm 10.33.0 (pinned in the workspace root)

```sh
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm verify:configured
pnpm build
pnpm verify:output
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm verify` runs the complete check, unit, configured-integration fixture build, normal build, static-output, and browser-test sequence. `verify:configured` builds into a temporary directory with safe dummy configuration values and inspects rendered HTML for GA, AdSense, and newsletter markup; it never serves the build or contacts those services. Normal tests and local builds require no external service credentials and make no third-party requests.

## Content

- Articles: `src/content/blog/*.md` → `/:lang/:slug/`
- Poems: `src/content/poems/*.md` → `/:lang/poems/:slug/`
- Per language: index `/:lang/`, topics `/:lang/tags/`, RSS `/:lang/rss.xml`, article list `/:lang/posts.json` (read by the personal site)

Both collections are validated by `src/content.config.ts`. Articles require a featured-image source and dimensions; known articles use responsive optimized derivatives, while a new image safely falls back to its declared source. Poems have their own smaller contract and do not require blog legacy metadata or images. Content defaults to Portuguese and can declare `language: en`. Readers only see articles in the language of the URL. A translated pair links both ways with `translation: <slug>`. The root sends readers to `/pt/` or `/en/` from the browser's language, through the redirect rules in `netlify.toml`, and `integrations/legacy-redirects.mjs` writes `_redirects` so every old `/blog/:slug/` and `/blog/tags/:tag/` address keeps working.

Article frontmatter includes `legacyPath`, which keeps old URLs and Disqus page URLs stable. The one recoverable historical VuePress Disqus hash is stored as `legacyIdentifier` on `refazendo-meu-portfolio-parte-1.md`; all other old hash identifiers depended on an unrecoverable VuePress build path, so those threads fall back to the legacy canonical URL rather than a fabricated hash.

## Optional build environment variables

| Variable | Purpose |
| --- | --- |
| `PUBLIC_GA_ID` | Loads Google Analytics only when set |
| `VUE_GOOGLE_ADSENSE` | AdSense publisher ID used to load Auto Ads on every page |
| `PUBLIC_NEWSLETTER_ENDPOINT` | Newsletter form endpoint; without it the form is non-submitting |
| `PUBLIC_DISQUS_SHORTNAME` | Disqus shortname; defaults to the historical `acidineydias` |

Never place private keys in `PUBLIC_*` variables: Astro exposes them to the browser. `VUE_GOOGLE_ADSENSE` is a publisher ID, so the generated page includes it in the AdSense script URL. Redirects live in `netlify.toml`; the verifier tests every dated and short legacy post mapping without relying on static-server redirect emulation.
