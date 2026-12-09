---
tags:
- Programming
- Frontend
- UIUX
- Design
- Imagination
title: Stop limiting the frontend!
date: 2020-06-27 23:00:00 +0000
author: Acidiney Dias
featuredimg: "/assets/img/2020-06-28-pare-de-limitar-o-frontend_chbyab.jpeg"
featuredimgWidth: 3840
featuredimgHeight: 2160
summary: It's good to pay attention to the fact that we can have two types of users in our system, the ones who like the system and use it because of that, and the ones who, if they could, would never use it again... they simply use it because they can't change ( and there can be several reasons for that ).
language: en
translation: pare-de-limitar-o-frontend
legacyPath: /2020/06/27/stop-limiting-the-frontend/

---
> Hey, what's up?

_Important note: When I started writing this article I grabbed a cup of ☕ and opened my Jazz playlist on spotify, so this article might be a bit long... take your time and enjoy the article😁._

This topic got a lot of interest from people when I announced I was going to write an article with such a blunt title, and it really makes sense, after all I'm assuming that a lot of people do things "wrong".

This article is not only aimed at development folks but also at people in the design area and above all at those in charge of having good user experience practices, and yes, the frontend developer may not know about UX and there's nothing wrong with that, however, it's recommended that they do, for their professional growth.

Before moving on, I'd like to say something very important **"this is my opinion, based on my experience and my studies"**.

### What was the motivation behind this topic?

During the time I've been working as a developer, I've had the opportunity to do a lot of work where the focus itself was on how the end customer interacts with the website or system... And that was very good for me because I was able to develop a very critical way of thinking about some practices when I'm putting together a project of great complexity, and by great complexity I mean a project that depends a lot on the end customer's interaction.

And this critical sense made me start researching more about UX and above all seeing how the big IT companies solve these problems. By now, I should have given you a bit of the context of this post, but allow me to show you an example: One of the most common cases with developers when building the BackOffice ( the administrative part of the website or system ) is having mostly a bunch of tables with different actions... and note there's nothing wrong with having tables ( that's not the point and it never will be...), moving on, basically they have a user menu ( let's suppose), and after opening it they can list, edit, view and so on.

Well, this example I gave is a classic and you'll find it in almost every system if not all of them, what I want to analyze with you is the following: what value are you adding to the end user when they use your system?

It's good to pay attention to the fact that we can have two types of users in our system, the ones who like the system and that's why they use it, and the ones who, if they could, would never use it again... they simply use it because they can't change ( and that can be related to several reasons ).

I know, it's a very generic question and out of context it's really hard to answer, you might even be asking yourself what I mean by that. Well, my mission with this article is to explain something to you before asking you again, and if that's your case, for you to consider checking what you've been doing.

To start, I decided to go to google 😎 and type "what is UX?", you can try it if you want... I believe this research can and will always add some extra value even for you who are experienced in this case.

This topic is so interesting that if you look up what UX is in 3 different places, you'll get 3 different answers... So let's stick to the basics, which should do for now.

"Experiência do usuário, do inglês user experience, é o conjunto de elementos e fatores relativos à interação do usuário com um determinado produto, sistema ou serviço cujo resultado gera uma perceção positiva ou negativa." [User experience is the set of elements and factors related to the user's interaction with a given product, system or service, whose result generates a positive or negative perception.], according to our dear Wikipedia.

### Story time

There was a moment where I needed to redesign the contacts screen of [WeSender](https://www.wesender.co.ao/) because I wasn't very happy with what we currently had, and I thought I could improve it and deliver a better experience to the end user, so I decided to research how similar services handled that specific thing, and I grabbed a crap ton of examples... Some that I thought made no sense at all, others very 😒😒(I want that too), and it was in the flaws of the ones that made no sense and in the almost surreal ones that I started designing a screen ( I'm not a designer, it's good to make that clear here ). However, when I finished designing it, the first feeling I had was that it was really good! But after some time analyzing what I had done, I realized that what I had done didn't solve the software's problem... No matter how pretty that first design turned out.

And what was the software's problem in this case? It was sending messages... And yes, we had an area for sending messages just like many software products dedicated to sending the blessed messages. 😒, huh, the problem is sending messages... But there's a place to send messages? 😒 How is that a problem? 😒

" Keep reading ... " 😘

So what was the real problem with the design? Well, when I made that interface I forgot something I use a lot when I program... ** shortcuts ** ( And yes, it makes a real difference ) ... and maybe it's worth explaining that a shortcut is a shorter path than the **usual one**. And habit is the point!

Many times we find ourselves always doing the same thing. And we ignore that there are better ways to do that thing because we're used to doing it that way, and in the development world it's also common for this to happen. But this gets quite dangerous when you build things that your end user already has experience with, and an idea totally different from the one you made. Ex: Many times a simple option to edit the user without them needing to open the details already makes a huge difference. Why? Because they did what they wanted and didn't need to go around in circles to do it, I'll explore this example more later, so keep it in mind.

#### Relax a bit, the world isn't that serious.

But, since I'm enjoying the music I'm listening to, I'll mention one more critical point. This one usually happens when we work with APIs, and we get very focused on how the backend expects to receive or return the information, and from that point we start building our interface... In some cases we start inventing a bunch of "things" or we start thinking about certain tools to solve a problem that isn't necessarily a problem.

"The problem isn't always a problem, your lack of knowledge is more problematic than the problem in many cases." Acidiney Dias, 2020 😂😂😂😂😂

In some cases, just the fact that you know 70% of the tool you're using already lets you solve most of the cases that show up in front of you... There's a very old post I read when I wanted to learn more about [GraqhQL](https://graphql.org/) that said the following: "If you're running away from [REST](https://pt.wikipedia.org/wiki/REST) because you didn't find a way to solve what you're looking for (to solve), then the same will happen with everything you try to use.". What does that mean? It's not that [GraphQL](https://graphql.org/) is bad or anything like that... and it may be that it really solves what you're trying to solve better. But discrediting a tool because of your own inability creates an infinite loop of discrediting.

Even in the worst possible way, you have to find a way to solve your problem, because that shows your level of growth not with the platform, but at solving problems 🤗.

If you don't think you can, then I'm sorry to inform you, but you may have forgotten the focus of this wonderful world that is programming. 😒 So you just want the money then? Then you won't get rich '-'. ( If you do, you never read this comment )🙈

#### back to the context

In the specific case of WeSender, I stopped and started analyzing which points could really be shortcuts ( for the contacts area ), and to know which points could be shortcuts we first need to know what the goal of the tool is ( And look how interesting, at this point you can go and pick up one more really interesting concept whose basis comes down to _context_, let me know in the comments if you know which concept this is 😉) . In the case of [WeSender](https://www.wesender.co.ao/), which is a messaging service, it makes sense to have a shortcut to send messages from the contacts area, just like a phone book app lets you call a number from the phone book. Well, on this I believe we're agreed! Deep down everything is context, knowing what context you're in lets you create solutions that really help your end user. So, when I understood my context, I could take note that it makes sense for me to be able to send messages to one or multiple contacts from the contacts area, and that way it stops being simple decoration, and starts really helping people.

"Opening a parenthesis here..."

( At this point I could simply put the numbers the user wants to send to in a session and change page, but here I leave the reflection about the point I mentioned before. Does that make sense to you? Well, not to me. Because changing page is one more cost to send a message. And pay attention that the only thing they'll have to do is write what they want and then send it... So at this point, a modal is more fluid than moving to another page.

But if they need to do something more complex, like uploading a file to manipulate a template, it wouldn't make sense to use a modal... Because the action they're going to perform has more dependencies than a simple message ^^. )

When I stopped to analyze this situation, I realized that what [WeSender](https://www.wesender.co.ao/) had in common with those options I had seen and didn't like, was that both had a lot of areas that could be more interactive taking into account the goal of each app analyzed.

( I love google because of this, even [Google Contacts](https://contacts.google.com/)... manages to be so simple, but so interactive 🤗🤗)

And this opinion literally only started to form when I began looking at the solutions other people made, especially when other devs (acronym for developer) created certain areas limiting their imagination because they had to build them based on the information the backend was going to send or receive.

If you're frontend, let me tell you a secret... It's okay to use the same endpoint in two different places and/or use old information in case there's only one change ^^.

Looking at the backend as a source of truth can make things simpler (while developing) or more complex for whoever is going to use your system... Not analyzing what you're receiving or simply building something driven by the information the backend returns can be scary for the end user.

I'll give one more practical example of something I consider pretty dumb but people usually don't think about it, go figure why?! 😐

Many times when people build a feature to edit something, they expect that when you submit the edited information you send them all the fields, whether with the old information in case they weren't edited, or even empty, just because of the model they made([DTO](https://pt.wikipedia.org/wiki/Objeto_de_Transfer%C3%AAncia_de_Dados), which forces them to receive it)... And in some cases ( which I personally like more ) only sending what was actually changed. It may not seem like it but the way you ask something of a frontend person ends up limiting their imagination a lot about how they could do something, and they end up doing the "usual" ( pay attention that I'm not saying it's wrong, I'm saying there are more creative and more interesting ways ).

What's the point of needing to go to the general settings just to change my name? See? When I say "don't limit the frontend" I'm telling you to be creative, the frontend can do a lot of things even with few resources. Going to the general settings should only be when the end user really needs to change some more sensitive information that isn't necessarily available on the profile, for example.

This approach from the example above... Is used a lot by facebook ( when you want to change your photo for example, and be careful! For facebook, which works with **data**, your name is sensitive information, so everything is **context** ) and f6s or github ( To change your bio for example ) and I find it really amazing and transparent, because they have a longer path for you to make that change, but they also have what people use more easily. "The shortcuts"... And you can even cry that your shortcut isn't used... well, then it's because it's not a shortcut! ✌ Like it or not people are always looking for shortcuts, if it really were a shortcut, **you'd have people using it**.

A lot of devs, when designing interfaces, often let themselves be led by how the API was designed, like, if the API has a `/profile/update` route that receives 10 fields in the body, they create a route in the application to do that and done, the job is over, and it's at that point that you notice what each person is capable of.

As developers, we should always think about how we can make what we're doing simpler and that's not necessarily tied to the frontend but also to the backend ( But that's a subject for another article ). After all programming is literally making things easier, automating.

### My Dear Modals

Remember what I said, about opening a modal and not loading a new page, in the example above?

A: Time, to do a simple task.

" But take note, there are cons " 🙄

A lot of people are going to promise me a beating for this 😂😂😂😂😂, I'll be careful not to say something that compromises me 😥!

" Man, I don't even care, I'm going to say it anyway 😤, if you don't like it, go file a police report "

There are people who should be arrested for how many modals they have on their site, modals are a shortcut, yes! They're simple to use, yes! BUT THEY'RE NOT FOR EVERYTHING!

Notice something, a modal is an extra piece of information that stays on the page and works on top of the current page. In other words, the behavior of the current page indirectly affects the behavior of the modal.

What does that mean? IT'S SIMPLE, modals were conceived to be simple shortcuts to SIMPLE information! Like for example a notification, detailing some SIMPLE information and editing SIMPLE information.

" Keep it simple and stuped! "

Unfortunately people forgot about that because of how easy they are! I've already seen people using a modal to fill in like 20 fields in there 😑, man... Take it easy.

( If the shoe fits... I'm really talking about you, 😶😶 - you lazy bum ).

This isn't just a question of aesthetics, it's really one of user experience! Don't use if you don't need.

Modals are good for shortcuts, but when badly used, they can become a big headache, not only at the concept level, but also since it's information that will always exist on the page, careless use of it can negatively impact the perception of flow of your website or system... So be careful! Today that's not the subject, but I'll leave some links below for you to take a look 😎.

So, allow me to ask again... What value are you adding to your end user?

That's all for today folks, this subject is long ( I could talk about loading time, [offline first](http://offlinefirst.org/) and many other things, however, I wanted to leave a more generic reflection ), so I may write another part another day, being more specific about one subject.

Thanks to all 30 of you who voted on which of the articles to release first 🤗 you're amazing.

### Interesting resources

* [JAZZ - SPOTIFY](https://open.spotify.com/playlist/37i9dQZF1DWTbzY5gOVvKd?si=4J9hGW1-QAyhNl4TxukQUQd)
* [Frontend e backend](https://www.treinaweb.com.br/blog/o-que-e-front-end-e-back-end/)
* [Modal Or Not](https://medium.com/allenhwkim/modal-or-not-modal-3d65de64d82c)
* [Why We Should Avoid Modal Dialog](https://medium.com/allenhwkim/why-not-modal-84d9f5d7c646)
* [Best Practices for Modals / Overlays / Dialog Windows](https://uxplanet.org/best-practices-for-modals-overlays-dialog-windows-c00c66cddd8c)
* [Modality Is the One UX Concept That Most Designers Don’t Fully Understand](https://uxplanet.org/modality-the-one-ux-concept-you-need-to-understand-when-designing-intuitive-user-interfaces-e5e941c7acb1)
* [O que é UX?](https://www.organicadigital.com/blog/o-que-e-ux/)
* [Don Norman: O termo "UX"](https://www.youtube.com/watch?v=9BdtGjoIN4E&feature=emb_logo)
* [O que é UX – User Experience](https://www.hostinger.com.br/tutoriais/ux-o-que-e-user-experience/)
* [How You Are Destroying Your Creativity and Imagination](https://medium.com/@mikeschoultz/how-you-are-destroying-your-creativity-and-imagination-479a6d962c3b)

### Reviewed by

* [Aermany Dias](https://www.instagram.com/nany3a)
* [Márcio Quimbundo](https://github.com/marcioquimbundo)

Thank you so much 😍
