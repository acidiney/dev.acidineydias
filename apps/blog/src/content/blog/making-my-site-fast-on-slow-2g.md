---
title: "Making my site fast on slow 2G"
date: 2026-12-11T12:00:00.000+00:00
author: Acidiney Dias
summary: "Nobody uses GPRS these days, I know. But I grew up on slow internet, so I tested my site on the worst case, slow 2G, and found that on a connection like that every file competes with the one the reader is waiting for."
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

The question you're probably asking is: why?

Nobody these days has a connection as slow as GPRS; and yes, I know that, I don't live in the stone age.

In my last post, [Rebuilding my portfolio, once again](/en/rebuilding-my-portfolio-once-again/), I made it clear that one of the pillars of this new revamp was, above all, minimalism and performance. I got so tired of having so much bloat in things that could be simple, that I decided to rebuild it and change direction: before, it was about what I was able to do, and today it's more about me. And because it's more about me, I want this blog and the portfolio to be as fast as they can possibly be.

Let me share a bit more of my line of thought. The first time I really used the internet was around 2009-2010, when my dad bought one of those mini laptops from Movicel (back then Movicel was really strong, and had a lot of cool offers). That pc came with a ZTE 3G modem from Movicel.

If I remember well, 3G was new back then because of speeds of up to 2 Mbps (good old times), but since I didn't live in the centre of Luanda, I ended up with really low speeds. I think we only really got something close to 1 Mbps when we were in Vila de Viana.

In other words, I have a background of using slow internet and getting desperate, because I never knew if I had run out of credit, if the site was too heavy, or if I had no signal (which was common). But even so, back then, I feel there was more effort to make sites work on slow connections.

And let me open a parenthesis here: I don't think it's only the internet that got heavier. I think systems in general have become less and less optimized, because today there's a lot more memory to use, a lot more internet speed, servers are closer, so there's less latency.

But back then there was none of that, and still there was a lot of care with sites, with apps.

I remember, still in 2018-19, telling a friend who's a mobile developer that I'd never install his apps until they were optimized, because otherwise I'd have to go looking for space on my phone afterwards... Today I barely even look at how big an app is when I want to install it, and just like me, a lot of people do the same.

Okay, back to the main topic.

I think my position on software and optimization is clear by now, and the very first version I published of my new portfolio was already pretty fast, like I said in the last post. But I knew I could squeeze out more. There was more room to improve, and I still believe there are a few more ms I can take out.

So I challenged myself: how would my portfolio, super fast on today's internet, behave in 2010, on my old internet of 250~500 kbps on average? And to be honest it wasn't that bad. Yes, I saw a blank page for a few ms and right after that the content; the images, and what to load first, would probably be the most problematic part. So I decided to be bolder.

I created a profile with the worst case I can imagine today: 2G, 100 kbps, 2000 ms of latency (to be honest, I first tested with 4000 ms, but some things are hard to justify, so I ended up lowering it).

In practice, every request waits 2 seconds before the first byte, and then the data arrives at 100 kbps, about 12.5 KB per second. At that speed, every kilobyte costs 80 milliseconds. A 30 KB image is two and a half seconds just for itself.

## The first measurement

On the first measurement, on the portfolio home page, the text showed up at 2.8 seconds. So far so good. The problem was the main image, the screenshot in the page's highlight, which is the biggest thing you see when the page opens. That one only finished loading at 12.2 seconds. And this on a page that, with everything added up (HTML, CSS, images and scripts), weighs only 161 KB.

There wasn't much to gain on the text. The HTML request alone already spends the 2 seconds of latency, and then the HTML, which is about 12 KB, still takes almost a second to arrive at 100 kbps. In other words, the text was already showing up practically as early as possible. (At least on the first page you open. When you start navigating the site it's a different story, but I'll get to that further down.)

Where there was room was the image. It wasn't slow because it was big, it was slow because it was sharing the connection with other files arriving at the same time.

## What was holding back the main image

After seeing the 12.2 seconds, I took a closer look at what was loading at the same time as the main image, and noticed something you don't even notice on normal internet: everything competes. On a fast connection, loading an image too early costs nothing, but on 2G every file that arrives too early is actually stealing bandwidth from the one the reader wants to see.

On the home page I found three culprits (small, but culprits): the phone screenshot in the highlight, at 15.9 KB, which loaded together with the 33.6 KB main one; the file with the stack logos, 7 KB, for a block that sits way down the page; and the Aubay logo, which was still a 3.8 KB PNG.

So I did the simplest thing: the stack logos now load only after the page, the Aubay one became a 1.5 KB WebP, and the main image started arriving at 11.5 seconds instead of 12.2. It's not much, I know, but on 2G every ms counts.

## The priority that didn't work, actually

For the phone screenshot, I went straight for the obvious, or at least what I thought was obvious: mark the image with `fetchpriority="low"`, so the browser would understand the main one was more important. Locally I couldn't confirm anything, because the preview server uses HTTP/1.1 and there the browser downloads everything in parallel, whatever the priority, so I merged it and went to check in production, with HTTP/2.

And the result was exactly the same. Chrome did request the image with low priority, but Netlify sent both at the same time, and since the phone one is smaller, it kept finishing 1.2 seconds before the main one. In other words, the hint wasn't wrong, it just didn't do anything here, and if I hadn't measured in production, I'd probably still think I had fixed it.

The fix ended up being simple: stop asking. The phone screenshot now sits inside a `<noscript>`, and a small script only adds it to the page when the main screenshot finishes loading. If JavaScript is off, the browser shows the `<noscript>` content as always, so nothing disappears.

On desktop, the main screenshot now arrives at 10.3 seconds. On the phone profile it went from 8.3 to 7.7 seconds, because there too the server was sending both at the same time.

Of course this has a cost. The page now counts as loaded about 2 seconds later on desktop, and everything I left for after the load (preparing the next pages, the stack logos) also arrives later. I accept that cost, because whoever is reading sees the main image sooner, and that's what matters.

## The blog was worse

If the portfolio had its problems, the blog was way worse.

- The ad and consent scripts downloaded about 600 KB right on the first load, competing with the article.
- Every image in an article downloaded at the same time as the cover. In the last article, the cover only finished at 27 seconds, and the page took almost two minutes to load on desktop. Two minutes!
- On the phone, the largest element on the home page was only drawn at 83 seconds. And it wasn't even the blog; it was Google's consent message, which arrived after the ads.

The first change was to load the ads and analytics only after the page finishes loading. On a normal connection that happens in about a second, so the ads barely change. On 2G, they stop getting in the way of the article.

The second was the article images. I first tried `loading="lazy"`, which in theory should be enough. It wasn't. On slow connections Chrome increases the distance at which it starts loading lazy images, and it fetched all 7 at the same time as the cover. So I did the same as on the portfolio: the images sit in a `<noscript>` and only go into the page after the cover arrives, still marked as lazy. Zoom on click still works on all of them.

While I was at it, I also brought over the favicon from the portfolio. The blog still had the old ones, at 15 KB and 29.5 KB, against 2.7 KB and 1.5 KB for the new ones.

## Navigating without downloading everything again

Earlier I said there wasn't much to gain on the text, and on the first page you open that's true, nobody can take away the 2 seconds of latency. But there was something else that bothered me more: since the site isn't a SPA, every time I navigated to another page, the browser downloaded everything I already had again, and on 2G that means paying the latency again on every request. I wanted to fix that, so I started caching the pages and images you've already visited, with a service worker, on both the portfolio and the blog.

The idea is simple: after the page loads, the browser registers the service worker, and from then on it keeps the pages you open, the CSS and JavaScript (Astro's files, which have a hash in the name and so never change), and the images and icons. The hashed files come straight from the cache, without going to the network. Pages and images also come from the cache, but at the same time it fetches the new version in the background, so next time you already have the updated content.

The other thing I did was prefetching the other pages, so they open as fast as possible. After the page loads, the browser starts fetching the pages the links point to (on the portfolio it even prepares them fully when you hover over a link). This only happens if the browser supports it and if you don't have data saver on, because it makes no sense to spend someone's credit on pages they may never open. On the blog I stick to the prefetch, without preparing the whole page, because of the ads and analytics, which would count visits that never happened.

Of course I had to measure this too. I opened the same page three times in a row, on slow 2G, once with the service worker and once with it blocked (and between visits I let the page finish loading calmly, so the service worker had time to store everything).

Without the service worker, the browser's normal cache helps very little. The portfolio home page still took 10.1 seconds to load the second time, against 10.3 the first, because the browser still makes the same 19 requests and each one pays the 2 seconds of latency. On the blog article it was the same thing, 7.5 seconds against 7.7.

With the service worker, the second time on the portfolio loaded in 0.3 seconds, and on the blog article in 0.2, without the page waiting for the network. From 10 seconds to less than half a second, on the same 100 kbps connection.

A consequence of this, which I wasn't even looking for, is that whoever comes back to the site later also wins: the pages they've already visited open right away, even before the network answers.

## The result

| Page                  | Before (image / total) | Now (image / total) |
| --------------------- | ---------------------- | ------------------- |
| Portfolio, desktop    | 12.2 s / 12.2 s        | 10.3 s / 13.6 s     |
| Portfolio, phone      | 8.3 s / 10.2 s         | 7.7 s / 10.6 s      |
| Blog article, desktop | 27.3 s / 114.7 s       | 7.7 s / 7.7 s       |
| Blog article, phone   | 27.1 s / 84.7 s        | 7.9 s / 7.9 s       |

In each cell, the first number is when the main image shows up and the second is when the page finishes loading. All measured in production, on slow 2G, with no cache. The 12.2 seconds come from the first Lighthouse report. The portfolio phone numbers were measured after the logo change, before the phone screenshot started waiting.

On the portfolio you can see the cost I mentioned: the image arrives sooner, but the page finishes later, because the phone screenshot and the rest now wait for it. On the blog, the image and the page finish together, and the article page went from almost two minutes to 7.7 seconds on desktop.

The benefit of targeting slower connections, like 2G, is that the optimizations end up showing for people on 5G or fast wifi too, in other words, both end up winning.

Before these optimizations, my portfolio opened in ~280 ms, and now it opens in ~125 ms (no cache, measured in my browser's DevTools, on my connection).

Thanks.
