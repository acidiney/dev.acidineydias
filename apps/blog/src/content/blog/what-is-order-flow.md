---
title: "What is order flow and what does it tell us about a stock?"
date: 2026-10-01T12:00:00.000+00:00
author: Acidiney Dias
summary: "How to read the flow of orders, understand liquidity and interpret a footprint, with examples in kwanzas and a look at the estimated order flow in Tauview."
tags:
  - CapitalMarkets
  - FinancialLiteracy
  - Angola
  - OrderFlow
  - Tauview
language: en
translation: o-que-e-order-flow
featuredimg: "/assets/img/orderflow/tauview-orderflow.png"
featuredimgWidth: 3568
featuredimgHeight: 2112
legacyPath: /2026/10/01/what-is-order-flow/
---

When we follow a stock, we usually look at the price, the day's change and the traded volume.

But there is another question that can also be interesting: how was that price formed?

A stock may have last traded at 50.000 Kz. That doesn't mean we can buy 500 shares at that price.

There may be only 100 shares for sale at that price. The rest may be available at higher prices.

To understand what happens between one quote and the next, it helps to watch the orders and the trades that keep happening.

This is where order flow comes in.

## What are we looking at?

Order flow means the flow of orders.

Analyzing it means trying to understand how orders reach the market and interact with the quantity available to trade. Depending on the data, we can see executed trades, new orders, changes and cancellations.

The order book shows the quantities available to buy and sell at different prices at a given moment. It keeps changing as orders arrive, get executed or get pulled. [CME explains how the order book works](https://www.cmegroup.com/education/articles-and-reports/overview-what-makes-ags-markets-work).

A visible order may still not have turned into any trade.

That distinction matters when we try to interpret the market.

![Fictional order book with best bid at 49.500 Kz, best ask at 50.000 Kz and a spread of 500 Kz.](../../assets/orderflow/livro-de-ordens.svg)

*Quantities are shares. All values in this diagram are fictional.*

In this example, the best buyer bids 49.500 Kz. The best seller asks 50.000 Kz.

The 500 Kz difference is the spread. As long as neither side accepts terms compatible with the other, those orders don't cross.

## One purchase can happen at several prices

Now imagine an investor shows up wanting to buy 250 shares and willing to pay up to 50.500 Kz per share.

On the sell side, there are 100 shares at 50.000 Kz and 200 shares at 50.500 Kz.

In a simplified continuous trading scenario, if those orders stay available, the purchase could execute like this:

| Quantity bought | Price per share | Amount |
| --- | --- | --- |
| 100 shares | 50.000 Kz | 5.000.000 Kz |
| 150 shares | 50.500 Kz | 7.575.000 Kz |
| **250 shares** | **Average of 50.300 Kz** | **12.575.000 Kz** |

The average price ends up at 50.300 Kz, before fees. The last trade happens at 50.500 Kz.

![Execution of 250 shares: 100 at 50.000 Kz and 150 at 50.500 Kz; 50 shares remain at the second level.](../../assets/orderflow/execucao-compra.svg)

*The example assumes no other orders arrive and there are no cancellations during the execution.*

The purchase consumed the whole quantity at the first price and part of the quantity at the next one. The order respects the limit set by the investor. This is how limit orders work, as described in the [Nasdaq market model](https://www.nasdaq.com/docs/2023/09/18/NEQD-Market-Model-3.1.1.pdf).

The chart will show the rise. The executions help us understand how it happened.

## So there are more buyers than sellers?

Every trade has a buyer and a seller. The 250 shares bought were also 250 shares sold.

When we talk about buying pressure, we are trying to understand who is taking the initiative to trade at the available prices.

A buyer can place an order at a lower price and wait. They can also accept the price a seller is asking in order to get the purchase executed.

In that second case, they are consuming the liquidity available on the sell side. It's common to call this an aggressive buy. The word describes who took the initiative in the execution.

The same reasoning applies to someone selling by accepting the available bid prices.

The effect on the price depends on the quantities that exist and on the new orders that arrive in the meantime. A large quantity can be absorbed without a big price change, if there is enough liquidity. [CME's liquidity analysis](https://www.cmegroup.com/education/articles-and-reports/assessing-liquidity) explores this relationship.

## How do you read a footprint?

A footprint organizes executed volume by price and by period. Some representations split that volume by the side assigned to the trade.

It's the kind of view that shows up in the Tauview screenshot used as the cover of this article.

Imagine a row with 40 shares classified on the sell side and 100 on the buy side, at a price of 50.000 Kz.

![Fictional footprint row at 50.000 Kz with 40 shares on the sell side and 100 on the buy side. Delta of plus 60 shares.](../../assets/orderflow/footprint-delta.svg)

*Teaching example. The position of the columns and the classification method should be confirmed in the tool you use.*

The delta is the difference between the volume classified as buying and the volume classified as selling:

**100 − 40 = +60 shares.**

In this example, the classified volume adds up to 140 shares.

A positive delta indicates that more volume was assigned to the buy side at that price and period. On its own, it doesn't let us conclude that the next trade will happen at a higher price.

We also need to know how the platform assigned a side to each trade. A classification inferred from the available data has different limitations from an identification provided directly by the source.

## What does “estimado” mean in Tauview?

In the screenshot, the interface itself labels the view as **Orderflow estimado** (estimated order flow) and shows **Venda / Compra estimadas** (estimated sell / buy).

It also shows a quantity of **volume com lado desconhecido** (volume with unknown side).

Those labels are part of reading the chart. We shouldn't assume that every trade has its side identified, or that every green or red number is a classification confirmed by the exchange.

When part of the volume has no known side, the total can be higher than the sum of the classified buys and sells.

![Breakdown of 200 shares into 100 bought, 40 sold and 60 with unknown side. The classified delta is plus 60.](../../assets/orderflow/volume-desconhecido.svg)

*Fictional values to explain the difference between total volume, classified volume and delta. They are not the values from the BFA screenshot.*

The unknown volume is still relevant. Not being classified doesn't turn it into buying or selling, and it doesn't mean there was no trading.

When using this information, it's worth checking the methodology and understanding the data coverage. The screenshot lets us see that there are estimates; on its own, it doesn't let us identify the algorithm used to produce them.

## The volume profile answers a different question

On the right side of the cover chart, there are horizontal bars next to the prices.

A volume profile distributes the traded volume across the price levels within the selected range. It helps us see where trading was concentrated.

The footprint lets us examine that activity by price and by period. The profile gathers the distribution by price across the selected range.

An area with a lot of volume shows that there was trading there. To interpret what that concentration means, we also need to look at the period and at how the price evolved.

## A snapshot of the book has limits

A large buy order can grab attention. But it can be changed or cancelled before anyone sells into it.

If we only look at the book every few minutes, we see snapshots of different moments. An order can appear and disappear between two updates.

With those snapshots alone, we can't conclude that a quantity that disappeared was traded. It may have been cancelled.

That's why the order book, the executed trades and the update frequency need to be considered together.

## How to use this when analyzing a stock?

Analyzing the company helps us evaluate the business and the price we are willing to pay.

When preparing a trade, the book and the recent trades add information about the execution conditions.

It's worth understanding the quantity available near the quote, the distance between the best buyer and the best seller, and the size of the order we intend to place. The spread and the depth of the book are measures used to evaluate those conditions, as the [CME liquidity guide](https://www.cmegroup.com/education/demos-and-tutorials/cme-liquidity-tool-user-guide) explains.

For anyone following the Angolan market, understanding this difference can avoid wrong expectations about the price of a purchase or a sale.

At [Tauview](https://tauview.app/pt/terminal), we try to make this reading more accessible, while keeping the limitations of the data shown visible.

Seeing a stock quoted at 50.000 Kz is a starting point. Before trading, it's also worth understanding how much is available and at what prices we can find a counterparty.

*The cover image shows BFA in the Tauview terminal. The diagrams and the execution example use fictional values to explain the concepts.*
