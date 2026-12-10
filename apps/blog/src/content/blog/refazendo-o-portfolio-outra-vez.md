---
title: "Refazendo o meu portfolio, outra vez"
date: 2026-12-09T12:00:00.000+00:00
author: Acidiney Dias
summary: "Seis anos depois da parte 1, refiz o portfolio e o blog outra vez. Em 2020 a pergunta era que ferramenta usar. Desta vez foi o que o site precisa de fazer e quanto custa cada decisão."
tags:
  - Portfolio
  - Astro
  - Performance
  - Acessibilidade
  - Blog
featuredimg: "/assets/img/refazendo-o-portfolio-outra-vez.png"
featuredimgWidth: 1600
featuredimgHeight: 1000
language: pt
legacyPath: /2026/12/09/refazendo-o-portfolio-outra-vez/
translation: rebuilding-my-portfolio-once-again
---

Em maio de 2020 escrevi [Refazendo meu portfolio parte 1](/pt/refazendo-meu-portfolio-parte-1/) e prometi uma segunda parte que nunca escrevi. Seis anos depois volto ao tema com outra pergunta. Em 2020 queria saber que ferramenta usar. Hoje quero saber o que este site precisa de fazer, e o que pode deixar de fazer.

O portfolio antigo cumpria bem aquilo que eu queria mostrar na altura. Onde tinha trabalhado, as tecnologias que usava, os projetos open source em que participava, os artigos que escrevia.

![Uma das versões antigas do portfolio](/assets/img/portfolio-2026/antes.webp)

O que mudou fui eu, e aquilo que quero mostrar. Queria algo minimalista, que me explicasse logo no início. Primeiro quem sou e o que faço hoje, depois a experiência, e só depois aquilo em que ando a trabalhar, como a [TauView](https://tauview.app), o [Hito](https://acidineydias.dev/pt/projects/hito/) e o [Fidibeki](https://acidineydias.dev/pt/projects/fidibeki/). Por isso a primeira decisão foi sobre a ordem das coisas, antes de qualquer escolha técnica. O que não servisse essa ordem saía.

Daí vieram os requisitos. HTML estático e o mínimo de JavaScript possível. Contraste medido e navegação completa por teclado. Um layout pensado para o telemóvel desde o início. Um site que pessoas e agentes de IA conseguissem ler. Um só design para o portfolio e para o blog. E um objetivo de performance escrito antes de começar, carregar em menos de 300 milissegundos mesmo num telemóvel lento. Esse número obrigou-me a perguntar o custo de cada coisa que queria adicionar.

Comecei pelo design, no Claude Design, já que não tinha uma ideia muito clara e queria testar o máximo possível. A página de stack teve três versões até chegar a uma lista simples de ferramentas com os seus logos. Foi também no design que fiz a primeira revisão de acessibilidade e corrigi o que falhava.

![O desenho da página inicial, antes de existir código, ainda com espaços para os vídeos dos projetos](/assets/img/portfolio-2026/design-inicio.webp)

Além dos ecrãs, o design deixou uma especificação com duas partes. A primeira era um sistema de design com as cores e o contraste medido nos dois temas, uma escala de tipografia curta, uma escala de espaçamentos e uma grelha de 12 colunas.

![As cores do sistema de design, com o contraste de cada uma em modo claro e escuro](/assets/img/portfolio-2026/design-sistema.webp)

A segunda era o registo de todas as animações. Cada uma tinha a sua duração, a sua curva, o comportamento quando o sistema pede menos movimento, e o código. Com quatro durações e duas curvas decididas antes, o site anima sem nenhuma biblioteca de animação, só com CSS e as transições do próprio browser.

![O registo das animações, começando pela troca de tema](/assets/img/portfolio-2026/design-animacoes.webp)

Na implementação deixei o Nuxt e passei para Astro. O blog já usava Astro, e como queria os dois com o mesmo design, fazia sentido ficarem também no mesmo framework. Ajudou que o Astro gera HTML estático e só envia JavaScript para o browser quando um componente o pede. Em troca perdi a navegação de uma single-page app, e compensei-a com as transições entre páginas do browser, que funcionam com links normais e que os browsers sem suporte ignoram. Hoje o HTML da página inicial tem cerca de 11 KB comprimido, com o CSS incluído e sem nenhum ficheiro JavaScript para descarregar.

Na arquitetura, mantive o portfolio e o blog separados. O blog tem anúncios e comentários, e o portfolio, onde me apresento profissionalmente, não tem nenhum dos dois. Por isso continuam a ser duas aplicações, com deploys independentes, no mesmo repositório e com um pacote de design partilhado. Cada uma só faz deploy quando muda ela própria, o pacote partilhado ou as dependências.

Esse pacote não estava no plano inicial. Com o blog já no novo design, comecei a notar que o fundo do modo claro não era bem o mesmo. Depois as cores, depois as fontes e os espaçamentos. Cada aplicação tinha a sua cópia dos valores, e as cópias iam-se afastando. Passei os valores para um só pacote, que os dois sites usam.

O blog publica a lista de artigos em JSON, com a versão do formato. O portfolio lê essa lista durante o build e, se o blog não responder, o build continua sem essa secção. O preço é que um artigo novo só aparece no portfolio depois do próximo build do portfolio. Aceito isso de bom grado, porque o portfolio deixa de depender do blog estar no ar. O tema segue a mesma ideia. Fica guardado num cookie do domínio principal, que os dois sites leem, e não no armazenamento local de cada um, que outro domínio não consegue ver.

Decidi também que cada leitor vê apenas a sua língua. As duas versões de um artigo ficam ligadas entre si e marcadas para os motores de pesquisa. Misturar línguas numa só lista seria mais fácil de construir, e pior para quem lê. O custo foi traduzir os artigos antigos, alguns de 2020.

Nenhum link antigo podia partir. O blog teve várias estruturas de endereços ao longo dos anos, e há links para esses artigos espalhados pela internet. Hoje cada endereço antigo redireciona de forma permanente para o novo, mais de cem regras ao todo, e os comentários antigos continuam nos artigos certos.

Boa parte do trabalho foi retirar coisas. A secção de open source repetia o que cada projeto já aponta no GitHub. A lista de experiências mostra as três mais recentes, e o resto está no CV. A pesquisa do blog não funcionava, e preferi tirá-la a deixá-la partida. Da página de stack saíram as ferramentas que já não uso.

No lugar disso entrou contexto. Cada projeto tem a sua página, com o problema, o que construí e imagens do produto. E cada empresa onde trabalhei tem um cartão com uma frase sobre o que era, porque um nome como Kianda Stream não diz nada a quem não a conheceu.

![A página da TauView no novo portfolio](/assets/img/portfolio-2026/projeto.webp)

O site também foi feito para ser lido por máquinas, com um `llms.txt` na raiz, dados estruturados, sitemap e a lista de artigos em JSON. Se um assistente lê mal o site, descreve-me mal.

As regras ficaram no build. O build do portfolio falha se alguma página tiver as etiquetas de pesquisa erradas ou se o sitemap não bater certo. O blog tem testes unitários, verificações do que é gerado e testes no browser, em desktop e telemóvel. Esses testes confirmam, entre outras coisas, que cada artigo está ligado à sua tradução e que os redirecionamentos antigos existem.

No fim, medi. Num telemóvel lento simulado, as páginas começam a aparecer em cerca de 0,2 segundos, sem nada a mudar de lugar enquanto carregam, e um artigo do blog pesa menos de 20 KB no primeiro carregamento. Objetivo cumprido.

![Relatório do Lighthouse da página inicial](/assets/img/portfolio-2026/lighthouse.webp)

A medição mostrou também que o peso estava no que o leitor não via. Os logos dos cartões das empresas, que só aparecem ao passar o rato, eram metade do peso da página inicial. A imagem principal da página de projetos carregava tarde, por estar marcada como secundária. Já corrigi as duas coisas. Os comentários continuam a ser o maior custo, cerca de 800 KB quando o leitor chega ao fim de um artigo. Por agora aceito-o, porque são os comentários que guardam a história do blog. Mas é a próxima coisa que quero resolver.

![O novo portfolio](/assets/img/portfolio-2026/depois.webp)

Em 2020 escolhi o Nuxt sem nenhum motivo especial, só porque queria conhecê-lo melhor. Desta vez cada escolha teve de justificar o seu custo. O resultado é um site mais pequeno, focado naquilo que quero mostrar hoje.

Se encontrares alguma coisa partida, ou se discordares de alguma destas decisões, deixa nos comentários.

Obrigado.
