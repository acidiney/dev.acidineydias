---
tags:
- Nodejs
- JavaScript
- API
- Umbler
- BreakingChanges
- NestJS
title: Lookup no longer exists!
date: 2020-05-17T23:00:00.000+00:00
author: Acidiney Dias
featuredimg: "/assets/img/screenshot-2021-04-03-at-23-22-18.png"
featuredimgWidth: 3360
featuredimgHeight: 2100
summary: Breaking changes in the lookup-ao project
language: en
legacyPath: /2020/05/17/lookup-no-longer-exists/
translation: lookup-nao-exite-mais

---
> Hey, how's it going?

**Note**: Folks, even though I mention the scrapper service in this post, it is focused on the REST API, so there are parts I won't go into...understand, it's called laziness. 😁

Here I am again, committed to making my body work at the same level as my head 😂, it is exactly 1 a.m. when I decided to write this article, to introduce you to a change that just happened in one of my projects. 🤦‍♂️ There are probably applications that will stop working because of this madness.

Recently I was working on a proof of concept called **lookup-ao** that basically consists of two modules (micro-services), a _scrapping_ service and a REST API, they are completely decoupled and live in different places, I did that for security and scalability reasons because I didn't want the project to have only this focus, the REST module is open and available on [github](https://github.com/acidiney/buscador-ao/).

That was a brief summary of the project's existence, just to put everyone in context.

### What changed?

* Well ...🤤, the first change is the name of the project, which is no longer **lookup-ao** and is now called **buscador-ao**, why this change? Simple, I speak Portuguese and the Angolan people have Portuguese as their mother tongue, so leaving it in English would be an attack on myself, since I decided to write my articles in Portuguese to reach a specific audience, and not a general audience ^^.

  And yes, I know I mix things up a bit, like writing _post_ instead of artigo... anyway, you get it😐.
* The second change is the structure of the project, in the first version of the project I used [express](https://expressjs.com/) to put it together fast, because the big headache and the real proof of everything was the scrapper itself, so the API was made to be simple and `express` did the job well, however, I have some changes scheduled and decided that `express` and `sqlite` weren't fit for that purpose, so I migrated the whole _code base_ to [Nestjs](https://nestjs.org/) using [Typescript](https://www.typescriptlang.org/) and [Mongodb](https://www.mongodb.com/), which I believe are more than enough to handle my future plans for the project. (I'll add them to Github soon for everyone who wants to follow the future of the project).
* The third and biggest change in the project, which comes as a `break-change`, is the new address. Yes, this project that was just a _mock_ got an official name and a domain too.

  Yesterday, I migrated this portfolio to [netlify](https://netlify.com/) and basically all the _subdomains_ I had on the old _hosting_ were lost... Today, while checking which projects were worth rescuing, I came across something incredible that basically motivated me to do all of this. THE ACCESS NUMBERS 😣.

  | April-May |
  | --- |
  | 406 visits |

  [![image-20200518021449589](https://github.com/acidiney/acidiney.github.io/raw/master/images/blog/2020-05-18-a-quem-pertence-o-nif-lookup-ao-countries.png)](https://github.com/acidiney/acidiney.github.io/blob/master/images/blog/2020-05-18-a-quem-pertence-o-nif-lookup-ao-countries.png)

  I don't know what happened here 😂😂😂😂😂😂, the month had barely ended and the number turned out to be impressive... for a _mock_. ( Considering the project hasn't even been online for more than a month, it's actually very good ).

  Without further ado, I present to you the newest home of the project: [https://buscador.ao](https://buscador.ao "https://buscador.ao")

  The routes are the same, so if you do a [https://buscador.ao/nif/:seu-nif](https://buscador.ao "https://buscador.ao") the result will be:

  ```json
  {
    "data": {
      "_id": "5ec1bda72fe00d14dc81dc0a",
      "nif": "seu-nif",
      "name": "Acidiney Alvaro  Carvalho Soares Dias",
      "__v": 0
    },
    "source": "Buscador"
  }
  ```

  And yes, there are a few extra fields, maybe I'll remove them in the future... but personally, I didn't see anything wrong with keeping them there, so yeah.
* The other change is the _hosting_, before it was together with my portfolio on [namecheap](https://namecheap.com/) but since I'm literally not using it anymore, I wanted to look for another alternative, at first I even looked for space on [heroku](https://heroku.com/) but only those who have tried to connect a domain bought from [SEPE](https://sepe.gov.ao/) to [heroku](https://heroku.com/) know the pain, basically, for those of you who don't know, [SEPE](https://sepe.gov.ao/) only lets you change the domain's _nameservers_ and [heroku](https://heroku.com/) wants you to change the _DNS_ settings directly because [heroku](https://heroku.com/) uses [DNSSEC](https://pt.wikipedia.org/wiki/DNSSEC), ugh, that's what you get for buying a domain in dodgy places. I even tried to use an _addon_ over on [heroku](https://heroku.com/) called [PointDNS](https://elements.heroku.com/addons/pointdns) that provided _nameservers_... but as you might have imagined, it didn't work very well..

  Then I looked for alternatives right here, and forget angoweb... I didn't even bother going there, I looked at [iberweb](https://iberweb.co.ao/) and [ngolaIT](https://ngolait.com/) and didn't get a satisfying result for the _host_. (If you've already used a local solution for node and recommend it, please share it in the comments).

  So, already giving up, I remembered I had some credits on [umbler](https://github.com/acidiney/acidiney.github.io/blob/master/content/umbler.com.br) that I wasn't using, so I decided to put it there. The experience is really something else... and yes, I had to struggle a whole lot to get everything working well.

## And now, the future?

Numbers! That's what keeps the world going... As long as there are people using it, the project will stay online. And yes, this time I won't change the domain again, I PROMISE 🙈.

One module I've been thinking about implementing is something like _authorization_ to get this information... It stays free, but to have more control over who uses this information, I thought of something like that.

Another thing is a decent _landing page_ for the project, so if someone is willing to make a _landing page_ for the project, they can [get in touch with me](mailto:me@acidineydias.me) or open a PR directly on the project if they have experience with [Nestjs](https://nestjs.org/)... I'll be eternally grateful ^^.

Another thing, I advise you to keep an eye on the project's github.

### LINKS

[Project's Github](https://github.com/acidiney/buscador-ao/)

[Project](https://buscador.ao/)

And that's it for today, folks... I'm going to sleep now, bye.
