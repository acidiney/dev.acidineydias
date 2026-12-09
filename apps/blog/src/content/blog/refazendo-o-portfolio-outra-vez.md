---
title: "Refazendo o meu portfolio, outra vez"
date: 2026-12-09T12:00:00.000+00:00
author: Acidiney Dias
summary: "Em 2020 escrevi a parte 1 de como refiz o meu portfolio e a parte 2 nunca chegou. Seis anos depois, refiz tudo outra vez. Neste artigo conto porquê, quais eram os objetivos, as decisões que tomei pelo caminho e os desafios que apareceram."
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

> Opa, boas?

Em 2020 escrevi um artigo chamado [Refazendo meu portfolio parte 1](/pt/refazendo-meu-portfolio-parte-1/). No fim dele prometi que, dependendo do feedback, talvez escrevesse uma segunda parte.

Bem... a parte 2 nunca chegou 😂.

Em vez disso, seis anos depois, cá estou eu a refazer o portfolio outra vez. Então podemos considerar este artigo como uma espécie de parte 2, só que bem atrasada.

## Porquê refazer outra vez?

O portfolio antigo foi crescendo ao longo dos anos. Começou em Nuxt, foi recebendo páginas novas, uma página de experiências, outra de tecnologias, outra de projetos open source, um formulário de contacto, PWA, store... e quando dei por mim, tinha uma aplicação inteira para mostrar quem eu sou.

E o blog? O blog vivia noutro repositório, com outro visual, já em Astro. Eram dois sites que, olhando de fora, pareciam de duas pessoas diferentes.

![Uma das versões antigas do portfolio](/assets/img/portfolio-2026/antes.webp)

Mas o que mais me incomodava não era o código. Era que o portfolio não me apresentava bem. Hoje o que mais importa para mim são os meus projetos, como a [TauView](https://tauview.app), o Hito e o Fidibeki. E eles estavam perdidos entre uma lista de repositórios do GitHub e uma página de tecnologias.

A ideia era simples: apresentar-me melhor. Primeiro quem eu sou, depois as minhas experiências, depois o que eu construo.

## Quais eram os objetivos?

Antes de escrever uma linha de código, escrevi os objetivos. E foram estes:

- **Minimalismo.** Menos coisas no ecrã, mais espaço para o que importa.
- **Responsividade.** Tem de funcionar bem no telemóvel, não só "caber" no telemóvel.
- **Acessibilidade.** Contraste, navegação por teclado, leitores de ecrã.
- **Performance.** O mínimo de JavaScript possível. O objetivo era carregar em menos de 30ms ( sim, eu sei, ambicioso 😅 ).
- **Agêntico.** Hoje não são só pessoas que leem os nossos sites. Ferramentas de IA também leem, então o site tinha de ser fácil de ler para elas também.
- **Um só design.** O blog continua a ser outra aplicação, mas tem de ter exatamente o mesmo visual do portfolio.
- **Modo claro e escuro.** E as cores podiam continuar as mesmas.

## Começar pelo design, não pelo código

Desta vez decidi não abrir o editor logo de início. Comecei pelo design, no Claude Design, com uma referência que gostei bastante: o [shahimim.com](https://www.shahimim.com/).

E ainda bem que comecei por aí, porque foi lá que caíram muitas das decisões. A página de stack, por exemplo, passou por várias versões. A primeira estava básica demais, sem o charme da referência. A segunda ficou inchada... ao ponto de eu dizer "esquece, vou procurar uma referência melhor" 😂. Até que chegamos a uma lista de ferramentas com os logos de cada uma, e aí sim, adorei.

Foi também no design que fiz a primeira verificação de acessibilidade, antes de existir qualquer código. Corrigir contraste num desenho é muito mais barato do que corrigir em produção.

## As decisões

### Astro, e adeus Nuxt

O blog já estava em Astro, então a pergunta era: será que o plano todo cabe em Astro? Cabia. O Astro gera HTML estático e só manda JavaScript para o browser quando é mesmo preciso, que era exatamente o que eu queria. Então removi o Nuxt.

### Duas aplicações, um repositório

O blog tem anúncios. O portfolio não tem, nem quero que tenha. Por isso as duas aplicações continuam separadas, cada uma com o seu deploy no Netlify, mas agora vivem no mesmo repositório:

- `apps/site`, o portfolio
- `apps/blog`, o blog
- `packages/ui`, o design partilhado: cores, tipografia, espaçamentos, o botão de tema

Assim, se mudo uma cor, muda nos dois. E se só mexo no blog, o portfolio nem faz deploy.

### O mesmo tema nos dois domínios

Se escolhes o modo escuro no portfolio e depois abres o blog, o blog também abre em modo escuro. Parece um detalhe, mas antes cada site tinha a sua própria preferência. Agora a escolha é guardada num cookie partilhado entre `acidineydias.dev` e `blog.acidineydias.dev`.

### Cada leitor vê a sua língua

Eu escrevo em português e em inglês. Se estás na versão em inglês, só vês artigos em inglês, e vice-versa. Quando um artigo existe nas duas línguas, há um botão para mudar de uma para a outra. Por isso também aproveitei para traduzir os artigos antigos para inglês.

### Menos secções

Algumas coisas saíram:

- **A secção de open source.** Os projetos já apontam para o meu GitHub, então não fazia sentido ter mais uma secção só para isso.
- **As experiências todas.** Agora a página inicial mostra só as últimas três, antes dos projetos. Quem quiser mais, tem o CV.
- **A pesquisa do blog.** Simplesmente não funcionava. Melhor não ter do que ter uma coisa partida.
- **Ferramentas que já não uso.** A página de stack mostra o que uso hoje. Em compensação ganhou uma secção de gaming, com o Steam e o GeForce NOW 🎮.

### Projetos com contexto

Cada projeto tem agora a sua própria página, com o problema, o que construí e imagens do produto. E nada de screenshots soltos: usei as capturas que tinha para montar imagens com cara de produto, com o ecrã do computador e do telemóvel juntos.

![A página da TauView no novo portfolio](/assets/img/portfolio-2026/projeto.webp)

E quando passas o rato pelas empresas onde trabalhei, aparece um cartão com um pouco de contexto sobre cada uma. A Kianda Stream, por exemplo, era uma alternativa ao Spotify, mas para música africana. Sem esse contexto, o nome sozinho não diz muita coisa.

### Feito para ser lido por máquinas

Os dois sites têm um `llms.txt`, um sitemap, links entre as versões em português e inglês e dados estruturados. O blog publica também a lista de artigos em JSON, e é daí que o portfolio vai buscar o artigo mais recente para mostrar na página inicial.

## Os desafios

Nem tudo foi bonito, claro.

### O ecrã preto no modo claro

Logo no início, em modo claro, sempre que mudava de página o browser piscava preto. Só no modo claro. O motivo? O meu sistema está em modo escuro. Enquanto a página seguinte carregava, antes de a minha escolha ser aplicada, o browser pintava o fundo padrão do sistema, que no meu caso é escuro. Em modo escuro as cores batiam certo, por isso nunca se notava 😂. A solução foi ler o tema guardado logo no topo de cada página, antes de qualquer coisa ser pintada.

### O círculo que piscava

A animação de trocar de tema começa atrás do botão, em forma de círculo, e espalha-se pela página. Eu gostava da animação, mas durante a transição via um círculo a piscar. O problema era que o círculo só começava um instante depois do clique, e se o browser pintasse nesse intervalo, mostrava o tema novo na página inteira por um frame e depois voltava a um círculo pequeno. Passámos o círculo para CSS, para começar do zero logo no primeiro frame... e aproveitei para o deixar com 1 segundo, que ficou bem mais agradável.

### "Estás a usar os mesmos tokens?"

Com o blog já no novo design, comecei a notar que o fundo do modo claro não parecia o mesmo. Depois as cores, depois as fontes, depois os espaçamentos. Cada aplicação tinha a sua cópia dos valores e elas iam-se afastando aos poucos. Foi isso que deu origem ao `packages/ui`: um só sítio para os tokens, e os dois sites a usá-los.

### O Fidibeki quase não tinha imagens

Do Fidibeki eu quase não tinha screenshots. Tive de ir buscar código antigo que ainda tinha localmente, pô-lo a correr e tirar as capturas a partir daí, com a ajuda de um vídeo antigo no Loom para lembrar como as coisas eram. Por isso as páginas do Hito e do Fidibeki ainda não estão publicadas. Prefiro mostrar quando estiverem boas.

### Logos, logos e mais logos

Parece a parte mais fácil, mas não foi. Faltava o logo do Valkey, do AWS, do VS Code, do Axum... alguns logos tinham fundo e tiveram de ser limpos, outros não ficavam bem no modo escuro e tiveram de ser clareados.

### A performance

No fim fiz um relatório de performance, e algumas coisas surpreenderam-me:

- **Os logos dos cartões das empresas eram metade do peso da página inicial.** Os cartões só aparecem quando passas o rato, mas os logos eram descarregados todos logo no início, e eram bem maiores do que o tamanho em que aparecem.
- **A imagem mais importante da página de projetos carregava tarde.** Estava marcada para carregar só quando aparecesse no ecrã, e como era precisamente a primeira coisa no ecrã, o browser ficava à espera à toa.
- **Os comentários do blog pesam umas 50 vezes mais do que o próprio artigo.** O Disqus só carrega quando chegas ao fim do artigo, mas quando carrega, são uns 800 KB.

Os dois primeiros já estão resolvidos.

E os 30ms? Bem... não cheguei lá 😅. Mas num telemóvel lento, simulado, a página começa a aparecer em cerca de 0,2 segundos, sem nada a saltar de lugar enquanto carrega, e um artigo do blog pesa menos de 20 KB no primeiro carregamento. Para mim, está bom.

## E agora?

![O novo portfolio](/assets/img/portfolio-2026/depois.webp)

Agora falta terminar as páginas do Hito e do Fidibeki, e talvez gravar uns vídeos de demonstração para os projetos.

E escrever mais. Afinal, agora o blog e o portfolio finalmente parecem da mesma pessoa.

Se encontrares alguma coisa partida, ou se tiveres alguma ideia, deixa nos comentários. Ah, e há um easter egg escondido no site 👀.

Obrigado por leres!
