---
title: "Problemes amb l'inventari i com es resolen"
navTitle: "Problemes amb l'inventari"
description: "Quantitats negatives, cost de vendes zero, un saldo a Liquidació negativa d'inventari i quantitats que no baixen mai."
sourceHash: "2d39c5898243"
---
La majoria dels problemes amb l'inventari tenen una d'aquestes tres causes: documents introduïts en un ordre equivocat, la casella «també actua com a» o costos unitaris que no estan al dia. Aquesta pàgina recull els símptomes i la solució de cadascun.

## La Quantitat física (disponible) no baixa mai (o no puja mai)

**Símptoma.** Fa mesos que veneu i `Qty on hand` (existències físiques) no ha canviat. `Qty to deliver` és molt alta.

**Causa.** Les vostres factures de venda no tenen marcada la casella `Also acts as delivery note` i no introduïu notes d'entrega. La versió del costat de les compres: `Qty to receive` és molt alta perquè les factures de compra no tenen marcada la casella `Also acts as goods receipt`.

**Solució.**

1. De cara al futur, marqueu la casella a `Form Defaults` a les pestanyes `Sales Invoices` i `Purchase Invoices`.
2. Per a les factures que ja existeixen, feu servir `Batch Update` en aquestes pestanyes per marcar la casella a totes de cop. Consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/).

Consulteu [Les quantitats que controla Manager](/inventory/quantities/).

## El cost de vendes és zero o el benefici sembla massa alt

**Símptoma.** `Inventory - cost` és zero o massa baix. `Inventory Profit Margin` mostra un marge proper al 100%.

**Causa.** Els articles no tenen cost unitari, o els costos unitaris no estan al dia.

**Solució.** Executeu `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` i, després, `Apply Changes`. Consulteu [Càlcul del cost de l'inventari](/inventory/costing/).

## La Quantitat en propietat o la Quantitat física (disponible) és negativa

**Símptoma.** Una quantitat és inferior a zero i es mostra en vermell.

**Causa.** Segons els vostres registres, heu venut o lliurat més del que heu comprat o rebut. Manager ho permet perquè, a la pràctica, sovint la venda s'introdueix abans que la compra. Motius habituals:

| Motiu | Solució |
|---|---|
| La compra encara no s'ha introduït | Introduïu-la |
| La compra té una data posterior a la venda | Corregiu la data |
| La compra es va introduir amb un altre article | Editeu la compra i trieu l'article correcte |
| Una venda es va introduir dues vegades | Suprimiu el duplicat |
| Hi havia existències abans que comencéssiu a fer servir Manager | Introduïu un saldo inicial per a l'article |
| Les unitats no coincideixen: es compra en caixes i es ven a peces | Feu servir sempre la mateixa unitat, o convertiu-la amb una ordre de producció |

Feu clic a la quantitat per veure les transaccions per ordre de data i trobar on es va tornar negativa per primera vegada.

::: note Vendes al comptat de mercaderies que encara no teniu
Un rebut sempre treu les mercaderies del prestatge a l'instant. Si cobreu una cosa que no teniu en existències, l'article queda en negatiu i no apareix res a `Qty to deliver` que us recordi que el client encara espera. Apunteu-vos pel vostre compte què deveu. O bé registreu la venda com una factura de venda sense `Also acts as delivery note` i un rebut contra aquesta factura: llavors les mercaderies es mostren a `Qty to deliver` fins que les lliureu.
:::

## Un saldo a Liquidació negativa d'inventari

**Símptoma.** Un compte anomenat `Negative inventory clearing` mostra un saldo a la pestanya `Summary`.

**Què és.** Quan la quantitat en propietat d'un article és zero o negativa, no hi ha res al prestatge que `Inventory on hand` pugui valorar. Qualsevol import de cost que encara estigui associat a l'article es mostra, en canvi, a `Negative inventory clearing`, de manera que `Inventory on hand` només mostri sempre el valor de les existències que realment són vostres.

Un saldo en aquest compte vol dir: aquests articles tenen una quantitat de zero o menys, i els seus costos no s'han quadrat.

**Solució.**

1. Feu clic al saldo. Manager fa una llista dels articles afectats.
2. Resoleu la causa: normalment una compra que falta o que té una data tardana, com a la taula de més amunt.
3. Feu clic a `Recalculate` per executar `Inventory Cost Correction`.

Quan l'article torna a tenir existències i els seus costos s'han recalculat, el saldo desapareix tot sol.

Si queda un import petit d'un article que ja no teniu en existències, la mateixa pantalla té un botó `New Journal Entry`. Prepara un assentament que trasllada els saldos seleccionats a `Inventory - cost`.

## El Cost total de la pestanya Articles d'inventaris no coincideix amb el balanç general

**Comproveu.**

- `Negative inventory clearing`: els imports d'aquest compte no són a `Inventory on hand`.
- Comptes de control personalitzats: els articles assignats a un altre compte de control són en una altra línia del balanç general.
- Dates: la pestanya mostra la situació d'avui; el vostre balanç general pot ser d'una altra data.

`Reports` → `Inventory Value Summary` concilia el valor inicial, els moviments i el valor final de cada article.

## El cost mitjà d'un article sembla incorrecte

Feu clic al valor de `Total cost` o de `Qty owned` de l'article per veure la llista de totes les transaccions amb el seu import.

| Què veieu | Significat |
|---|---|
| Una compra amb quantitat i sense import, o amb import i sense quantitat | Una línia introduïda malament. Editeu el document |
| Una compra en moneda estrangera amb un valor estrany | El tipus de canvi d'aquella factura és incorrecte |
| Una factura de compra amb preus amb impostos inclosos i sense codi d'impost | L'impost s'ha inclòs en el cost |
| Vendes valorades a costos unitaris molt diferents en dates properes | Els costos unitaris es van introduir a mà, o fa massa temps que no es fa la correcció. Executeu `Inventory Cost Correction` |

## He canviat una compra antiga i el cost de vendes no ha variat

Els costos unitaris només s'actualitzen quan executeu `Inventory Cost Correction`. Executeu-la.

Si el període està bloquejat, els costos unitaris que conté no es canviaran. Consulteu [Data de bloqueig](/accountants/lock-date/).

## No puc suprimir un article d'inventari

S'ha fet servir en almenys un document. Manager en fa la llista. En lloc de suprimir-lo, marqueu `Inactive` a l'article: desapareix de les llistes i el seu historial es conserva.
