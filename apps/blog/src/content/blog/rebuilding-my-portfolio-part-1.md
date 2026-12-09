---
tags:
- JavaScript
- Nuxtjs
- PWA
- SSG
- Markdown
- JAMStack
- FrontMatter
title: Rebuilding my portfolio part 1
date: 2020-05-15 23:00:00 +0000
author: Acidiney Dias
featuredimg: "/assets/img/2020-16-05-rebuild-portfolio_qlmp8j.jpeg"
featuredimgWidth: 1919
featuredimgHeight: 898
summary: Step by step of how it went rebuilding the portfolio
language: en
translation: refazendo-meu-portfolio-parte-1
legacyPath: /2020/05/15/rebuilding-my-portfolio-part-1/

---
> Hey, what's up?

Recently, I started thinking about how to finish my portfolio, a project I had started in 2019 but never finished because of my laziness 😂.

For this new version I decided to embrace something I always wanted to do, keep my own blog included in the portfolio and stop using third-party platforms like [medium](https://medium.com/@acidiney) for example.

In the old version of my portfolio I used [quasar](https://quasar.dev/), a framework for [vue.js](https://vuejs.org/). But, with a bunch of components already made and ready for [ssr](https://medium.com/walmartlabs/the-benefits-of-server-side-rendering-over-client-side-rendering-5d07ff2cefe8) and mobile using [ionic](https://ionicframework.com/). However I decided to remove quasar, because I barely used anything from it, apart from [ssr](https://medium.com/walmartlabs/the-benefits-of-server-side-rendering-over-client-side-rendering-5d07ff2cefe8) ( and personally I don't really like having the application looking like google 😂).

I didn't want to use [ssr](https://medium.com/walmartlabs/the-benefits-of-server-side-rendering-over-client-side-rendering-5d07ff2cefe8) again but [JAMStack](https://jamstack.org/) instead. I feel there is no need to use [ssr](https://medium.com/walmartlabs/the-benefits-of-server-side-rendering-over-client-side-rendering-5d07ff2cefe8) for my portfolio and having `*.md` files already solves it for me ( besides that, I feel it's pretty unnecessary to pay for hosting, like the one I pay for, when there are great options like [netlify](https://netlify.app/)).

So, my path gets a lot shorter, because of the [vuejs](https://vuejs.org/) frameworks I've already used, the ones that support [SSG](https://nuxtjs.org/guide#static-generated-pre-rendering) are [Gridsome](https://gridsome.org/) and [Nuxtjs](https://nuxtjs.org/).

I've already used [Gridsome](https://gridsome.org/) and I found it amazing, for sure I wouldn't have had as many problems as the ones I had using [Nuxtjs](https://nuxtjs.org/). Honestly there was no special reason behind my decision to choose [Nuxt](https://nuxtjs.org/). I believe it's because I want to learn more about it and the things I can do with it✌.

Having decided which framework to use, let's get our hands dirty... To be honest I think the biggest difficulty I've had so far was with the markdown loader. I had even decided to build a nice backoffice with an editor, where I could write happily 😁... until I started getting a bunch of compilation errors 😂😂. (Anyway it was a good lesson), For now I decided to pivot and keep the posts local and write using [typora](https://typora.com/) (A really cool desktop application, I recommend it).

After a few hours of research I ended up using [front-matter](https://github.com/jxson/front-matter) (to read the markdowns as components) using the [dracula](https://github.com/dracula/prism) theme, since this theme belongs to prims I ended up using `markdown-it-prism` and `markdown-it` to help with the loader, I really liked the result... maybe I'll change it in the future, but for now it's enough for me.

With that done my configuration looked like this:

```js
const Mode = require('frontmatter-markdown-loader/mode')
const MarkdownIt = require('markdown-it')
const mip = require('markdown-it-prism')
const md = new MarkdownIt({
    html: true,
    typographer: true
})
md.use(mip)
// inside module.exports
extend (config, ctx) {
    config.module.rules.push({
        test: /\.md$/,
        include: path.resolve(__dirname, 'content'),
        loader: 'frontmatter-markdown-loader',
        options: {
            mode: [Mode.VUE_COMPONENT, Mode.META],
            vue: {
                root: 'dynamicMarkdown'
            },
            markdown (body) {
                return md.render(body)
            }
        }
    }
}
```

Something curious is that during the whole process my nuxt `mode` was set to `universal` and that gave me runtime errors when I tried to open a test markdown, changing it to `spa` solved the situation.

## Reading the content of all markdowns at once

Something that was bothering me was not having a description in the list of post's on the home page, I even managed through a hack to get the `date` the `title`and the `categories`( Just between you and me... it was one hell of a HACK 😂😂😂😂). How it worked: basically the names of my markdowns consist of the `date` and the `title` like this one for example: `2020-05-16-refazendo-meu-portfolio`, so with a few rules and a few `slices` here and there I can get the date and the title. So to add the categories I would have to do something like `2020-05-16-refazendo-meu-portfolio.javascript,nuxt,pwa,ssg` and then a `split` here and a few `slices` there and done I had the categories 😂✌ (I warned you). The problem soon shows up when we want to display some basic description, I did all of this so I wouldn't have to open the markdowns on the first page. after a few failed attempts I decided to go ahead and open them anyway. But only the ones being viewed at the moment, I did this using the HTML interception api, to make it easier I used this lib [Vue Observe Visibility](https://github.com/Akryum/vue-observe-visibility) and after some research I found out I could pass attributes in the markdowns using front-matter itself, ending up like this in all the markdowns.

```yaml
---
date: 2020-05-16
title: Re-build my portfolio
image: 2020-16-05-rebuild-portfolio.jpg
categories: Javascript, Nuxtjs, PWA, SSG, Markdown, JAMStack
description: Step by step of how it went rebuilding the porfolio
---
```

This opened the doors for me to customize a cover on the posts like in the case of this one. And in my component it was basically doing this, when a post is visible to the user:

```js
async loadFrontMatterDescription (visibility, entry, link) {
    let post = await import(`~/content/${link}.md`)
    this.articles = this.articles.map(article => {
    if (article.link === link) {
       return {
    	...article,
        description: post.attributes.description,
        categories: post.attributes.categories.split(',')
        }
    }
    return {
     ...article
    }
 })
```

And _voila_ I have my `description` only for the posts that are visible.


Thanks for reading, Based on the feedback I get on this post I may write a second part, covering other situations I ran into.
