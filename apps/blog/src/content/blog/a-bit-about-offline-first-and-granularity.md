---
tags:
- Programming
- JavaScript
- IndexedDB
title: A bit about offline first and granularity!
date: 2020-09-26T23:00:00.000+00:00
author: Acidiney Dias
featuredimg: "/assets/img/dados.png"
featuredimgWidth: 8687
featuredimgHeight: 5540
summary: "Today I'm writing about a topic I did a POC on, to understand how this whole song and dance that is offline first could work ( This topic is absurdly big, what I'm bringing today is just a piece of it ). If you're interested in knowing more about it, we can exchange some ideas in the comments section below \U0001F609."
language: en
translation: um-pouco-sobre-offline-first-e-granularidade
legacyPath: /2020/09/26/a-bit-about-offline-first-and-granularity/

---
> Hey, all good?

\**_Note: I'm experimenting with some ideas on how to write more interactive articles, so I'm going to write this article using the storyline methodology, meaning I'll add a character who questions some points of the article, which may or may not be points you have doubts about _**😉. _I'll call this character Joãozinho._

It's me again, writing another article in the early hours of the morning... It's been a while since I came by here, I've been thinking about some things, and soon I'll be very happy to announce them 🤪.

Today I'm writing about a topic I did a PoC on ( Proof of concept ), to understand how I could make this whole song and dance that is offline first work ( This topic is absurdly big, what I'm bringing today is just a piece of it ). If you're interested in knowing more about it, we can exchange some ideas in the comments section below 😉.

So, what I'm bringing you today is the experience of doing this PoC ( I had very little time to do it but I think the result was quite satisfying for the goals I wanted to reach ).

But before getting into this article about my experience, I'm going to introduce the topic so that we can all be on the same level about what this article is about at the end of the day... An example for the more distracted ones is facebook,** surely you've had a moment when you were connected to the Internet and needed to turn the internet off, but, could still access the information you already had? **

\[Joãozinho\]: 🧐 But Acidiney that's cache !!!!

_( Cache is all the data you already have in memory, which means it can disappear easily if you clear it, or, if its expiry time runs out), capiche? 🤓_

A: Well well, 😏 we've got a Sherlock Holmes... Yes Joãozinho, it's cache... Cache is a resource that's used a lot when it comes to offline first. Many times people end up solving most of their problems just by using cache.

Basically it doesn't really matter how you apply it and what techniques you use to make your site or app offline first because you'll consume some resource of your client for that ( the end user's phone, pc or even stove ). In other words, offline first is actually about having a certain granularity of data between the server and the client.... During my research I saw that there are already "many" catalogued ways... There's no best way to do it, what there is is the best way for your project, each project has its specific needs, it's up to the developer to identify them, and apply the best solution to their problem.

So far so good? easy?

\[ Joãozinho \]: 🤨 This talk is very pretty, but how can I actually do this thing?

Well, without taking credit away from anyone I believe that doing offline in mobile or desktop apps is simpler than doing it on a web page... especially because you can at least raise the reliability of the data by one level and not have to put those red warning texts that facebook or twitter or whatever shows when you open the browser's dev tools.

Why do I think that? simple, permissions, unfortunately there isn't much to be done about it, not now and honestly I don't believe we'll ever have it. But okay, let's use the resources we have on the web then.

( For those looking for how to do offline first on mobile, unfortunately I can't help because it's not my interest yet ).

## What I used in the PoC

Well whenever I do something I put in at most three things for me to review or learn, especially in these side-projects (study projects) , this time I used:

* [Svelte](https://svelte.dev/) ( frontend )
* IndexedDB ( using Dexie )
* Proxy ( I made a really cool video about it on my \[[YT](https://www.youtube.com/watch?v=Oh8dX3eza-U)\] )
* EXPRESS with SQLITE ( backend )

## Svelte

It's a front end framework, like Vue / React / Angular.... Its big differentiator is that it doesn't use that Virtual DOM stuff, and others… And it uses the native web technologies to make it happen.

Actually I followed the launch last year, and had read something but the framework was still a baby and sapper wasn't even complete so I kind of put it aside..

So I decided to bring it back to life in this micro project and I think it turned out really cool ^^

## IndexedDB

So, for the browser I could have used LocalStorage To store the data and maybe it would have been easier… But since the goal was for this to be a PoC that would use an absurd amount of data in a real scenario, I preferred to go with IndexedDB, to resemble an environment similar to production and to learn more about how it works... and let me tell you something... WHAT AN AWFUL THING 😫😫.

\[ Joãozinho \]: So you don't recommend using IndexedDB?

Look, giving you a spoiler, if you're going to use it natively no, I don't recommend it! The

IndexedDB API, is very confusing and we still have the problem of each browser implementing the API however it finds more interesting. So I recommend using a wrapper to make the code uniform, some solutions are [pouchdb](https://pouchdb.com/) and [dexie](http://dexie.org/), use whichever you find more suitable. For this PoC I used Dexie.
```js
    // offline.mjs
    export const select = () => db.todos.toArray()
```
Something really cool about IndexedDB at least Chromium's is that it's well optimized and quite smart when it comes to doing inserts and such... it definitely made my work simpler.

### Proxy

The video on YT explains better what it is... but for now understand that a proxy is basically a road and this road can take you through several paths until you reach your final destination.

_(🥱 I'm proud of this definition OMG 😱😱😱😱😱)_

#### Where I used it

I used it as a switch between calling the methods that communicate with the server and the methods that communicate with the Local DB.
```js
    // network.mjs
    
    import online from './online/index.mjs'
    import offline from './offline/index.mjs'
    
    const target = {
      online,
      offline
    }
    
    const checkNetworkState = () => navigator.onLine
    
    const handler = {
      get: function (obj, prop) {
        if (checkNetworkState()) return obj.online[prop]
        return obj.offline[prop]
      }
    }
    
    let api = new Proxy(target, handler);
    
    export default api
```

Basically if I call the `getTodos()` method of `api` it will check whether I'm connected or not ( to the internet )... and if so it will run the method with that name that's inside the methods I made available in the online module... with the `fetch` and all the hustle, otherwise it will look for and run the method from the API of offline methods I made available and do a select on the indexedDB DB.

***

As for Express and Sqlite there's not much to say, it's just for the backend really...

***

Now that you already know the secret of my PoC which was basically the use of the `proxy`, it's simpler to explain the features. For this PoC I made a simple TODO APP.

### Retrieving data

Basically when I'm connected to the Internet I always update my local DB with the new information:

_\[ Something cool you can do here is run a recurring update logic to make sure the client's machine is always up to date \]_
```js
    // online.mjs
    import { API_URL } from '../../../constants.mjs'
    import { insertData } from '../../database/index.mjs'
    
    module.exports  = {
      /**
       * Retrive all todos from server
       * And save into local database
       */
      todos: () => {
        return fetch(API_URL)
          .then(requestModifier)
          .then((data) => data.map(todo => ({
            ...todo,
            diff: false
          })))
          .then(insertData)
      },
      // ...
    }
```
I'll explain the `diff` in a moment, for now forget about it.

![](/assets/img/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f64736673666364796f2f696d6167652f75706c6f61642f76313630313539333438302f41636964696e6579446961732e6d652f323032302d31302d32372d637269616e646f2d756d612d706f632d64652d6772616e756c617269646164.png)

When offline...
```js
    // offline.mjs
    import { select } from '../../database/index.mjs'
    
    module.exports  = {
      /**
       * Get all todos from local database
       */
      todos: function () {
        console.log('[Database]> Query local data')
        return select()
      },
      // ...
    }
 ```
 ```js
    // database.mjs
    
    /**
     *
     * Receive an array and save into local database
     *
     * @param { object[] } todos
     * @param { string } todos.todo
     * @param { boolean } todos.done
     */
    export const insertData = async (todos) => {
      db.todos.bulkPut(todos)
        .then(() => {
          console.log('[Database]> Updated')
        })
      return todos
    }
  
    /**
     * Returns an array of todos from local database
     *
     * @return { object[] }
     */
    export const select = () => db.todos.toArray()
```
    
```html
    <!-- app.svelte -->
    <script>
      import network from "../assets/js/resources/network/index.mjs";
      import { onMount } from "svelte";
    
      let todos = [];
    
      async function getTodos() {
        todos = await network.todos();
      }
    
      onMount(getTodos);
    </script>
```
![](/assets/img/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f64736673666364796f2f696d6167652f75706c6f61642f76313630313539333438302f41636964696e6579446961732e6d652f323032302d31302d32372d637269616e646f2d756d612d706f632d64652d6772616e756c61726964-3.png)

At first I had used that helper svelte has for calls, in the template `#await`, but after a while it stopped working for me... maybe there's some way to keep using it ... but in my context and with my skills with it I didn't find one so I went the hooks way, which is the normal one and such.The problem it wasn't solving was when I needed to sync and update the list....

_\[ The problem it wasn't solving was when I needed to sync and update the list.... \]_

### Modifying the data

Well, now that I already have the data listed nicely and my DB already updated it was time to modify this data... So far easy... it was one method in online, another in offline and an update in my `database.mjs`.
```js
    //online.mjs
    // ... imports
    import { updateTodoLocal } from '../../database/index.mjs'
    
    module.exports = {
      // ...
      /**
       * Change state of todo, and after update local database
       *
       * @param { number } id
       */
      updateTodo: (id) => {
        return fetch(API_URL + `/${id}`, {
          method: 'PUT'
        })
          .then(requestModifier)
          .then(todos => todos.map(todo => ({
            ...todo,
            diff: false
          })))
          .then(updateTodoLocal)
      }
    }
```
```js
When offline...

    // offline.mjs
    import { updateTodoLocal } from '../../database/index.mjs'
    import event from '../../eventjs'
    
    module.exports = {
      //...
    
      /**
       * Update `done` of todo locally and emit reload event
       * 
       * @param { number } id
       * @param { boolean } done
       */
      updateTodo: (id, done) => {
        done = !done
        updateTodoLocal([{ id, done, diff: true }])
        event.emit('reload') // I used mitt for this event to propagate the event that updates the todo list
      }
    }
```

the `event.emit` is what comes from [mitt](https://github.com/developit/mitt) it's an event emitter quite similar to `vue.$emit` I super recommend it.. I used it to send the instruction to update the whole list on the frontend when the change is made, that's because unlike the server which returned me the new state of the row and I did the update in the local database, when using the local db which is synchronous it updates the database but the interface keeps the previous data, which means that if you try to change the state it keeps updating to the previous data, which is annoying.
```js
    // database.mjs
    
    /**
     *
     * Get an array of todos and update in local database 
     *
     * @param { object[] } todos
     * @param { number } data.id
     * @param { string } data.done
     * @param { boolean } data.diff
     */
    export const updateTodoLocal = (todos) => {
      todos.forEach(todo => {
        db.todos.where('id').equals(todo.id).modify({ done: todo.done, diff: todo.diff ? 1 : 0 });
      });
    }
```
For some very strange reason in dexie when you do queries and apply a boolean in the where it throws an error so I had to turn the diff into `0 and 1`.
```html
    <!-- app.svelte -->
    <script>
      import network from "../assets/js/resources/network/index.mjs";
    
      function onChange(id, done) {
        network.updateTodo(id, done);
      }
    </script>
    
    <main>
      <table class="table is-striped mgh-auto">
        <thead>
          <tr>
            <th>#</th>
            <th>Todo</th>
            <th>State</th>
            <th>Actions</th>
          </tr>
        </thead>
        {#each todos as todo}
            <tr>
              <td>{todo.id}</td>
              <td>{todo.todo}</td>
              <td>
                <input
                  type="checkbox"
                  checked={todo.done}
                  on:change={() => onChange(todo.id, todo.done)} />
              </td>
            </tr>
        {/each}
      </table>
    </main>
```
Svelte's API (usage interface) drinks a lot from Vuejs and React so it was pretty chill to see things and apply them.

### Creating a new todo

The dilemma here was knowing how do I know this data is new? Like, the diff helps me know it was modified and the backend expects it to do an update, but if a new one was created how will it know?

_Remember that these analogies, are for the scenario where the user did some actions offline and needed to sync later... _

I solved this by adding one more key in indexedDB called **created**, which only exists when the user is created.
```js
    /// online.mjs
    
    // ... imports
    import event from '../../event.js'
    
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    
    module.exports = {
      // ...
      createTodo: (todo) => {
        return fetch(API_URL, {
          method: 'POST',
          body: JSON.stringify({
            todo
          }),
          headers: myHeaders
        })
        .then(() => {
          event.emit('reload') // I used mitt for this event to propagate the event that updates the todo list
        })
      }
    }
```
```js
When offline ...

    /// offline.mjs
    
    // ... imports
    import { insertData } from '../../database/index.mjs'
    import event from '../../event.js'
    
    module.exports = {
      // ...
      createTodo(todo) {
        return (new Promise(function () {
          insertData([{ todo, created: 1, diff: 1, done: 0 }])
          event.emit('reload') // I used mitt for this event to propagate the event that updates the todo list
        }))
      }
    }
```
![](/assets/img/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f64736673666364796f2f696d6167652f75706c6f61642f76313630313539333438302f41636964696e6579446961732e6d652f323032302d31302d32372d637269616e646f2d756d612d706f632d64652d6772616e756c61726964-4.png)

_Here I passed `diff` with the value `1`, but it could be `true`, because I had already handled it in there... I got carried away ... And as for the interface being outdated compared to the local database `mitt` sorted it out._

I won't put the database code because I already sent it once... I just re-used it here 😉.
```html
    <!-- app.svelte -->
    <script>
      import network from "../assets/js/resources/network/index.mjs";
    
      let todo = "";
      let errorMessage = "";
    
      function onClick() {
        network.createTodo(todo).then(() => {
          todo = "";
        });
      }
    </script>
    
    <main>
      <div class="mb-3">
        <input required minlength="1" type="text" bind:value={todo} />
        <span class="error-message">{errorMessage}</span>
        <button on:click={onClick}>Create todo</button>
      </div>
    </main>
```
I thought about validating more but then I got lazy lol, sorry.

\[ Joãozinho \]: Lazy 😑!

### Deleting information.

Well, here we have a trap... or maybe not... I don't know lol it's 4am, and I haven't slept yet.

The delete flow is quite normal when you're online, but when you're offline is when you have to be careful because you don't delete the data (**NEVER DELETE**), because when it's time to sync the server needs to know that that data was deleted, so it can carry on.
```js
    // online.mjs
    
    import { removeTodo } from '../../database/index.mjs'
    
    module.exports = {
      // ...
    
      /**
       * Remove todo from server, and emit reload event
       * 
       * @param { Number } id
       */
      deleteTodo: (id) => {
        return fetch(API_URL + `/${id}`, {
          method: 'DELETE'
        })
          .then(requestModifier)
          .then(() => {
            removeTodo(id)
            event.emit('reload')
          })
      },
    }
```
When offline ...
```js
    // offline.mjs
    import { updateTodoLocal } from '../../database/index.mjs'
    
    module.exports = {
      // ... 
      /**
       * When client is offline the logic is not remove but set a removed field to true
       * Will be removed in next sync
       *
       * @param { number } id
       */
      deleteTodo(id) {
        updateTodoLocal([{ id, removed: 1, diff: true, done: 1 }])
        event.emit('reload')
      },
    }
```
I solved the problem simply by adding a `removed` property which is also a boolean.

_Both in the context of created and of removed, they need special attention at the backend level to know how to process this information._
```js
    // database.mjs
    
    /**
     * Remove an todo from local database
     *
     * @param { number } id
     */
    export const removeTodo = (id) => {
      db.todos.where('id').equals(id).delete()
    }
```
And in the view I did a simple if to only list what wasn't removed.
```html
    <!-- app.svelte -->
    {#if !todo.removed}
      <tr>
        <td>{todo.id}</td>
        <td>{todo.todo}</td>
        <td>
          <input
            type="checkbox"
            checked={todo.done}
            on:change={() => onChange(todo.id, todo.done)} />
        </td>
        <td>
          <button on:click={() => onDelete(todo.id)}>Delete</button>
        </td>
      </tr>
    {/if}
```
![](/assets/img/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f64736673666364796f2f696d6167652f75706c6f61642f76313630313539333438322f41636964696e6579446961732e6d652f323032302d31302d32372d637269616e646f2d756d612d706f632d64652d6772616e756c61726964-2.png)

With that I closed the basic methods...

The point now was to add the mechanism that syncs automatically when the user is offline and goes online for some reason…

### Sync

Well, for that an event listener called online, it watches the change in network state of the client's computer, and it's only called when the client, is connected to the internet again.
```js
    // network.mjs
    window.addEventListener('online', function () {
      api.sync()
    })
```
Basically when it's online it asks to sync by calling the `sync` method which only exists in `online.mjs`, I could even standardize it and add it to `offline.mjs` too, but honestly, I don't believe that for a PoC it's really a game changer.

So, basically this function does this here:
```js
    // online.mjs
    import { deleteAll } from '../../database/index.mjs'
    
    module.exports = {
      // ...
    
      /**
       * Syncronise local database with server and vice versa
       */
      sync: async () => {
        console.log('[app]> sync...')
    
        const todosWithDiff = await diffData()
    
        return fetch(API_URL, {
          method: 'PATCH',
          body: JSON.stringify({
            todos: todosWithDiff
          }),
          headers: myHeaders
        })
          .then(requestModifier)
          .then(todos => todos.map(todo => ({
            ...todo,
            diff: false
          })))
          .finally(() => {
            deleteAll() // Removes all the todos registered locally, before updating
            event.emit('reload') // I used mitt for this event to propagate the event that updates the todo list
            console.log('[app]> sync end :-)')
          })
      }
    }
```
And this is where everything fits together, the `diff`, `removed` and `created` properties, which until then existed with no purpose. Basically I send all the rows that were modified to the server, these rows can be updates, deletes or create, I know that on the frontend through the diff.
```js
    // database.mjs
    
    // Returns all the todos with diff set to true or 1 in other words ^^
    export const diffData = () => db.todos.where('diff').equals(1).toArray();
    
    // Maybe there's another way to do this with dexie, but I didn't see it in the docs... so I just went for it here lol
    export const deleteAll = async () => {
      await db.todos.where("done").anyOf(1, 0).delete()
    }

and on the server I have my method that receives and handles each specific update case in the file.

    // somewhere in the backend
    app.patch('/todos', function (req, res) {
      const { todos = [] } = req.body
      todos.forEach(todo => {
        if(todo.created) {
          db.create({ todo: todo.todo, done: todo.done })
          return
        }
    
        if (todo.removed) {
          db.delete(todo.id)
          return
        }
    
        db.update({ done: todo.done }, todo.id)
      });
      return res.json(todos)
    })
```
![](/assets/img/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f64736673666364796f2f696d6167652f75706c6f61642f76313630313539333438322f41636964696e6579446961732e6d652f323032302d31302d32372d637269616e646f2d756d612d706f632d64652d6772616e756c61726964-1.png)

**_![](/assets/img/68747470733a2f2f7265732e636c6f7564696e6172792e636f6d2f64736673666364796f2f696d6167652f75706c6f61642f76313630313539333438322f41636964696e6579446961732e6d652f323032302d31302d32372d637269616e646f2d756d612d706f632d64652d6772616e756c617269646164.png)_**

**_Note: For this PoC I didn't consider the Database Lock scenario, that is two devices using it and both updating, by simply trusting the client this can leave the server's data out of date... To solve this, I would use a versioning system similar to `git`'s or close to it, for the clients... so as to be able to know which version they intend to modify the data of... But that's a topic for another article. ^^_**

After receiving the update confirmation from the server, the frontend deletes all the previous data and reloads the local database by sending a `reload` event (An ajax call to update the data on the screen, not a page refresh for the love of God lol) to the observer that will run that call.

And that's it,

A brief summary of what doing the PoC was like... I hope you liked it and learned something from me ^-^.

### Useful links

* [Project link on Github](https://github.com/acidiney/DATABASE-GRANULARITY)
* [Dexie](https://github.com/acidiney/acidiney.github.io/blob/master/content/dexie.org)
* [Design guide to offline first apps](https://hasura.io/blog/design-guide-to-offline-first-apps/)
* [Offline first](http://offlinefirst.org/)
* [Playlist Soul Coffee](https://open.spotify.com/playlist/37i9dQZF1DXaXDsfv6nvZ5?si=AWai2ghyRSSngJPf4rGOyg)

I'd like to thank [Jovany Négocio](https://twitter.com/jovanynegocio) for the tips he gave me about the article...

Bye Bye...

Acidiney Dias
