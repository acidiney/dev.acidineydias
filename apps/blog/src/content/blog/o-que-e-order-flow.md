---
title: "O que é o order flow e o que nos diz sobre uma ação?"
date: 2026-10-01T12:00:00.000+00:00
author: Acidiney Dias
summary: "Como ler o fluxo de ordens, perceber a liquidez e interpretar um footprint, com exemplos em kwanzas e uma leitura do order flow estimado na Tauview."
tags:
  - MercadoDeCapitais
  - EducacaoFinanceira
  - Angola
  - OrderFlow
  - Tauview
language: pt
featuredimg: "/assets/img/orderflow/tauview-orderflow.png"
featuredimgWidth: 3568
featuredimgHeight: 2112
legacyPath: /2026/10/01/o-que-e-order-flow/
translation: what-is-order-flow
---

Quando acompanhamos uma ação, normalmente olhamos para o preço, para a variação do dia e para o volume negociado.

Mas há uma pergunta que também pode ser interessante: como é que esse preço se formou?

Uma ação pode ter sido negociada pela última vez a 50.000 Kz. Isso não significa que consigamos comprar 500 ações por esse valor.

Podem existir apenas 100 ações à venda a esse preço. As restantes podem estar disponíveis a preços superiores.

Para perceber o que acontece entre uma cotação e a seguinte, ajuda observar as ordens e os negócios que vão sendo realizados.

É aqui que entra o order flow.

## O que estamos a observar?

Order flow significa fluxo de ordens.

A sua análise procura perceber como as ordens chegam ao mercado e interagem com a quantidade disponível para negociar. Dependendo dos dados, podemos observar negócios executados, novas ordens, alterações e cancelamentos.

O livro de ordens, ou order book, mostra as quantidades disponíveis para compra e venda a diferentes preços num determinado momento. Vai mudando à medida que as ordens chegam, são executadas ou retiradas. A [CME explica este funcionamento do livro de ordens](https://www.cmegroup.com/education/articles-and-reports/overview-what-makes-ags-markets-work).

Uma ordem visível ainda pode não ter dado origem a qualquer negócio.

Essa distinção faz diferença quando tentamos interpretar o mercado.

![Livro de ordens fictício com melhor compra a 49.500 Kz, melhor venda a 50.000 Kz e spread de 500 Kz.](../../assets/orderflow/livro-de-ordens.svg)

*As quantidades representam ações. Todos os valores deste diagrama são fictícios.*

Neste exemplo, o melhor comprador oferece 49.500 Kz. O melhor vendedor pede 50.000 Kz.

A diferença de 500 Kz é o spread. Enquanto nenhum dos lados aceitar condições compatíveis com o outro, essas ordens não se cruzam.

## Uma compra pode acontecer a vários preços

Imaginemos agora que chega um investidor que pretende comprar 250 ações e aceita pagar até 50.500 Kz por ação.

Do lado da venda, existem 100 ações a 50.000 Kz e 200 ações a 50.500 Kz.

Num cenário simplificado de negociação contínua, se essas ordens se mantiverem disponíveis, a compra poderá executar assim:

| Quantidade comprada | Preço por ação | Montante |
| --- | --- | --- |
| 100 ações | 50.000 Kz | 5.000.000 Kz |
| 150 ações | 50.500 Kz | 7.575.000 Kz |
| **250 ações** | **Média de 50.300 Kz** | **12.575.000 Kz** |

O preço médio fica nos 50.300 Kz, antes de comissões. O último negócio acontece a 50.500 Kz.

![Execução de 250 ações: 100 a 50.000 Kz e 150 a 50.500 Kz; ficam 50 ações no segundo nível.](../../assets/orderflow/execucao-compra.svg)

*O exemplo assume que não chegam outras ordens e que não há cancelamentos durante a execução.*

A compra consumiu toda a quantidade ao primeiro preço e parte da quantidade ao seguinte. A ordem respeita o limite definido pelo investidor. Este funcionamento das ordens limitadas está descrito no [modelo de mercado da Nasdaq](https://www.nasdaq.com/docs/2023/09/18/NEQD-Market-Model-3.1.1.pdf).

O gráfico mostrará a subida. As execuções ajudam a perceber como ela aconteceu.

## Então há mais compradores do que vendedores?

Cada negócio tem um comprador e um vendedor. As 250 ações compradas foram também 250 ações vendidas.

Quando falamos em pressão compradora, procuramos perceber quem está a tomar a iniciativa de negociar aos preços disponíveis.

Um comprador pode colocar uma ordem a um preço inferior e esperar. Também pode aceitar o preço pedido por um vendedor para conseguir executar a compra.

Nesse segundo caso, está a consumir a liquidez disponível do lado da venda. É comum chamar-lhe uma compra agressora. A palavra descreve a iniciativa da execução.

O mesmo raciocínio aplica-se a quem vende aceitando os preços de compra disponíveis.

O efeito no preço depende das quantidades que existem e das novas ordens que chegam entretanto. Uma grande quantidade pode ser absorvida sem uma grande mudança de preço, se houver liquidez suficiente. A [análise de liquidez da CME](https://www.cmegroup.com/education/articles-and-reports/assessing-liquidity) explora esta relação.

## Como se lê um footprint?

Um footprint organiza volume executado por preço e por período. Algumas representações separam esse volume pelo lado atribuído à negociação.

É o tipo de visualização que aparece na captura da Tauview usada na capa deste artigo.

Imaginemos uma linha com 40 ações classificadas do lado vendedor e 100 do lado comprador, ao preço de 50.000 Kz.

![Linha de footprint fictícia a 50.000 Kz com 40 ações do lado vendedor e 100 do lado comprador. Delta de mais 60 ações.](../../assets/orderflow/footprint-delta.svg)

*Exemplo didático. A posição das colunas e o método de classificação devem ser confirmados na ferramenta utilizada.*

O delta corresponde à diferença entre o volume classificado como compra e o volume classificado como venda:

**100 − 40 = +60 ações.**

Neste exemplo, o volume classificado soma 140 ações.

Um delta positivo indica que mais volume foi atribuído ao lado comprador naquele preço e período. Por si só, não permite concluir que a próxima negociação acontecerá a um preço superior.

Também precisamos de saber como a plataforma atribuiu o lado a cada negócio. Uma classificação inferida a partir dos dados disponíveis tem limitações diferentes de uma identificação fornecida diretamente pela fonte.

## O que significa “estimado” na Tauview?

Na captura, a própria interface identifica a visualização como **Orderflow estimado** e apresenta **Venda / Compra estimadas**.

Também mostra uma quantidade de **volume com lado desconhecido**.

Essas indicações fazem parte da leitura do gráfico. Não devemos assumir que todos os negócios têm o lado identificado, nem que cada número verde ou vermelho representa uma classificação confirmada pela bolsa.

Quando uma parte do volume não tem lado conhecido, o total pode ser superior à soma das compras e vendas classificadas.

![Decomposição de 200 ações em 100 de compra, 40 de venda e 60 com lado desconhecido. O delta classificado é mais 60.](../../assets/orderflow/volume-desconhecido.svg)

*Valores fictícios para explicar a diferença entre volume total, volume classificado e delta. Não são os valores da captura do BFA.*

O volume desconhecido continua a ser relevante. A falta de classificação não o transforma em compra ou venda, nem significa ausência de negociação.

Ao usar esta informação, interessa consultar a metodologia e perceber a cobertura dos dados. A captura permite reconhecer que existem estimativas; não permite, por si só, identificar o algoritmo utilizado para as produzir.

## O perfil de volume responde a outra pergunta

Na lateral direita do gráfico da capa aparecem barras horizontais junto aos preços.

Um perfil de volume distribui o volume negociado pelos níveis de preço dentro do intervalo considerado. Ajuda a perceber onde se concentrou a negociação.

O footprint permite examinar essa atividade por preço e por período. O perfil reúne a distribuição por preço ao longo do intervalo selecionado.

Uma zona com muito volume mostra que ali houve negociação. Para interpretar o significado dessa concentração, precisamos também de olhar para o período e para a evolução do preço.

## Uma fotografia do livro tem limites

Uma ordem elevada à compra pode chamar a atenção. Mas pode ser alterada ou cancelada antes de alguém vender contra ela.

Se observamos o livro apenas de alguns em alguns minutos, vemos fotografias de momentos diferentes. Uma ordem pode aparecer e desaparecer entre duas atualizações.

Só com essas fotografias, não podemos concluir que uma quantidade que desapareceu foi negociada. Pode ter sido cancelada.

Por isso, o livro de ordens, os negócios executados e a frequência de atualização precisam de ser considerados em conjunto.

## Como usar isto ao analisar uma ação?

A análise da empresa ajuda-nos a avaliar o negócio e o preço que estamos dispostos a pagar.

Ao preparar uma operação, o livro e os negócios recentes acrescentam informação sobre as condições de execução.

Interessa perceber a quantidade disponível perto da cotação, a distância entre o melhor comprador e o melhor vendedor e o tamanho da ordem que pretendemos colocar. O spread e a profundidade do livro são medidas usadas para avaliar essas condições, como explica o [guia de liquidez da CME](https://www.cmegroup.com/education/demos-and-tutorials/cme-liquidity-tool-user-guide).

Para quem acompanha o mercado angolano, perceber esta diferença pode evitar expectativas erradas sobre o preço de uma compra ou de uma venda.

Na [Tauview](https://tauview.app/pt/terminal), procuramos tornar esta leitura mais acessível, mantendo visíveis as limitações dos dados apresentados.

Ver uma ação cotada a 50.000 Kz é um ponto de partida. Antes de negociar, interessa também perceber que quantidade está disponível e a que preços podemos encontrar uma contraparte.

*A imagem de capa mostra o BFA no terminal da Tauview. Os diagramas e o exemplo de execução usam valores fictícios para explicar os conceitos.*
