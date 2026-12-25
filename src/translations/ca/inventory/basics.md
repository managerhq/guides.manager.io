---
title: "Conceptes bàsics de l'inventari"
description: "Què és un article d'inventari, com es crea i què passa quan el compreu i el veneu."
sourceHash: "8b1343ea0c40"
---
Un article d'inventari és una cosa física que compreu o fabriqueu, que guardeu i que veneu. Manager en controla dues coses: **quants** en teniu i **què us han costat**.

Feu servir articles d'inventari quan necessiteu saber les quantitats o el benefici de cada producte. Si només veneu serveis, o si compreu mercaderies i les feu servir de seguida, no us calen. Per als serveis i honoraris que factureu repetidament, feu servir articles fora d'inventari: consulteu [Factures de venda](/sales/sales-invoices/).

## La idea en un paràgraf

Comprar existències no és una despesa. Canvieu diners per mercaderies, i les mercaderies queden al vostre balanç general, al compte `Inventory on hand`. Quan veneu un article, passen dues coses: el preu de venda és un ingrés (`Inventory - sales`), i el cost d'aquell article passa de `Inventory on hand` a una despesa (`Inventory - cost`). La diferència és el vostre marge brut de la venda.

## Creeu un article

Activeu `Inventory Items` amb `Customize`. Obriu la pestanya i feu clic a `New Inventory Item`.

| Camp | Què fa |
|---|---|
| `Item code` | Opcional. Un codi d'existències o SKU. Es mostra com a «codi - nom». No hi poseu números de sèrie: cada unitat es convertiria en un article diferent |
| `Item name` | Com s'anomena l'article als documents |
| `Unit Name` | Opcional: unitat, caixa, kg, metre. S'imprimeix després de les quantitats. Un article té una sola unitat; per tant, compreu-lo, veneu-lo i compteu-lo en aquesta unitat |
| `Valuation method` | Una etiqueta que registra el mètode que feu servir. Consulteu [Càlcul del cost de l'inventari](/inventory/costing/) per veure com calcula Manager el cost |
| `Division` | Si feu servir divisions |
| `Control account` | Si heu creat comptes de control personalitzats per a l'inventari |
| `Reorder point` | Marqueu la casella per definir `Qty desired`: el nivell que voleu mantenir. Manager us dirà llavors quantes unitats heu de demanar |
| `Custom income account` | Marqueu la casella per enviar les vendes d'aquest article a un compte diferent de `Inventory - sales` |
| `Custom expense account` | Marqueu la casella per enviar el seu cost de vendes a un compte diferent de `Inventory - cost` |
| `Autofill` → `Line description` | Text que es posa a la línia quan es tria l'article |
| `Autofill` → `Purchases` → `Unit price` | El vostre preu de compra habitual |
| `Autofill` → `Sales` → `Unit price` | El vostre preu de venda habitual |
| `Autofill` → `Tax Code` | El codi d'impost que es posa a la línia |
| `Hide item name on printed documents` | Imprimeix només el codi |
| `Inactive` | Amaga un article que ja no veneu |

Si més endavant canvieu els preus o el text de completament automàtic d'un article, el canvi només afecta els documents nous. Els documents que ja heu introduït conserven les seves xifres.

Un article nou no té cap quantitat. Per a les existències que ja teniu, introduïu un saldo inicial: consulteu [Saldos inicials](/accountants/starting-balances/).

Quan afegiu el primer article, apareixen quatre comptes al vostre pla de comptes:

| Compte | Tipus | Què conté |
|---|---|---|
| `Inventory on hand` | Actiu | El cost de les existències que són vostres |
| `Inventory - sales` | Ingrés | Les vendes d'articles d'inventari |
| `Inventory - cost` | Despesa | El cost dels articles que heu venut |
| `Negative inventory clearing` | Actiu | Normalment buit. Consulteu [Problemes amb l'inventari](/inventory/troubleshooting/) |

## Compreu existències

Trieu l'article a la línia d'una factura de compra (o d'un pagament, si pagueu al moment). Introduïu la quantitat i el preu que heu pagat.

Una compra de 10 unitats a 5.00:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Inventari | 50.00 | |
| Comptes per pagar | | 50.00 |

Encara no hi ha cap despesa.

## Veneu existències

Trieu l'article a la línia d'una factura de venda (o d'un rebut, si és una venda al comptat). Introduïu la quantitat i el preu de venda.

Una venda de 4 unitats a 12.00, que van costar 5.00 cadascuna:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar | 48.00 | |
| Vendes d'inventari | | 48.00 |
| Cost inventari | 20.00 | |
| Inventari | | 20.00 |

Marge brut: 28.00. El segon parell de línies no l'escriviu mai. Les afegeix Manager, amb el cost unitari de l'article a la data de la venda.

::: warning Dues coses que heu de fer perquè això funcioni
**1. Digueu a Manager quan arriben i quan surten físicament les mercaderies.** Una factura canvia qui és el propietari de les mercaderies. No les posa ni les treu del vostre prestatge, tret que marqueu `Also acts as goods receipt` (factures de compra) o `Also acts as delivery note` (factures de venda), o que introduïu per separat rebuts de mercaderies i notes d'entrega (albarans). Consulteu [Les quantitats que controla Manager](/inventory/quantities/).

**2. Manteniu els costos unitaris al dia.** El cost d'una venda surt del cost unitari de l'article, i els costos unitaris s'actualitzen quan executeu `Inventory Cost Correction`. Si un article no té cost unitari, les seves vendes es registren amb un cost de zero. Consulteu [Càlcul del cost de l'inventari](/inventory/costing/).
:::

## Devolucions i canvis

Les mercaderies que us torna un client a qui havíeu facturat es registren amb una [nota de crèdit](/sales/credit-notes/). Les mercaderies que torneu a un proveïdor que us les havia facturat es registren amb una [nota de dèbit](/purchases/debit-notes/).

Quan no hi ha cap factura pel mig, perquè les mercaderies es van pagar al moment, podeu registrar un canvi en un sol document. Poseu cada article en una línia pròpia i introduïu una quantitat **negativa** per a l'article que es torna.

| Qui | Document | Quantitat positiva | Quantitat negativa |
|---|---|---|---|
| Un client canvia un article | Rebut | L'article que s'emporta el client | L'article que torna el client |
| Canvieu un article amb un proveïdor | Pagament | L'article que rebeu | L'article que torneu |

A l'article tornat, poseu-hi el mateix preu i el mateix codi d'impost que a la venda o la compra original. El total és la diferència de preu. Un total negatiu vol dir que els diners van en sentit contrari: en un rebut, esteu reemborsant el client.

::: example
Un client que va pagar 195 en efectiu per un llum el torna i s'emporta, en canvi, un kit de llum que val 87. Introduïu un rebut amb dues línies: kit de llum, quantitat 1, preu 87, i llum, quantitat −1, preu 195. El total és −108, l'import que li torneu. Teniu un llum més i un kit de llum menys.
:::

Feu servir un rebut per a un client i un pagament per a un proveïdor, no a l'inrevés. Un rebut tracta les seves línies com a vendes, de manera que l'article tornat anul·la l'ingrés i el cost de vendes. Un pagament tracta les seves línies com a compres, de manera que l'article tornat surt de `Inventory on hand` al preu que introduïu.

## Com es llegeix la pestanya Articles d'inventaris

La llista comença amb aquestes columnes:

| Columna | Significat |
|---|---|
| `Item name` | |
| `Qty owned` | Quantes unitats són vostres |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | El que us han costat les existències que són vostres. El total d'aquesta columna és el vostre saldo de `Inventory on hand` |

Hi ha moltes més columnes de quantitat. Afegiu-les amb `Edit columns`. Totes s'expliquen a [Les quantitats que controla Manager](/inventory/quantities/).

Feu clic a qualsevol xifra per veure les transaccions que hi ha al darrere.

## Una configuració senzilla que funciona

Per a una botiga petita o un comerciant que no necessita notes d'entrega ni rebuts de mercaderies:

1. Activeu `Inventory Items`, `Suppliers` i `Purchase Invoices`, i també `Customers` i `Sales Invoices` si veneu a crèdit.
2. A `Form Defaults` de les factures de compra, marqueu `Also acts as goods receipt`. A `Form Defaults` de les factures de venda, marqueu `Also acts as delivery note`.
3. Creeu els vostres articles amb els preus de venda.
4. Introduïu les compres i les vendes a mesura que es produeixen.
5. Un cop al mes, o abans de mirar el benefici, executeu `Inventory Cost Correction`.
6. Feu un recompte de les existències de tant en tant i doneu de baixa la diferència. Consulteu [Ubicacions, transferències i baixes](/inventory/locations-and-write-offs/).

## Informes

| Informe | Què mostra |
|---|---|
| `Inventory Value Summary` | Per a cada article i durant un període: valor inicial, compres, producció, ajustos, cost de vendes, valor final |
| `Inventory Quantity Summary` | El mateix en unitats |
| `Inventory Profit Margin` | Vendes, cost de vendes, benefici i marge de cada article |
| `Inventory Price List` | Els vostres preus de venda |
| `Inventory Quantity by Location` | La quantitat física a cada ubicació |
