---
title: "Factures de compra"
description: "Introduïu les factures que us envien els proveïdors perquè la despesa compti en la data correcta i sapigueu què deveu."
sourceHash: "508da6b0f6c5"
---
Una factura de compra és una factura d'un proveïdor que pagareu més endavant. No la creeu vosaltres: la crea el proveïdor. La introduïu a Manager perquè els vostres llibres mostrin la despesa i el deute.

::: note Heu pagat a l'acte? No us cal cap factura de compra
Si pagueu en el moment de comprar, no hi ha cap deute per registrar. Introduïu un pagament en lloc d'una factura i trieu a la seva línia el compte de despeses o l'article: vegeu [Triar el compte](/banking/receipts-and-payments/#choosing-the-account). L'excepció és una compra amb retenció d'impostos, que ha de ser una factura encara que es pagui a l'acte.
:::

Activeu `Suppliers` i `Purchase Invoices` amb `Customize`.

## Introduir una factura de compra

Obriu `Purchase Invoices` i feu clic a `New Purchase Invoice`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Issue date` | La data impresa a la factura del proveïdor |
| `Due date` | `Immediate`, `Net` amb un nombre de dies, o `By` amb una data |
| `Reference` | El número de factura del proveïdor |
| `Supplier` | De qui és |
| `Purchase Quote`, `Purchase Order` | Vincles opcionals |
| `Description` | Opcional |

Les línies:

| Columna | Què s'hi ha d'introduir |
|---|---|
| `Item` | Un article d'inventari o un article fora d'inventari, si en feu servir. Els articles fora d'inventari també serveixen per a les compres: assigneu-ne a un un compte de compra i un preu a `Settings` → `Non-inventory Items`, per a alguna cosa que compreu habitualment, i en triar-lo s'omple la línia |
| `Account` | Què era la compra: un compte de despesa, o un actiu com ara `Fixed assets, at cost` |
| `Description` | Detall opcional |
| `Qty`, `Unit price` | Quantitat i preu per unitat |
| `Discount` | Si la columna de descompte està activada |
| `Tax Code` | L'impost de la línia, si el podeu deduir |
| `Project`, `Division` | Si en feu servir |

Opcions sota les línies:

| Opció | Què fa |
|---|---|
| `Amounts are tax inclusive` | Els preus que heu escrit inclouen l'impost |
| `Freight-in` | Afegeix el transport i costos similars al cost dels articles d'inventari de la factura. Vegeu [Càlcul del cost de l'inventari](/inventory/costing/). Si el transport el factura algú que no és el proveïdor de les mercaderies, vegeu [Transport facturat per un tercer](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Si heu de practicar una retenció en pagar a aquest proveïdor |
| `Also acts as goods receipt` | Per als articles d'inventari: les mercaderies han arribat amb aquesta factura. Vegeu [Les quantitats que controla Manager](/inventory/quantities/) |
| `Closed invoice` | Amaga la factura de les llistes on es tria una factura |

Feu clic a `Create`.

::: warning Els números del proveïdor o els vostres, no tots dos
`Reference` pot contenir el número de factura del proveïdor, o bé podeu marcar `Automatic reference` i deixar que Manager numeri les factures. La numeració automàtica agafa el número més alt ja utilitzat i hi suma un, de manera que un sol número de factura de proveïdor com ara 884213 fa que el següent número automàtic sigui 884214. Trieu un mètode i manteniu-lo.
:::

Per a una factura semblant a una que ja heu introduït, obriu la factura anterior i feu clic a `Clone`. Si vau emetre una comanda de compra, obriu-la i feu servir `Copy to` → `New Purchase Invoice`. Vegeu [Pressupostos de compra, comandes de compra i rebuts de mercaderies](/purchases/purchase-orders/).

::: tip Adjunteu-hi l'original
Després de desar, adjunteu un escaneig o una foto de la factura del proveïdor des de la pantalla de visualització. Sempre la podreu trobar, i el vostre comptable la podrà veure sense haver-la de demanar.
:::

## Què fa als vostres comptes

Una factura de 500 de reparacions més un 10% d'impost:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Reparacions i manteniment | 500.00 | |
| Impost a pagar | 50.00 | |
| Comptes per pagar (el proveïdor) | | 550.00 |

L'impost que heu pagat redueix el que deveu a l'administració tributària, i per això és un càrrec a `Tax payable`.

Si una línia té un article d'inventari, l'import va al compte `Inventory on hand` en lloc d'anar a una despesa. Es converteix en despesa quan les mercaderies es venen.

## Què s'ha de triar com a compte

| La factura és per | Compte |
|---|---|
| Una despesa corrent: lloguer, electricitat, telèfon, reparacions | El compte de despesa |
| Mercaderies per revendre que controleu com a existències | Trieu l'article d'inventari a la línia |
| Equips, vehicles, mobiliari | `Fixed assets, at cost`, i després l'actiu. Creeu primer l'actiu a la pestanya `Fixed Assets` |
| Alguna cosa que repercutireu a un client | `Billable expenses`, i després el client. Vegeu [Temps i despeses facturables](/sales/billable-time/) |
| Una despesa que cobreix mesos futurs, com ara una assegurança anual | Un compte d'actiu «Despeses anticipades», que s'imputa mes a mes amb un [assentament comptable](/accountants/journal-entries/) |

## Estats

Els mateixos que per a les factures de venda, vistos des del vostre costat:

| Estat | Significat |
|---|---|
| `Coming due` | Impagada, encara no vençuda |
| `Overdue` | Impagada, passada la data de venciment |
| `Paid in full` | No queda res per pagar |
| `Overpaid` | Heu pagat més que el total de la factura |

El pagament s'explica a [Pagar als proveïdors](/purchases/paying-suppliers/).

### Una factura que mostra Pagat en excés

`Overpaid` en una factura vol dir que s'hi ha aplicat més que el seu total. Feu clic al `Balance due` de la factura per veure totes les transaccions que s'hi han aplicat. La causa sol ser una d'aquestes:

| Causa | Solució |
|---|---|
| El pagament es va escriure amb un import equivocat | Editeu el pagament |
| El pagament es va aplicar a una factura equivocada | Editeu el pagament i trieu la factura correcta |
| Realment heu pagat de més | Editeu el pagament i dividiu-lo en dues línies: una pel total de la factura amb la factura triada, i una altra per l'excés amb `Invoice` en `Automatic`. L'excés va a les altres factures impagades del proveïdor, començant per la de venciment més antic, o queda com a saldo a favor per a la següent |
| Va arribar una nota de dèbit després que la factura estigués pagada | Demaneu un reemborsament i registreu el rebut contra la factura, o bé editeu la nota de dèbit i buideu-ne el camp `Purchase Invoice` perquè el saldo a favor es reservi per a la pròxima factura |

Digueu al proveïdor què voleu: un reemborsament, o mantenir el saldo a favor al vostre compte.

## Quan el vostre total difereix del del proveïdor per un cèntim

Manager calcula el descompte i l'impost línia per línia i arrodoneix cada línia. Alguns proveïdors sumen primer les línies i després apliquen el descompte o l'impost una sola vegada. Els dos mètodes poden diferir en un cèntim o dos.

::: example
Dues línies d'11.55 i 24.59 amb un descompte del 3%.

- Línia per línia: 11.20 + 23.85 = **35.05**
- Sobre el total: 36.14 × 0.97 = 35.0558, arrodonit a **35.06**
:::

La vostra factura ha de coincidir amb la del proveïdor; si no, el seu estat de compte i el vostre `Accounts payable` no quadraran mai. En aquest cas no feu servir un descompte en percentatge. Podeu:

- escriure els preus ja descomptats a `Unit price` i afegir el cèntim que falta a un d'ells, o
- canviar la columna `Discount` a `Exact amount` i introduir descomptes que sumin la xifra del proveïdor.

No importa quina línia s'emporta el cèntim.

Si la diferència ve de l'impost, marqueu `Amounts are tax inclusive` i introduïu els preus amb l'impost inclòs que figuren a la factura del proveïdor.

## Factures que es repeteixen

El lloguer, les subscripcions i els arrendaments es poden configurar com a factures de compra recurrents a `Settings` → `Recurring Transactions`. Vegeu [Transaccions recurrents](/customize/recurring-transactions/).

## Introduir moltes factures de pressa

`Batch Create`, a la pestanya `Purchase Invoices`, permet enganxar files d'un full de càlcul. Vegeu [Llistes i eines massives](/customize/lists-and-bulk-tools/).
