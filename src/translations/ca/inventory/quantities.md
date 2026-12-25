---
title: "Les quantitats que controla Manager"
navTitle: "Tipus de quantitat"
description: "Quantitat física (disponible), Quantitat en propietat, Quantitat a lliurar, Quantitat a rebre, Quantitat reservada i la resta. Què vol dir cadascuna, què la fa canviar i un simulador per provar-ho."
sourceHash: "7a78d14c9cc2"
---
La majoria dels sistemes d'existències guarden un sol número per article: quants n'hi ha. Manager en guarda uns quants, perquè la pregunta «quants en tenim?» té més d'una resposta honesta.

Imagineu que ahir vau facturar 10 cadires a un client i que les cadires encara són al vostre magatzem, esperant el transportista. Quantes cadires teniu? N'hi ha deu allà plantades. Cap és vostra. Manager mostra tots dos fets.

## Dues preguntes

**De qui és?** La propietat canvia amb les **factures**. Una factura de compra fa que les mercaderies siguin vostres. Una factura de venda fa que siguin del client. La propietat és el que compta per als vostres comptes: el valor de les existències al vostre balanç general és el valor del que és vostre.

**On és?** La ubicació canvia amb els **rebuts de mercaderies i les notes d'entrega**. Un rebut de mercaderies posa mercaderies al vostre prestatge. Una nota d'entrega les en treu. Aquests documents no porten diners i no toquen mai els vostres comptes.

La distància entre les dues preguntes dona dos números més: les mercaderies que són vostres i encara no han arribat, i les mercaderies que són al vostre prestatge i ja no són vostres.

## Les columnes de quantitat

A la pestanya `Inventory Items`, feu clic a `Edit columns` per mostrar-les. Atenció: Manager en català mostra el mateix nom, «Quantitat disponible», per a dues columnes diferents: les existències físiques (el que teniu al prestatge) i la quantitat lliure per prometre (el que encara podríeu prometre a un client nou). En aquesta guia s'indica cada vegada entre parèntesis de quina de les dues es tracta.

| Columna | Significat | Com es calcula |
|---|---|---|
| `Qty on hand` (existències físiques) | El que teniu físicament en el vostre poder | Mercaderies rebudes menys mercaderies lliurades |
| `Qty to receive` | Us ho han facturat, però les mercaderies no han arribat | Factures de compra menys rebuts de mercaderies |
| `Qty to deliver` | Ho heu facturat, però no heu lliurat les mercaderies | Factures de venda menys notes d'entrega |
| `Qty owned` | El que us pertany | `Qty on hand` (existències físiques) + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Promès en comandes de venda que encara no s'han facturat ni lliurat | De les comandes de venda |
| `Qty available` (lliure per prometre) | El que encara podríeu prometre a un client nou | `Qty on hand` (existències físiques) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | En comandes de compra que encara no s'han facturat ni rebut | De les comandes de compra |
| `Qty to be available` | El que podreu vendre quan hagi arribat tot el que és de camí | `Qty available` (lliure per prometre) + `Qty to receive` + `Qty on order` |
| `Qty desired` | El nivell d'existències que voleu mantenir | El punt de reordre definit a l'article |
| `Qty to order` | Quantes unitats heu de comprar per tornar al nivell desitjat | `Qty desired` − `Qty to be available`, quan el resultat és superior a zero |

La que cal recordar:

**Quantitat en propietat = Quantitat física (disponible) + Quantitat a rebre − Quantitat a lliurar**

## Proveu-ho

Registreu documents d'un article i observeu els números.

L'exemple comença amb els quatre documents i les quatre quantitats que més importen. Feu clic en una factura de compra, un rebut de mercaderies, una factura de venda i una nota d'entrega, i després proveu-ho en un altre ordre: lliureu abans de facturar, o factureu abans que arribin les mercaderies.

Quan això quedi clar, feu servir el botó «+ Afegeix» de la part superior de l'exemple per incorporar-hi factures que mouen les existències en un sol pas, després comandes i després la reposició.

<div data-widget="inventory-qty"></div>

## Què canvia cada document

`q` és la quantitat de la línia. Un guió vol dir que no hi ha cap canvi.

| Document | En propietat | Física | A rebre | A lliurar | Reservada | En comanda |
|---|---|---|---|---|---|---|
| Comanda de compra | – | – | – | – | – | +q |
| Factura de compra | +q | – | +q | – | – | −q si està vinculada a la comanda |
| Factura de compra amb `Also acts as goods receipt` | +q | +q | – | – | – | −q si està vinculada |
| Rebut de mercaderies | – | +q | −q | – | – | −q si està vinculat i encara no s'ha facturat |
| Nota de dèbit (devolució al proveïdor) | −q | – | −q | – | – | – |
| Nota de dèbit amb `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Comanda de venda | – | – | – | – | +q | – |
| Factura de venda | −q | – | – | +q | −q si està vinculada a la comanda | – |
| Factura de venda amb `Also acts as delivery note` | −q | −q | – | – | −q si està vinculada | – |
| Nota d'entrega | – | −q | – | −q | −q si està vinculada i encara no s'ha facturat | – |
| Nota de crèdit (devolució del client) | +q | – | – | −q | – | – |
| Nota de crèdit amb `Also acts as delivery note` | +q | +q | – | – | – | – |
| Rebut amb l'article en una línia (venda al comptat) | −q | −q | – | – | – | – |
| Pagament o declaració de despeses amb l'article (compra al comptat) | +q | +q | – | – | – | – |
| Baixa d'inventari | −q | −q | – | – | – | – |
| Transferència d'inventari | – | −q en una ubicació, +q en una altra | – | – | – | – |
| Ordre de producció | Article acabat +, materials − | El mateix | – | – | – | – |

Les vendes i les compres al comptat mouen les mercaderies a l'instant: no hi ha cap fase «a lliurar» quan el client surt per la porta amb les mercaderies.

### Com s'alliberen les comandes

Una línia de comanda deixa de comptar com a reservada, o en comanda, tan bon punt **o bé** es factura **o bé** es lliura, el que passi primer. A partir d'aquell moment, la quantitat es controla a `Qty to deliver` o a `Qty to receive`, o simplement desapareix.

Perquè això funcioni, la factura o la nota d'entrega ha d'estar vinculada a la comanda. Ho està quan la creeu amb `Copy to` des de la comanda, o quan trieu la comanda al seu formulari.

## La casella que ho decideix tot

En una factura de venda: `Also acts as delivery note`.
En una factura de compra: `Also acts as goods receipt`.

| | Casella marcada | Casella sense marcar |
|---|---|---|
| Factura de venda | Les mercaderies surten de `Qty on hand` (existències físiques) ara | Les mercaderies continuen al vostre poder i es mostren a `Qty to deliver` fins que introduïu una nota d'entrega |
| Factura de compra | Les mercaderies s'afegeixen a `Qty on hand` (existències físiques) ara | Les mercaderies es mostren a `Qty to receive` fins que introduïu un rebut de mercaderies |

És una decisió que es pren a cada document, no una configuració de l'empresa ni de l'article. Manager no mira si les pestanyes `Delivery Notes` o `Goods Receipts` estan activades.

::: warning L'error d'inventari més freqüent
Si no marqueu mai la casella i no introduïu mai notes d'entrega ni rebuts de mercaderies, `Qty on hand` (existències físiques) es queda on era al principi, mentre que `Qty to deliver` i `Qty to receive` creixen sense límit. `Qty owned` continua sent correcta.

Decidiu com treballeu i després definiu-ho a `Form Defaults`:

- **Les mercaderies es mouen amb la factura:** marqueu les dues caselles a `Form Defaults` de les factures de venda i de les factures de compra.
- **Les mercaderies es mouen per separat:** deixeu les caselles sense marcar i feu servir les pestanyes `Delivery Notes` i `Goods Receipts`.
:::

## Exemple pràctic

Veneu cadires. No teniu res en existències.

| Pas | Document | Física | A rebre | A lliurar | En propietat | Reservada | En comanda |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Comanda de compra de 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Factura de compra de 20, vinculada a la comanda | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Rebut de mercaderies de 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Comanda de venda de 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Factura de venda de 8, vinculada a la comanda | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Nota d'entrega de 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Després del pas 4, `Qty available` (lliure per prometre) és 12: vint al prestatge, vuit de promeses. Després del pas 5 continua sent 12: vint al prestatge, vuit que són d'un client.

## Consulta el detall

Cada quantitat és un enllaç.

| Feu clic a | Per veure |
|---|---|
| `Qty on hand` (existències físiques) | La quantitat a cada ubicació de l'inventari i, després, les transaccions |
| `Qty owned` | Totes les transaccions de l'article, amb un total acumulat |
| `Qty to deliver` | Quins clients esperen |
| `Qty to receive` | Quins proveïdors encara han de lliurar |
| `Qty reserved` | Les comandes de venda |
| `Qty on order` | Les comandes de compra |

## Reposició

Marqueu `Reorder point` en un article i introduïu el valor de `Qty desired`. Afegiu la columna `Qty to order` a la llista. Ordeneu per aquesta columna i teniu una llista de la compra que ja té en compte les existències que són de camí i les que ja estan promeses.

## Una Quantitat física (disponible) negativa

Manager permet que `Qty on hand` (existències físiques) baixi per sota de zero i la mostra en vermell. Vol dir que n'ha sortit més del que n'ha arribat, segons el que heu introduït. Causes habituals: un rebut de mercaderies que no es va introduir, una compra introduïda després de la venda, o una factura de compra sense `Also acts as goods receipt`. Consulteu [Problemes amb l'inventari](/inventory/troubleshooting/).
