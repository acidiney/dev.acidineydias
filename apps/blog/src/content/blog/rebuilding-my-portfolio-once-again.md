---
title: "Rebuilding my portfolio, once again"
date: 2026-12-09T12:00:00.000+00:00
author: Acidiney Dias
summary: "In 2020 I wrote part 1 of how I rebuilt my portfolio, and part 2 never came. Six years later, I rebuilt everything again. In this article I explain why, what the goals were, the decisions I made along the way and the challenges that showed up."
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

> Hey, what's up?

In 2020 I wrote an article called [Rebuilding my portfolio part 1](/en/rebuilding-my-portfolio-part-1/). At the end of it I promised that, depending on the feedback, I might write a second part.

Well... part 2 never came 😂.

Instead, six years later, here I am rebuilding the portfolio once again. So we can consider this article a kind of part 2, just a very late one.

## Why rebuild it again?

The old portfolio kept growing over the years. It started in Nuxt and kept getting new pages, an experience page, a technologies page, an open source projects page, a contact form, PWA, a store... and before I knew it, I had a whole application just to show who I am.

And the blog? The blog lived in another repository, with another look, already in Astro. They were two sites that, from the outside, looked like they belonged to two different people.

![One of the old versions of the portfolio](/assets/img/portfolio-2026/antes.webp)

But what bothered me the most wasn't the code. It was that the portfolio didn't present me well. Today what matters most to me are my projects, like [TauView](https://tauview.app), Hito and Fidibeki. And they were lost between a list of GitHub repositories and a technologies page.

The idea was simple: present myself better. First who I am, then my experience, then what I build.

## What were the goals?

Before writing a single line of code, I wrote down the goals. And these were them:

- **Minimalism.** Fewer things on screen, more room for what matters.
- **Responsiveness.** It has to work well on a phone, not just "fit" on a phone.
- **Accessibility.** Contrast, keyboard navigation, screen readers.
- **Performance.** As little JavaScript as possible. The goal was to load in under 30ms ( yes, I know, ambitious 😅 ).
- **Agentic.** Today it's not only people who read our sites. AI tools read them too, so the site had to be easy for them to read as well.
- **One design.** The blog is still a separate application, but it has to look exactly like the portfolio.
- **Light and dark mode.** And the colors could stay the same.

## Starting with the design, not the code

This time I decided not to open the editor right away. I started with the design, in Claude Design, with a reference I liked a lot: [shahimim.com](https://www.shahimim.com/).

And I'm glad I started there, because that's where a lot of the decisions were made. The stack page, for example, went through several versions. The first one was too basic, without the charm of the reference. The second one got bloated... to the point where I said "forget it, I'll find a better reference" 😂. Until we got to a list of tools with each one's logo, and then yes, I loved it.

It was also in the design that I did the first accessibility check, before any code existed. Fixing contrast in a drawing is a lot cheaper than fixing it in production.

## The decisions

### Astro, and goodbye Nuxt

The blog was already in Astro, so the question was: does the whole plan fit in Astro? It did. Astro generates static HTML and only sends JavaScript to the browser when it's really needed, which was exactly what I wanted. So I removed Nuxt.

### Two applications, one repository

The blog has ads. The portfolio doesn't, and I don't want it to. That's why the two applications are still separate, each with its own deploy on Netlify, but now they live in the same repository:

- `apps/site`, the portfolio
- `apps/blog`, the blog
- `packages/ui`, the shared design: colors, typography, spacing, the theme button

So if I change a color, it changes in both. And if I only touch the blog, the portfolio doesn't even deploy.

### The same theme on both domains

If you pick dark mode on the portfolio and then open the blog, the blog also opens in dark mode. It sounds like a detail, but before, each site had its own preference. Now the choice is saved in a cookie shared between `acidineydias.dev` and `blog.acidineydias.dev`.

### Each reader sees their own language

I write in Portuguese and in English. If you're on the English version, you only see English articles, and vice versa. When an article exists in both languages, there's a button to switch from one to the other. That's also why I took the chance to translate the old articles into English.

### Fewer sections

Some things are gone:

- **The open source section.** The projects already point to my GitHub, so it made no sense to have another section just for that.
- **All the experience.** Now the home page shows only the last three, before the projects. Whoever wants more has the CV.
- **The blog search.** It simply didn't work. Better not to have it than to have something broken.
- **Tools I don't use anymore.** The stack page shows what I use today. In exchange it got a gaming section, with Steam and GeForce NOW 🎮.

### Projects with context

Each project now has its own page, with the problem, what I built and product images. And no loose screenshots: I used the captures I had to put together images that look like a product, with the computer and phone screens side by side.

![The TauView page on the new portfolio](/assets/img/portfolio-2026/projeto.webp)

And when you hover over the companies I worked at, a card shows up with a bit of context about each one. Kianda Stream, for example, was an alternative to Spotify, but for African music. Without that context, the name alone doesn't say much.

### Made to be read by machines

Both sites have an `llms.txt`, a sitemap, links between the Portuguese and English versions and structured data. The blog also publishes its list of articles as JSON, and that's where the portfolio gets the latest article to show on the home page.

## The challenges

Not everything was pretty, of course.

### The black screen in light mode

Right at the start, in light mode, every time I changed pages the browser blinked black. Only in light mode. The reason? My system is in dark mode. While the next page was loading, before my choice was applied, the browser painted the system's default background, which in my case is dark. In dark mode the colors matched, so you never noticed it 😂. The fix was to read the saved theme right at the top of every page, before anything gets painted.

### The blinking circle

The theme switch animation starts behind the button, as a circle, and spreads across the page. I liked the animation, but during the transition I saw a circle blinking. The problem was that the circle only started a moment after the click, and if the browser painted in that gap, it showed the new theme on the whole page for one frame and then jumped back to a small circle. We moved the circle into CSS, so it starts from zero on the very first frame... and I took the chance to make it 1 second, which felt a lot nicer.

### "Are you using the same tokens?"

With the blog already on the new design, I started noticing that the light mode background didn't feel the same. Then the colors, then the fonts, then the spacing. Each application had its own copy of the values and they were slowly drifting apart. That's what gave birth to `packages/ui`: one place for the tokens, and both sites using them.

### Fidibeki barely had any images

For Fidibeki I barely had any screenshots. I had to dig up old code I still had locally, get it running and take the captures from there, with the help of an old Loom video to remember how things were. That's why the Hito and Fidibeki pages aren't published yet. I'd rather show them when they're good.

### Logos, logos and more logos

It sounds like the easiest part, but it wasn't. The logos for Valkey, AWS, VS Code, Axum were missing... some logos had a background and had to be cleaned up, others didn't look good in dark mode and had to be lightened.

### Performance

At the end I did a performance report, and a few things surprised me:

- **The logos in the company cards were half the weight of the home page.** The cards only show up when you hover, but the logos were all downloaded right at the start, and they were a lot bigger than the size they're shown at.
- **The most important image on the projects page loaded late.** It was set to load only when it appeared on screen, and since it was precisely the first thing on screen, the browser was waiting for nothing.
- **The blog comments weigh about 50 times more than the article itself.** Disqus only loads when you reach the end of the article, but when it does, it's about 800 KB.

The first two are already fixed.

And the 30ms? Well... I didn't get there 😅. But on a slow, simulated phone, the page starts showing in about 0.2 seconds, with nothing jumping around while it loads, and a blog article weighs less than 20 KB on first load. For me, that's good.

## And now?

![The new portfolio](/assets/img/portfolio-2026/depois.webp)

Now I still need to finish the Hito and Fidibeki pages, and maybe record some demo videos for the projects.

And write more. After all, the blog and the portfolio finally look like they belong to the same person.

If you find something broken, or if you have any idea, leave it in the comments. Oh, and there's an easter egg hidden on the site 👀.

Thanks for reading!
