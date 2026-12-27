---
title: "Les quantitats que controla Manager"
navTitle: "Tipus de quantitat"
description: "Quantitat física (disponible), Quantitat en propietat, Quantitat a lliurar, Quantitat a facturar, Quantitat a rebre, Quantitat reservada i la resta. Què vol dir cadascuna, què la fa canviar i un simulador per provar-ho."
sourceHash: "41f0388ef16c"
---
La majoria dels sistemes d'existències guarden un sol número per article: quants n'hi ha. Manager en guarda uns quants, perquè la pregunta «quants en tenim?» té més d'una resposta honesta.

Imagineu que ahir vau facturar 10 cadires a un client i que les cadires encara són al vostre magatzem, esperant el transportista. Quantes cadires teniu? N'hi ha deu allà plantades. Cap és vostra. Manager mostra tots dos fets.

## Dues preguntes

**De qui és?** La propietat canvia amb les **factures**. Una factura de compra fa que les mercaderies siguin vostres. Una factura de venda fa que siguin del client. La propietat és el que compta per als vostres comptes: el valor de les existències al vostre balanç general és el valor del que és vostre.

**On és?** La ubicació canvia amb els **rebuts de mercaderies i les notes d'entrega**. Un rebut de mercaderies posa mercaderies al vostre prestatge. Una nota d'entrega les en treu. Aquests documents no porten diners i no toquen mai els vostres comptes.

La distància entre les dues preguntes dona dos números més: les mercaderies que són vostres i encara no han arribat, i les mercaderies que són al vostre prestatge i ja no són vostres.

La distància també pot anar en l'altre sentit, quan les mercaderies es mouen abans que la factura: mercaderies que són al vostre prestatge i encara no són vostres, i mercaderies que han sortit però encara són vostres. Això dona dos números més.

## Les columnes de quantitat

A la pestanya `Inventory Items`, feu clic a `Edit columns` per mostrar-les. Atenció: Manager en català mostra el mateix nom, «Quantitat disponible», per a dues columnes diferents: les existències físiques (el que teniu al prestatge) i la quantitat lliure per prometre (el que encara podríeu prometre a un client nou). En aquesta guia s'indica cada vegada entre parèntesis de quina de les dues es tracta.

| Columna | Significat | Com es calcula |
|---|---|---|
| `Qty on hand` (existències físiques) | El que teniu físicament en el vostre poder | Mercaderies rebudes menys mercaderies lliurades |
| `Qty to receive` | Us ho han facturat, però les mercaderies no han arribat | Factures de compra menys rebuts de mercaderies |
| `Qty awaiting invoice` | Les mercaderies han arribat, però el proveïdor no us les ha facturat | Rebuts de mercaderies menys factures de compra |
| `Qty to deliver` | Ho heu facturat, però no heu lliurat les mercaderies | Factures de venda menys notes d'entrega |
| `Qty to invoice` | Heu lliurat les mercaderies, però no les heu facturat | Notes d'entrega menys factures de venda |
| `Qty owned` | El que us pertany | `Qty on hand` (existències físiques) + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Promès en comandes de venda que encara no s'han facturat ni lliurat | De les comandes de venda |
| `Qty available` (lliure per prometre) | El que encara podríeu prometre a un client nou | `Qty on hand` (existències físiques) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | En comandes de compra que encara no s'han facturat ni rebut | De les comandes de compra |
| `Qty to be available` | El que podreu vendre quan hagi arribat tot el que és de camí | `Qty available` (lliure per prometre) + `Qty to receive` + `Qty on order` |
| `Qty desired` | El nivell d'existències que voleu mantenir | El punt de reordre definit a l'article |
| `Qty to order` | Quantes unitats heu de comprar per tornar al nivell desitjat | `Qty desired` − `Qty to be available`, quan el resultat és superior a zero |

`Qty to deliver` i `Qty to invoice` són les dues cares d'un mateix saldo, que es porta per a cada client: factures de venda menys notes d'entrega. Quan a un client li heu facturat més del que li heu lliurat, la diferència és `Qty to deliver`. Quan li heu lliurat més del que li heu facturat, és `Qty to invoice`. Un client no té mai totes dues per al mateix article.

`Qty to receive` i `Qty awaiting invoice` funcionen de la mateixa manera per a cada proveïdor.

Com que el saldo es porta per a cada client i per a cada proveïdor, l'un no compensa l'altre. Si deveu 10 cadires a un client i n'heu lliurat 4 a un altre sense facturar-les, l'article mostra `Qty to deliver` 10 i `Qty to invoice` 4.

La que cal recordar, quan la factura sempre arriba primer:

**Quantitat en propietat = Quantitat física (disponible) + Quantitat a rebre − Quantitat a lliurar**

La versió completa, per a quan les mercaderies també es mouen abans que la factura:

**Quantitat en propietat = Quantitat física (disponible) + Quantitat a rebre − Quantitat pendent de factura − Quantitat a lliurar + Quantitat a facturar**

## Proveu-ho

Registreu documents d'un article i observeu els números.

L'exemple comença amb els quatre documents i les quatre quantitats que més importen. Feu clic en una factura de compra, un rebut de mercaderies, una factura de venda i una nota d'entrega, i després proveu-ho en un altre ordre: lliureu abans de facturar, o rebeu mercaderies abans que el proveïdor us les facturi. `Qty to invoice` i `Qty awaiting invoice` apareixen a l'exemple la primera vegada que les necessiteu.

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

### Quan les mercaderies es mouen abans que la factura

La taula anterior dona per fet que la factura arriba primer. Quan les mercaderies es mouen primer, canvia l'altra quantitat de la parella:

| Document | Què canvia |
|---|---|
| Nota d'entrega de mercaderies encara no facturades | `Qty to invoice` +q, i `Qty to deliver` no canvia |
| Factura de venda de mercaderies ja lliurades | `Qty to invoice` −q, i `Qty to deliver` no canvia |
| Rebut de mercaderies encara no facturades | `Qty awaiting invoice` +q, i `Qty to receive` no canvia |
| Factura de compra de mercaderies ja rebudes | `Qty awaiting invoice` −q, i `Qty to receive` no canvia |

La quantitat en propietat i la física canvien com a la taula anterior.

Manager aparella les factures i els moviments per client i article, o per proveïdor i article, no document per document. La factura de venda no ha d'esmentar la nota d'entrega, i cap de les dues ha d'estar vinculada a una comanda de venda.

Un document pot fer una mica de cada cosa. Si a un client li heu facturat 6 cadires que encara teniu vosaltres i n'hi lliureu 10, `Qty to deliver` baixa en 6 i `Qty to invoice` puja en 4.

### Com s'alliberen les comandes

Una línia de comanda deixa de comptar com a reservada, o en comanda, tan bon punt **o bé** es factura **o bé** es lliura, el que passi primer. A partir d'aquell moment, la quantitat es controla per al client o el proveïdor, no per a la comanda, o simplement desapareix:

| Què ha passat primer | On va la quantitat |
|---|---|
| Factura de venda | `Qty to deliver`, fins que lliureu |
| Nota d'entrega | `Qty to invoice`, fins que factureu |
| Factura de compra | `Qty to receive`, fins que arribin les mercaderies |
| Rebut de mercaderies | `Qty awaiting invoice`, fins que el proveïdor us facturi |

Per això n'hi ha prou amb qualsevol de les dues coses per acabar amb la comanda. Sigui quina sigui la meitat que encara ha de venir, hi ha una quantitat que us la continua recordant.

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

La mateixa venda quan les mercaderies surten primer. Els passos de l'1 al 4 són com més amunt.

| Pas | Document | Física | A lliurar | A facturar | En propietat | Reservada |
|---|---|--:|--:|--:|--:|--:|
| 4 | Comanda de venda de 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Nota d'entrega de 8, vinculada a la comanda | 12 | 0 | 8 | 20 | 0 |
| 6 | Factura de venda de 8 | 12 | 0 | 0 | 12 | 0 |

Després del pas 5 les cadires han sortit, la comanda ja no reserva res i encara en teniu 20 en propietat: les vuit de `Qty to invoice` són vostres fins que les factureu.

## Consulta el detall

Cada quantitat és un enllaç.

| Feu clic a | Per veure |
|---|---|
| `Qty on hand` (existències físiques) | La quantitat a cada ubicació de l'inventari i, després, les transaccions |
| `Qty owned` | Totes les transaccions de l'article, amb un total acumulat |
| `Qty to deliver` | Quins clients esperen |
| `Qty to invoice` | Quins clients tenen mercaderies que no heu facturat |
| `Qty to receive` | Quins proveïdors encara han de lliurar |
| `Qty awaiting invoice` | Quins proveïdors encara us han de facturar |
| `Qty reserved` | Les comandes de venda |
| `Qty on order` | Les comandes de compra |

## Reposició

Marqueu `Reorder point` en un article i introduïu el valor de `Qty desired`. Afegiu la columna `Qty to order` a la llista. Ordeneu per aquesta columna i teniu una llista de la compra que ja té en compte les existències que són de camí i les que ja estan promeses.

## Per què funciona així

Hi ha tres decisions en la manera de comptar de Manager de les quals val la pena conèixer els motius.

### Una comanda només necessita una de les dues coses

Pot semblar que una comanda hauria de quedar oberta fins que s'hagi facturat i també lliurat. Manager la deixa anar després de la primera de les dues coses, per aquests motius:

- **No tothom fa servir tots dos documents.** Si marqueu `Also acts as delivery note`, o no controleu els lliuraments de cap manera, una regla que esperés totes dues coses deixaria totes les comandes obertes per sempre.
- **Només un document ha d'estar vinculat a la comanda.** La segona meitat es troba per client i article, de manera que es compta encara que ningú hi hagi triat la comanda.
- **No es perd res.** La meitat que encara ha de venir no s'oblida, es trasllada: a `Qty to deliver` o a `Qty to invoice` en una venda, a `Qty to receive` o a `Qty awaiting invoice` en una compra. Aquestes xifres s'hi queden fins que s'introdueix el segon document.

Així, una comanda respon una sola pregunta: hi queda res sobre el qual ningú hagi fet encara cap pas? El que encara deveu a un client, o el que un client encara us deu, és una pregunta sobre el client, i és allà on Manager la respon.

### Les factures i els lliuraments s'aparellen per article, no d'un en un

Deu cadires del mateix tipus són intercanviables. Si n'heu lliurat 10 a un client en tres viatges i les factureu d'un cop a final de mes, tant és quina línia de la factura correspon a quin viatge: 10 de lliurades i 10 de facturades no deixen res pendent.

Per això una factura de venda no ha d'esmentar les seves notes d'entrega, i per això facturar en bloc molts lliuraments petits funciona sense passos addicionals.

### Cada client i cada proveïdor es compta per separat

Les mercaderies que deveu a un client no queden cobertes per les que heu lliurat a un altre. Si les dues coses se sumessin, 10 cadires que encara deveu a un client i 10 de lliurades sense factura a un altre es mostrarien com si no hi hagués res a fer, quan hi ha dues coses a fer. El mateix val per als proveïdors.

## Una Quantitat física (disponible) negativa

Manager permet que `Qty on hand` (existències físiques) baixi per sota de zero i la mostra en vermell. Vol dir que n'ha sortit més del que n'ha arribat, segons el que heu introduït. Causes habituals: un rebut de mercaderies que no es va introduir, una compra introduïda després de la venda, o una factura de compra sense `Also acts as goods receipt`. Consulteu [Problemes amb l'inventari](/inventory/troubleshooting/).
