---
title: "Tornar o meu site rápido em 2G lento"
date: 2026-12-11T12:00:00.000+00:00
author: Acidiney Dias
summary: "Ninguém usa GPRS hoje em dia, eu sei. Mas tenho um passado de internet lenta, então testei o meu site no pior caso, 2G lento, e descobri que numa ligação assim cada ficheiro compete com aquele que o leitor está à espera."
tags:
  - Performance
  - Astro
  - Portfolio
  - Blog
featuredimg: "/assets/img/tornar-o-meu-site-rapido-em-2g-lento.png"
featuredimgWidth: 1600
featuredimgHeight: 1000
language: pt
legacyPath: /2026/12/11/tornar-o-meu-site-rapido-em-2g-lento/
translation: making-my-site-fast-on-slow-2g
---

A pergunta que deves estar a fazer é: porquê?

Ninguém hoje em dia tem uma conexão tão lenta quanto GPRS; e sim, eu sei disso, não moro na idade das pedras.

No meu artigo passado, [Refazendo o meu portfolio, outra vez](/pt/refazendo-o-portfolio-outra-vez/), eu tinha deixado claro que um dos pilares deste novo revamp era, acima de tudo, minimalismo e performance. Fiquei tão cansado de ter tanto bloat em coisas que poderiam ser simples, que decidi refazer e mudar a direção: antes era sobre o que eu era capaz de fazer, e hoje é mais sobre mim. Por ser mais sobre mim, eu quero que este blog e o portfolio sejam o mais performáticos possível.

Deixa-me partilhar um pouco mais da minha linha de pensamento. A primeira vez que de facto usei internet foi por volta de 2009-2010, quando o meu pai comprou um daqueles mini portáteis da Movicel (naquela época era muito forte, e tinha muitos planos fixes). Aquele pc veio com um modem ZTE 3G da Movicel.

Se bem me lembro, o 3G naquela época era novidade por conta da velocidade de até 2 Mbps (good old times), mas como não morava no centro de Luanda, acabava por ter velocidades muito baixas. Acho que só tínhamos de facto algo próximo de 1 Mbps quando estávamos na Vila de Viana.

Ou seja, eu tenho um background de usar internet lenta e ficar desesperado, pq não sabia se o saldo é que tinha acabado, se o site era muito pesado, ou se estava sem sinal (o que era comum). Mas ainda assim, naquela época, eu sinto que havia mais esforço para deixar os sites acessíveis a conexões lentas.

E aqui abro aspas: eu não acho que seja só a internet que tenha ficado mais pesada. Acho que os sistemas no geral têm ficado cada vez menos otimizados, pq hoje há muito mais memória para usar, muito mais velocidade de internet, os servidores estão mais próximos, então há menos latência.

Mas naquela época não havia nada disso, e ainda assim havia muito cuidado com os sites, com as apps.

Lembro-me de, ainda em 2018-19, dizer a um amigo que é mobile developer que eu nunca iria instalar as apps dele enquanto não fossem otimizadas, pq senão teria de andar à procura de espaço no meu telefone depois... Hoje quase nem vejo quanto pesa uma app quando a quero instalar, e assim como eu, muitos fazem o mesmo.

Pronto, voltando ao assunto principal.

Acredito que ficou claro o meu posicionamento quanto a software e otimizações, e logo a primeira versão que publiquei do meu novo portfolio já era até bem performática, como tinha dito no artigo anterior. Mas eu sabia que podia extrair mais. Havia mais espaço para melhorar, e ainda acredito que haja mais alguns ms que posso retirar.

Então desafiei-me: como é que o meu portfolio, super rápido na internet de hoje, se iria comportar em 2010, com a minha internet de 250~500 kbps em média? E para dizer a verdade não foi tão mau assim. Sim, vi por uns ms uma página branca e logo depois o conteúdo; as imagens, e o que carregar com prioridade, se calhar seriam o mais problemático. Então decidi ser mais ousado.

Criei um perfil com o pior caso que consigo imaginar hoje: 2G, 100 kbps, 2000 ms de latência (para dizer a verdade, primeiro testei com 4000 ms, mas há coisas que são difíceis de justificar, então acabei por reduzir).

Na prática, cada pedido espera 2 segundos antes do primeiro byte, e depois os dados chegam a 100 kbps, cerca de 12,5 KB por segundo. A essa velocidade, cada kilobyte custa 80 milissegundos. Uma imagem de 30 KB são dois segundos e meio só para ela.

## A primeira medição

Na primeira medição, na página inicial do portfolio, o texto apareceu aos 2,8 segundos. Até aí tudo bem. O problema foi a imagem principal, a captura de ecrã no destaque da página, que é a maior coisa que se vê quando a página abre. Essa só terminou de carregar aos 12,2 segundos. E isto numa página que, com tudo somado (HTML, CSS, imagens e scripts), pesa só 161 KB.

No texto não havia muito para ganhar. Só o pedido do HTML já gasta os 2 segundos de latência, e depois o HTML, que tem uns 12 KB, ainda leva quase um segundo a chegar a 100 kbps. Ou seja, o texto já aparecia praticamente o mais cedo possível. (Pelo menos na primeira página que abres. Quando começas a navegar pelo site a história é outra, mas isso fica para mais à frente.)

Onde havia margem era na imagem. Ela não demorava por ser grande, demorava pq estava a dividir a ligação com outros ficheiros que chegavam ao mesmo tempo.

## O que estava a atrasar a imagem principal

Depois de ver os 12,2 segundos, fui olhar com mais calma para o que carregava ao mesmo tempo que a imagem principal, e percebi uma coisa que numa internet normal nem se nota: tudo compete. Numa ligação rápida, carregar uma imagem antes do tempo não custa nada, mas em 2G cada ficheiro que chega cedo demais está de facto a roubar largura de banda àquele que quem está a ler quer ver.

Na página inicial encontrei três culpados (pequenos, mas culpados): a captura do telefone no destaque, com 15,9 KB, que carregava junto com a principal de 33,6 KB; o ficheiro com os logos da stack, 7 KB, para um bloco que fica lá em baixo na página; e o logo da Aubay, que ainda era um PNG de 3,8 KB.

Então fiz o mais simples: os logos da stack passaram a carregar só depois da página, o da Aubay virou um WebP de 1,5 KB, e a imagem principal passou a chegar aos 11,5 segundos em vez dos 12,2. Não é muito, eu sei, mas em 2G cada ms conta.

## A prioridade que não funcionou

Para a captura do telefone, eu fui logo para o óbvio, ou pelo menos o que eu achava que era óbvio: marcar a imagem com `fetchpriority="low"`, para o browser perceber que a principal era mais importante. Localmente não consegui confirmar nada, pq o servidor de pré-visualização usa HTTP/1.1 e aí o browser descarrega tudo em paralelo, seja qual for a prioridade, então fiz merge e fui ver em produção, já com HTTP/2.

E o resultado foi exatamente o mesmo. O Chrome até pediu a imagem com prioridade baixa, mas o Netlify mandou as duas ao mesmo tempo, e como a do telefone é mais pequena, continuava a terminar 1,2 segundos antes da principal. Ou seja, a dica não estava errada, só não serviu de nada aqui, e se eu não tivesse medido em produção, se calhar até hoje achava que tinha resolvido.

A solução acabou por ser simples: deixar de pedir. A captura do telefone passou a ficar dentro de um `<noscript>`, e um pequeno script só a junta à página quando a captura principal acaba de carregar. Se o JavaScript estiver desligado, o browser mostra o conteúdo do `<noscript>` como sempre, então nada desaparece.

No computador, a captura principal chega agora aos 10,3 segundos. No perfil de telefone passou de 8,3 para 7,7 segundos, pq também aí o servidor mandava as duas ao mesmo tempo.

Claro que isto tem um custo. A página passa a contar como carregada uns 2 segundos mais tarde no computador, e tudo o que deixei para depois do carregamento (preparar as páginas seguintes, os logos da stack) também chega mais tarde. Aceito esse custo, pq quem está a ler vê a imagem principal mais cedo, e é isso que importa.

## O blog estava pior

Se o portfolio já tinha os seus problemas, o blog estava bem pior.

- Os scripts de anúncios e de consentimento descarregavam cerca de 600 KB logo no primeiro carregamento, a competir com o artigo.
- Todas as imagens de um artigo descarregavam ao mesmo tempo que a capa. No último artigo, a capa só terminava aos 27 segundos, e a página demorava quase dois minutos a carregar no computador. Dois minutos!
- No telefone, o maior elemento da página inicial só era desenhado aos 83 segundos. E nem era o blog; era a mensagem de consentimento da Google, que chegava depois dos anúncios.

A primeira mudança foi carregar os anúncios e as estatísticas só depois de a página terminar de carregar. Numa ligação normal isso acontece em mais ou menos um segundo, então os anúncios quase não mudam. Em 2G, deixam de atrapalhar o artigo.

A segunda foram as imagens dos artigos. Tentei primeiro `loading="lazy"`, que em teoria devia bastar. Não bastou. Em ligações lentas o Chrome aumenta a distância a partir da qual começa a carregar as imagens lazy, e foi buscar as 7 ao mesmo tempo que a capa. Então fiz o mesmo que no portfolio: as imagens ficam num `<noscript>` e só entram na página depois de a capa chegar, ainda marcadas como lazy. O zoom ao clicar continua a funcionar em todas.

Aproveitei e trouxe também o favicon do portfolio. O blog ainda tinha os antigos, de 15 KB e 29,5 KB, contra 2,7 KB e 1,5 KB dos novos.

## Navegar sem voltar a baixar tudo

Lá atrás disse que no texto não havia muito para ganhar, e na primeira página que abres é verdade, os 2 segundos de latência ninguém tira. Mas havia outra coisa que me incomodava mais: como o site não é uma SPA, cada vez que eu navegava para outra página, o browser voltava a baixar tudo o que eu já tinha, e em 2G isso quer dizer pagar outra vez a latência em cada pedido. Eu queria resolver isso, então comecei a guardar em cache as páginas e as imagens que já visitaste, com um service worker, tanto no portfolio como no blog.

A ideia é simples: depois da página carregar, o browser regista o service worker, e a partir daí ele vai guardando as páginas que abres, o CSS e o JavaScript (os ficheiros do Astro, que têm um hash no nome e por isso nunca mudam), e as imagens e ícones. Os ficheiros com hash vêm logo da cache, sem ir à rede. As páginas e as imagens também saem da cache, mas ao mesmo tempo ele vai buscar a versão nova por trás, para a próxima vez já teres o conteúdo atualizado.

A outra coisa que fiz foi o prefetch das outras páginas, para abrirem o mais rápido possível. Depois da página carregar, o browser começa logo a buscar as páginas para onde os links apontam (no portfolio até as prepara por completo quando passas o rato por cima de um link). Isto só acontece se o browser suportar e se não tiveres o modo de poupança de dados ligado, pq não faz sentido gastar o saldo de alguém em páginas que se calhar nunca vai abrir. No blog fico-me pelo prefetch, sem preparar a página toda, por causa dos anúncios e das estatísticas, que iam contar visitas que não aconteceram.

Claro que eu tinha de medir isto também. Abri a mesma página três vezes seguidas, em 2G lento, uma vez com o service worker e outra com ele bloqueado (e entre visitas deixei a página acabar de carregar com calma, para o service worker ter tempo de guardar tudo).

Sem o service worker, a cache normal do browser ajuda muito pouco. A página inicial do portfolio continuou a demorar 10,1 segundos a carregar na segunda vez, contra 10,3 na primeira, pq o browser continua a fazer os mesmos 19 pedidos e cada um paga os 2 segundos de latência. No artigo do blog foi a mesma coisa, 7,5 segundos contra 7,7.

Com o service worker, a segunda vez no portfolio carregou em 0,3 segundos, e no artigo do blog em 0,2, sem a página esperar pela rede. De 10 segundos para menos de meio, na mesma ligação de 100 kbps.

Uma consequência disto, de que eu nem estava à procura, é que quem volta ao site mais tarde também ganha: as páginas que já visitou abrem logo, mesmo antes de a rede responder.

## O resultado

| Página                     | Antes (imagem / total) | Agora (imagem / total) |
| -------------------------- | ---------------------- | ---------------------- |
| Portfolio, computador      | 12,2 s / 12,2 s        | 10,3 s / 13,6 s        |
| Portfolio, telefone        | 8,3 s / 10,2 s         | 7,7 s / 10,6 s         |
| Artigo do blog, computador | 27,3 s / 114,7 s       | 7,7 s / 7,7 s          |
| Artigo do blog, telefone   | 27,1 s / 84,7 s        | 7,9 s / 7,9 s          |

Em cada célula, o primeiro número é quando a imagem principal aparece e o segundo é quando a página termina de carregar. Tudo medido em produção, em 2G lento, sem cache. Os 12,2 segundos vêm do primeiro relatório do Lighthouse. Os números do telefone no portfolio foram medidos depois da mudança dos logos, antes de a captura do telefone passar a esperar.

No portfolio dá para ver o custo de que falei: a imagem chega mais cedo, mas a página termina mais tarde, pq a captura do telefone e o resto agora esperam por ela. No blog, a imagem e a página terminam juntas, e a página do artigo passou de quase dois minutos para 7,7 segundos no computador.

O benefício de fazer target em conexões mais lentas, como o caso do 2G, é que as otimizações acabam por se refletir também em quem tem 5G ou um wifi mais rápido, ou seja, os dois acabam por ganhar.

Antes destas otimizações, o meu portfolio abria em ~280 ms, e agora abre em ~125 ms (sem cache, medido no DevTools do meu browser, na minha ligação).

Obrigado.
