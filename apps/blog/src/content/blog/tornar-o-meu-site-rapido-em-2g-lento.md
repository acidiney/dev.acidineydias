---
title: "Tornar o meu site rápido em 2G lento"
date: 2026-12-11T12:00:00.000+00:00
author: Acidiney Dias
summary: "No último artigo medi o site num telemóvel lento. Desta vez testei o pior caso, 2G lento, e descobri que numa ligação tão lenta cada ficheiro compete com aquele que o leitor está à espera."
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

Em [Refazendo o meu portfolio, outra vez](/pt/refazendo-o-portfolio-outra-vez/) medi o site no perfil de telemóvel lento do Lighthouse e a meta foi cumprida. Mas esse perfil não é o pior caso. Muita gente lê com dados móveis lentos ou caros, por isso medi também o pior caso.

O perfil que usei é o 2G lento. Cada pedido espera 2 segundos antes do primeiro byte, e depois os dados chegam a 100 kbps, cerca de 12,5 KB por segundo. A essa velocidade cada kilobyte custa 80 milissegundos. Uma imagem de 30 KB são dois segundos e meio só para ela.

## A primeira medição

Na página inicial do portfolio, o texto apareceu aos 2,8 segundos e a captura de ecrã principal, a maior coisa no ecrã, só aos 12,2 segundos. A página inteira tinha 161 KB.

O texto já estava no limite. 2 segundos de latência mais uma página de 12 KB deixam pouca margem. O problema era tudo o que chegava ao mesmo tempo que a captura.

O relatório também tinha ruído que vale a pena conhecer. Dizia que o servidor demorou 2000 ms a responder, mas isso era a latência simulada, não o Netlify. E apontava 360 KB de JavaScript por usar que não vinham do site. Vinham das extensões do meu browser. Para um relatório limpo, corre o Lighthouse numa janela anónima.

## Tudo compete

Numa ligação rápida, uma imagem que carrega cedo e ainda não é precisa não custa nada. Em 2G rouba largura de banda à que o leitor está à espera. Na página inicial havia três:

- A captura do telemóvel no destaque, 15,9 KB, a carregar ao mesmo tempo que a captura principal, 33,6 KB.
- O ficheiro com os logos da stack, 7 KB, para um bloco muito abaixo na página.
- O logo da Aubay, um PNG de 3,8 KB.

Os logos passaram a carregar depois da página, o logo da Aubay passou a um WebP de 1,5 KB, e a captura principal chegou aos 11,5 segundos em vez dos 12,2.

## A prioridade que não funcionou

Para a captura do telemóvel tentei primeiro o óbvio. Marquei-a com `fetchpriority="low"` para o browser dar prioridade à principal. Localmente não consegui confirmar nada, porque o servidor de pré-visualização usa HTTP/1.1 e o browser descarrega as imagens em paralelo seja qual for a prioridade.

Em produção, com HTTP/2, o resultado foi o mesmo. O Chrome pediu a captura do telemóvel com prioridade baixa, mas o servidor enviou as duas imagens ao mesmo tempo. Como a do telemóvel é mais pequena, continuou a terminar 1,2 segundos antes da principal. A dica não estava errada, só não mudou nada aqui. Só medir em produção mostrou isso.

A solução foi deixar de pedir. A captura do telemóvel passou a ficar dentro de um `<noscript>`, e um pequeno script só a junta à página quando a captura principal acaba de carregar. Com o JavaScript desligado, o browser mostra o conteúdo do `<noscript>` como sempre, por isso nada desaparece.

No computador, a captura principal chega agora aos 10,3 segundos. No perfil de telemóvel, passou de 8,3 para 7,7 segundos, porque também aí o servidor enviava as duas ao mesmo tempo.

Tem um custo. A página passa a contar como carregada cerca de 2 segundos mais tarde no computador, e tudo o que deixei para depois do carregamento, como preparar as páginas seguintes e os logos da stack, também chega mais tarde. Aceito, porque o leitor vê a imagem principal mais cedo.

## O blog estava pior

No blog, o mesmo teste mostrou problemas maiores.

- Os scripts de anúncios e de consentimento descarregavam cerca de 600 KB no primeiro carregamento, a competir com o artigo.
- Todas as imagens de um artigo descarregavam ao mesmo tempo que a capa. No último artigo, a capa só terminava aos 27 segundos, e a página demorava quase dois minutos a carregar no computador.
- No telemóvel, o maior elemento da página inicial era desenhado aos 83 segundos. Não era o blog. Era a mensagem de consentimento da Google, que chegava depois dos anúncios.

A primeira mudança foi carregar os anúncios e as estatísticas só depois de a página terminar de carregar. Numa ligação normal isso acontece em cerca de um segundo, por isso os anúncios quase não se mexem. Em 2G, deixam de atrapalhar o artigo.

A segunda foram as imagens dos artigos. Tentei primeiro `loading="lazy"`, que devia bastar. Não bastou. Em ligações lentas o Chrome aumenta a distância a que começa a carregar as imagens lazy, e foi buscar as 7 ao mesmo tempo que a capa. Acabei por fazer o mesmo que no portfolio. As imagens ficam num `<noscript>` e só entram na página depois de a capa chegar, ainda marcadas como lazy. O zoom ao clicar continua a funcionar em todas.

Trouxe também o favicon do portfolio. O blog ainda tinha os antigos, de 15 KB e 29,5 KB, contra 2,7 KB e 1,5 KB.

## O resultado

| Página | Imagem principal, antes | Imagem principal, agora |
|---|---|---|
| Portfolio, computador | 12,2 s | 10,3 s |
| Portfolio, telemóvel | 8,3 s | 7,7 s |
| Artigo do blog, computador | 27,3 s | 7,7 s |
| Artigo do blog, telemóvel | 27,1 s | 7,9 s |

Tudo em produção, em 2G lento, sem cache. Os 12,2 segundos vêm do primeiro relatório do Lighthouse. Os 8,3 segundos no telemóvel foram medidos depois da mudança dos logos, antes de a captura do telemóvel passar a esperar. No blog, a página do artigo termina agora de carregar aos 7,7 segundos no computador, contra quase dois minutos antes.

## O que falta

O texto continua a aparecer por volta dos 2,8 segundos, e esse é o limite com 2 segundos de latência. No portfolio, o que sobra é o tempo que a própria captura principal demora a passar por 100 kbps, 34 KB no computador e 14 KB no telemóvel.

No blog, os anúncios continuam a carregar depois da página. Um teste que fica a observar mais tempo, como o Lighthouse, ainda pode contar a mensagem de consentimento como o maior elemento no telemóvel. E os comentários continuam a ser o maior custo quando alguém chega ao fim de um artigo.

A lição que tiro disto é simples. Numa ligação lenta, decidir quando cada ficheiro carrega importa tanto como o tamanho. E uma dica ao browser é só uma sugestão até medires o que o servidor faz de facto com ela.

Se o teu site tem truques para redes lentas, deixa-os nos comentários.

Obrigado.
