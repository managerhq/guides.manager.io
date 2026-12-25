---
title: "Impostos a les transaccions"
description: "Com posar un codi d'impost en una línia, imports amb impostos inclosos i sense impostos, i en què difereix la casella de verificació d'un document a un altre."
sourceHash: "faf4d62d41a2"
---
Quan teniu almenys un [codi d'impost](/tax/tax-codes/), a les línies de les vostres transaccions apareix una columna `Tax Code`. Trieu un codi en una línia i Manager calcula l'impost d'aquella línia.

## Impostos inclosos o sense impostos

Un preu es pot donar **abans** d'impostos («100 més impostos») o **amb** els impostos inclosos («110 impostos inclosos»). Vosaltres indiqueu a Manager quina mena de xifra esteu escrivint.

<div data-widget="tax"></div>

El càlcul, per a un import de 110 al 10%:

| Escriviu | Significat | Impost | Net | Total |
|---|---|--:|--:|--:|
| 110, sense impostos | 110 abans d'impostos | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, impostos inclosos | 110 amb impostos inclosos | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

L'impost es calcula i s'arrodoneix a cada línia.

## La casella de verificació és diferent segons el document

Això fa ensopegar molta gent.

| Document | Els imports es tracten com a | Per canviar-ho, marqueu |
|---|---|---|
| Pressupostos de venda, comandes de venda i factures de venda; notes de crèdit | **Sense** impostos | `Amounts are tax inclusive` |
| Pressupostos de compra, comandes de compra i factures de compra; notes de dèbit | **Sense** impostos | `Amounts are tax inclusive` |
| Declaracions de despeses | **Sense** impostos | `Amounts are tax inclusive` |
| Rebuts i pagaments | Impostos **inclosos** | `Amounts are tax exclusive` |
| Assentaments comptables | Impostos **inclosos**, sempre | – |

El raonament: una factura se sol construir a partir de preus abans d'impostos. Un rebut o un pagament parteix de l'import que realment s'ha mogut al banc, que inclou l'impost.

Si sempre treballeu de la mateixa manera, definiu la casella a `Form Defaults` d'aquella pestanya.

::: warning Els preus dels articles no es converteixen
Un preu de venda o de compra desat en un article d'inventari o fora d'inventari s'omple tal com està. Marcar o desmarcar la casella no el recalcula. Decidiu si els preus dels vostres articles inclouen l'impost i poseu la casella d'acord amb això.
:::

## Què es comptabilitza

L'import net va al compte de la línia. L'impost va al compte del codi d'impost, normalment `Tax payable`.

Una venda de 100 més un 10% d'impost:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar | 110.00 | |
| Vendes | | 100.00 |
| Impost a pagar | | 10.00 |

Una compra de 100 més un 10% d'impost:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Reparacions | 100.00 | |
| Impost a pagar | 10.00 | |
| Comptes per pagar | | 110.00 |

Després de totes dues, el compte `Tax payable` queda a zero: heu recaptat 10 i heu pagat 10.

## Línies on no heu de posar cap codi d'impost

- **El pagament d'una factura.** Una línia de rebut o de pagament als comptes `Accounts receivable` o `Accounts payable` no porta codi d'impost. L'impost ja es va tractar a la factura.
- **Diners que no són ni una venda ni una compra:** transferències, préstecs, diners del propietari, sous.
- **El pagament a l'administració tributària.** És un pagament al compte `Tax payable` sense codi d'impost.
- **Compres en què no podeu deduir l'impost.** Introduïu l'import complet sense codi d'impost, de manera que l'impost passi a formar part del cost.

## Despeses parcialment privades

Quan una part d'una compra és per a ús privat del propietari, l'impost d'aquella part normalment no es pot deduir. Dividiu la compra en dues línies: la part de l'empresa amb el codi d'impost, i la part privada, amb el seu impost inclòs, sense codi d'impost i comptabilitzada al propietari.

::: example Combustible per 110 amb un 10% d'impost inclòs, la meitat privat
Introduït en un pagament, on els imports inclouen l'impost:

| Línia | Compte | Import | Codi d'impost |
|---|---|--:|---|
| Part de l'empresa | Despeses de vehicles | 55.00 | GST 10% |
| Part privada | El compte de capital del propietari, com a retirada | 55.00 | Cap |

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Despeses de vehicles | 50.00 | |
| Impost a pagar | 5.00 | |
| Comptes de capital (propietari) | 55.00 | |
| Efectiu i equivalents d'efectiu | | 110.00 |

Només es dedueixen 5 dels 10 d'impost, i els informes d'impostos mostren una compra de 50.
:::

La mateixa divisió funciona en una factura de compra o en una declaració de despeses. Pregunteu al vostre comptable quina part s'admet.

## Impostos als assentaments comptables

Si una línia d'un assentament comptable ha d'aparèixer als informes d'impostos, poseu-hi un codi d'impost. L'import es tracta com si inclogués l'impost, i Manager en separa l'impost. Feu servir `For tax purposes, this is` per indicar si compta com a venda o com a compra.

## Tipus diferents en un mateix document

Cada línia té el seu propi codi d'impost, de manera que una mateixa factura pot combinar línies al tipus general, al tipus reduït i al tipus zero.

## La columna de l'impost als documents impresos

Marqueu `Show tax amount column` en un document per imprimir l'impost de cada línia. Els totals de cada codi d'impost s'imprimeixen a la part inferior.

## Impost amb criteri de caixa

Si declareu l'impost quan cobreu o pagueu, i no quan factureu, ho introduïu tot igualment de la mateixa manera. Als informes d'impostos, trieu `Cash basis` com a `Accounting method`. Consulteu [Informes d'impostos](/tax/tax-reports/).
