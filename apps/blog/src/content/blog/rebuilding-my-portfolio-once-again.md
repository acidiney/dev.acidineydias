---
title: "Rebuilding my portfolio, once again"
date: 2026-12-09T12:00:00.000+00:00
author: Acidiney Dias
summary: "Six years after part 1, I rebuilt my portfolio and blog once again. In 2020 the question was which tool to use. This time it was what the site needs to do and what each decision costs."
tags:
  - Portfolio
  - Astro
  - Performance
  - Accessibility
  - Blog
featuredimg: "/assets/img/refazendo-o-portfolio-outra-vez.png"
featuredimgWidth: 1600
featuredimgHeight: 1000
language: en
legacyPath: /2026/12/09/rebuilding-my-portfolio-once-again/
translation: refazendo-o-portfolio-outra-vez
---

In May 2020 I wrote [Rebuilding my portfolio part 1](/en/rebuilding-my-portfolio-part-1/) and promised a second part I never wrote. Six years later I'm back on the subject with a different question. In 2020 I wanted to know which tool to use. Today I want to know what this site needs to do, and what it can stop doing.

The old portfolio did a good job of what I wanted to show at the time. Where I had worked, the technologies I used, the open source projects I took part in, the articles I wrote.

![One of the old versions of the portfolio](/assets/img/portfolio-2026/antes.webp)

What changed was me, and what I want to show. I wanted something minimalist, that explained me right at the start. First who I am and what I do today, then the experience, and only then what I'm working on, like [TauView](https://tauview.app), [Hito](https://acidineydias.dev/en/projects/hito/) and [Fidibeki](https://acidineydias.dev/en/projects/fidibeki/). So the first decision was about the order of things, before any technical choice. Whatever didn't serve that order went.

That's where the requirements came from. Static HTML and as little JavaScript as possible. Measured contrast and full keyboard navigation. A layout designed for the phone from the start. A site that people and AI agents could read. One design for the portfolio and the blog. And a performance goal written down before starting, to load in under 300 milliseconds even on a slow phone. That number made me ask what each thing I wanted to add would cost.

I started with the design, in Claude Design, since I didn't have a very clear idea yet and wanted to try out as much as possible. The stack page went through three versions before landing on a simple list of tools with their logos. It was also in the design that I did the first accessibility review and fixed what failed.

![The home page design, before any code existed, still with placeholders for the project videos](/assets/img/portfolio-2026/design-inicio.webp)

Besides the screens, the design left a specification in two parts. The first was a design system with the colors and their contrast measured in both themes, a short type scale, a spacing scale and a 12-column grid.

![The design system colors, with each one's contrast in light and dark mode](/assets/img/portfolio-2026/design-sistema.webp)

The second was a record of every animation. Each one had its duration, its curve, its behavior when the system asks for less motion, and the code. With four durations and two curves decided up front, the site animates without any animation library, just CSS and the browser's own transitions.

![The animation board, starting with the theme switch](/assets/img/portfolio-2026/design-animacoes.webp)

For the implementation I left Nuxt and moved to Astro. The blog already used Astro, and since I wanted both with the same design, it made sense for them to share the same framework too. It helped that Astro generates static HTML and only sends JavaScript to the browser when a component asks for it. In exchange I lost single-page app navigation, and I made up for it with the browser's page transitions, which work with plain links and which browsers without support ignore. Today the home page HTML is about 11 KB compressed, with the CSS included and no JavaScript file to download.

In the architecture, I kept the portfolio and the blog separate. The blog has ads and comments, and the portfolio, where I present myself professionally, has neither. So they're still two applications, with independent deploys, in the same repository and with a shared design package. Each one only deploys when it changes, or when the shared package or the dependencies do.

That package wasn't in the original plan. With the blog already on the new design, I started noticing that the light mode background wasn't quite the same. Then the colors, then the fonts and spacing. Each application had its own copy of the values, and the copies kept drifting apart. I moved the values into a single package that both sites use.

The blog publishes its list of articles as JSON, with a version for the format. The portfolio reads that list at build time and, if the blog doesn't answer, the build carries on without that section. The price is that a new article only shows up on the portfolio after the portfolio's next build. I'm happy with that, because the portfolio no longer depends on the blog being up. The theme follows the same idea. It's saved in a cookie on the main domain, which both sites read, and not in each site's local storage, which another domain can't see.

I also decided that each reader only sees their own language. The two versions of an article are linked to each other and marked for search engines. Mixing languages in one list would be easier to build, and worse to read. The cost was translating the old articles, some from 2020.

No old link could break. The blog had several address structures over the years, and there are links to those articles all over the internet. Today every old address redirects permanently to the new one, more than a hundred rules in total, and the old comments are still on the right articles.

A good part of the work was removing things. The open source section repeated what each project already points to on GitHub. The experience list shows the three most recent, and the rest is in the CV. The blog search didn't work, and I'd rather remove it than leave it broken. From the stack page I removed the tools I no longer use.

In their place came context. Each project has its own page, with the problem, what I built and product images. And each company I worked at has a card with a sentence about what it was, because a name like Kianda Stream says nothing to someone who never knew it.

![The TauView page on the new portfolio](/assets/img/portfolio-2026/projeto.webp)

The site is also made to be read by machines, with an `llms.txt` at the root, structured data, a sitemap and the list of articles as JSON. If an assistant reads the site badly, it describes me badly.

The rules live in the build. The portfolio build fails if any page has the wrong search tags or if the sitemap doesn't add up. The blog has unit tests, checks on what gets generated and browser tests, on desktop and phone. Those tests confirm, among other things, that each article is linked to its translation and that the old redirects exist.

At the end, I measured. On a slow simulated phone, pages start showing in about 0.2 seconds, with nothing moving around while they load, and a blog article weighs under 20 KB on first load. Goal met.

![Lighthouse report for the home page](/assets/img/portfolio-2026/lighthouse.webp)

The measurement also showed that the weight was in what the reader didn't see. The logos in the company cards, which only show up on hover, were half the weight of the home page. The main image on the projects page loaded late, because it was marked as secondary. I've fixed both. Comments are still the biggest cost, about 800 KB once a reader reaches the end of an article. For now I accept it, because the comments hold the blog's history. But it's the next thing I want to solve.

![The new portfolio](/assets/img/portfolio-2026/depois.webp)

In 2020 I picked Nuxt for no special reason, just because I wanted to get to know it better. This time every choice had to justify its cost. The result is a smaller site, focused on what I want to show today.

If you find something broken, or if you disagree with any of these decisions, leave it in the comments.

Thank you.
