<div align="center">

# acidineydias.dev

**Personal site and blog of Acidiney Dias, senior software engineer.**

[acidineydias.dev](https://acidineydias.dev) · [blog.acidineydias.dev](https://blog.acidineydias.dev) · [Run it](#run-it) · [How it's built](#how-its-built)

<br>

<img src=".github/readme/site-home.webp" width="100%" alt="The home page of acidineydias.dev: a short introduction, work experience and the featured project">

</div>

Two Astro apps in one pnpm workspace. The site is the portfolio: who I am, where I've worked and the products I build. The blog is where I write about software, work, money and life. Both are in English and Portuguese, and share one design system, so they look and feel like one place.

## The site

[acidineydias.dev](https://acidineydias.dev) has a home page with work experience, a project list, a page per project and a page on the tools I use. It has no ads.

Each project page tells the story behind the product, with desktop and phone screenshots served as AVIF and WebP at the size the screen needs. A project stays a draft until it's published: drafts are built but marked `noindex` and left out of the sitemap.

<img src=".github/readme/site-project.webp" width="100%" alt="The TauView project page: type, year, role and stack beside desktop and phone screenshots">

## The blog

[blog.acidineydias.dev](https://blog.acidineydias.dev) holds articles and poems written in Markdown. Each article is listed only in its own language, and an article written in both languages links to its translation.

- **Reading.** A table of contents with reading progress, reading time, and zoomable images.
- **Following.** RSS feeds for articles and poems, topic pages and a newsletter form.
- **Comments and ads.** Disqus comments load under each article, and Google AdSense runs on the blog only.
- **Old links keep working.** Addresses from the previous blog redirect to the new ones.

<table>
  <tr>
    <td width="50%"><img src=".github/readme/blog-home.webp" alt="The blog's Portuguese home: a list of articles with their dates"></td>
    <td width="50%"><img src=".github/readme/blog-article.webp" alt="An article in dark mode, with its table of contents beside the text"></td>
  </tr>
</table>

## Shared between them

- **One look.** Colour, type, spacing and motion tokens, plus base styles, come from [`packages/ui`](packages/ui).
- **One theme.** The light and dark choice is saved in a cookie on `acidineydias.dev`, so switching on one app carries over to the other.
- **Latest article on the site.** The blog publishes a feed of its articles, and the site's home page reads it to show the newest one.
- **Built for search engines and AI tools.** Both apps generate a sitemap, `hreflang` links between languages, structured data and an `llms.txt`.

<table>
  <tr>
    <td width="66%"><img src=".github/readme/site-home-dark.webp" alt="The site home page in dark mode"></td>
    <td width="34%"><img src=".github/readme/site-mobile.webp" alt="The site home page on a phone, in dark mode"></td>
  </tr>
</table>

## Run it

You need Node 24 and pnpm 10. With [mise](https://mise.jdx.dev/), `mise install` sets up both from `mise.toml`.

```sh
git clone https://github.com/acidiney/dev.acidineydias.git
cd dev.acidineydias
pnpm install
```

Start each app in its own terminal:

```sh
pnpm dev:site   # http://localhost:4321
pnpm dev:blog   # http://localhost:4322
```

In development the site reads the blog's feed from `localhost:4322`, set in [`apps/site/.env.development`](apps/site/.env.development). Start the blog too if you want the latest article on the site's home page.

To build both apps:

```sh
pnpm build
```

## How it's built

```mermaid
flowchart LR
    UI["packages/ui<br>tokens, base styles,<br>theme, feed format"] --> S["apps/site<br>acidineydias.dev"]
    UI --> B["apps/blog<br>blog.acidineydias.dev"]
    B -- "posts.json" --> S
```

| Path | What it is |
| --- | --- |
| [`apps/site`](apps/site) | The personal site, in Astro |
| [`apps/site/src/data`](apps/site/src/data) | Profile, experience, projects and tools: the site's content |
| [`apps/site/src/assets/projects`](apps/site/src/assets/projects) | Project screenshots, resized and converted at build time |
| [`apps/blog`](apps/blog) | The blog, in Astro |
| [`apps/blog/src/content`](apps/blog/src/content) | Articles and poems in Markdown |
| [`packages/ui`](packages/ui) | Tokens, base styles, the theme switch, dates, SEO helpers and the article feed format |

### Deploys

Each app is its own Netlify site, with its folder as the base directory. A deploy is skipped when neither the app, `packages/ui` nor the lockfile changed. On the site, `/` sends visitors to `/pt/` or `/en/` based on their browser language.

## Develop

Every site build ends with a check of the search engine tags on every page and of the sitemap. The blog has a fuller check:

```sh
pnpm --filter @acidiney/site build          # build and check the site
pnpm --filter blog-acidineydias-dev verify  # type check, unit tests, build, output checks and browser tests
```

Measure performance on a production build, not the dev server: `pnpm build:site`, then `pnpm --filter @acidiney/site preview`.
