---
title: "Making my site fast on slow 2G"
date: 2026-12-11T12:00:00.000+00:00
author: Acidiney Dias
summary: "My last post measured the site on a slow phone. This time I tested the worst case, slow 2G, and found that on a link that slow every file competes with the one the reader is waiting for."
tags:
  - Performance
  - Astro
  - Portfolio
  - Blog
featuredimg: "/assets/img/tornar-o-meu-site-rapido-em-2g-lento.png"
featuredimgWidth: 1600
featuredimgHeight: 1000
language: en
legacyPath: /2026/12/11/making-my-site-fast-on-slow-2g/
translation: tornar-o-meu-site-rapido-em-2g-lento
---

In [Rebuilding my portfolio, once again](/en/rebuilding-my-portfolio-once-again/) I measured the site on Lighthouse's slow phone profile and the goal was met. But that profile isn't the worst case. Many people read on slow or expensive mobile data, so I measured the worst case too.

The profile I used is slow 2G. Every request waits 2 seconds before the first byte, and after that the data arrives at 100 kbps, about 12.5 KB per second. At that speed each kilobyte costs 80 milliseconds. A 30 KB image is two and a half seconds on its own.

## The first measurement

On the portfolio home page, the text showed up at 2.8 seconds and the main screenshot, the largest thing on the screen, only at 12.2 seconds. The whole page was 161 KB.

The text was already as fast as it can be. 2 seconds of latency plus a 12 KB page leaves little room. The problem was everything that arrived alongside the screenshot.

The report also had noise worth knowing about. It said the server took 2000 ms to respond, but that was the simulated latency, not Netlify. And it reported 360 KB of unused JavaScript that didn't come from the site. It came from my browser extensions. To get a clean report, run Lighthouse in an incognito window.

## Everything competes

On a fast connection, an image that loads early and isn't needed yet costs nothing. On 2G it steals bandwidth from the one the reader is waiting for. On the home page there were three:

- The phone screenshot in the hero tile, 15.9 KB, loading at the same time as the main screenshot, 33.6 KB.
- The sprite with the stack logos, 7 KB, for a tile far down the page.
- The Aubay logo, a 3.8 KB PNG.

The logos now load after the page, the Aubay logo became a 1.5 KB WebP, and the main screenshot arrived at 11.5 seconds instead of 12.2.

## The priority that didn't work

For the phone screenshot I tried the obvious first. I marked it with `fetchpriority="low"` so the browser would give the main one priority. Locally I couldn't confirm anything, because the preview server uses HTTP/1.1 and the browser downloads the images in parallel regardless of priority.

In production, over HTTP/2, the result was the same. Chrome asked for the phone screenshot with low priority, but the server sent both images at once. Since the phone one is smaller, it still finished 1.2 seconds before the main one. The hint wasn't wrong, it just didn't change anything here. Only measuring in production showed that.

The solution was to stop asking. The phone screenshot now goes inside a `<noscript>`, and a small script only adds it to the page once the main screenshot has loaded. With JavaScript turned off, the browser shows the `<noscript>` content as usual, so nothing goes missing.

On desktop, the main screenshot now arrives at 10.3 seconds. On the phone profile, it went from 8.3 to 7.7 seconds, because there too the server was sending both at once.

It has a cost. The page now counts as loaded about 2 seconds later on desktop, and everything I left for after the load, like preparing the next pages and the stack logos, arrives later too. I accept it, because the reader sees the main image sooner.

## The blog was worse

On the blog, the same test showed bigger problems.

- The ad and consent scripts downloaded about 600 KB on the first load, competing with the article.
- Every image in an article downloaded at the same time as the cover. In the last article, the cover only finished at 27 seconds, and the page took almost two minutes to load on desktop.
- On the phone, the largest element on the home page was drawn at 83 seconds. It wasn't the blog. It was Google's consent message, which arrived after the ads.

The first change was to load ads and analytics only after the page finishes loading. On a normal connection that happens in about a second, so the ads should barely move. On 2G, they no longer get in the way of the article.

The second was the article images. I first tried `loading="lazy"`, which should be enough. It wasn't. On slow connections Chrome increases the distance at which it starts loading lazy images, and it fetched all 7 at the same time as the cover. I ended up doing the same as on the portfolio. The images stay in a `<noscript>` and only go into the page after the cover arrives, still marked as lazy. Zoom on click still works on all of them.

I also brought the favicon from the portfolio. The blog still had the old ones, 15 KB and 29.5 KB, against 2.7 KB and 1.5 KB.

## The result

| Page | Main image, before | Main image, now |
|---|---|---|
| Portfolio, desktop | 12.2 s | 10.3 s |
| Portfolio, phone | 8.3 s | 7.7 s |
| Blog article, desktop | 27.3 s | 7.7 s |
| Blog article, phone | 27.1 s | 7.9 s |

All in production, on slow 2G, with no cache. The 12.2 seconds comes from the first Lighthouse report. The 8.3 seconds on the phone was measured after the logo changes, before the phone screenshot started waiting. On the blog, the article page now finishes loading at 7.7 seconds on desktop, against almost two minutes before.

## What's left

The text still shows up at around 2.8 seconds, and that's the floor with 2 seconds of latency. On the portfolio, what remains is the time the main screenshot itself takes to come through 100 kbps, 34 KB on desktop and 14 KB on the phone.

On the blog, the ads still load after the page. A test that keeps watching longer, like Lighthouse, may still count the consent message as the largest element on the phone. And the comments are still the biggest cost when someone reaches the end of an article.

The lesson I take from this is simple. On a slow connection, deciding when each file loads matters as much as its size. And a hint to the browser is only a suggestion until you measure what the server actually does with it.

If your site has its own tricks for slow networks, leave them in the comments.

Thank you.
