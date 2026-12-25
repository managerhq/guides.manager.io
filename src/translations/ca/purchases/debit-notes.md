---
title: "Notes de dèbit"
description: "Registreu una reducció del que deveu a un proveïdor per devolucions, imports cobrats de més i ràpels."
sourceHash: "c7f8e7cf32bd"
---
Una nota de dèbit és l'equivalent, pel costat de les compres, d'una nota de crèdit. Redueix el que deveu a un proveïdor i redueix la despesa o les existències que havíeu registrat.

Els proveïdors solen anomenar «nota de crèdit» el document que us envien, perquè des del seu costat ho és. A Manager l'introduïu com a nota de dèbit.

Feu-ne servir una quan:

- torneu mercaderies al proveïdor,
- el proveïdor us ha cobrat de més i ho corregeix, o
- el proveïdor us concedeix un ràpel després d'haver facturat.

Activeu `Debit Notes` amb `Customize`.

## Crear una nota de dèbit

Des de la factura de compra: `Copy to` → `New Debit Note`. Elimineu les línies que no estiguin afectades i ajusteu la resta.

O bé feu clic a `New Debit Note`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Issue date` | La data de l'abonament del proveïdor |
| `Reference` | El número de document del proveïdor |
| `Supplier` | De qui és |
| `Purchase Invoice` | La factura a què correspon, o deixeu-hi `Automatic` |
| Línies | Els mateixos articles o comptes que a la factura, amb les quantitats i els preus que s'anul·len |
| `Also acts as goods receipt` | Per als articles d'inventari tornats: les mercaderies surten de les vostres existències amb aquesta nota de dèbit |

Introduïu xifres positives.

Si feu servir rebuts de mercaderies i les mercaderies tornades s'havien rebut amb un d'aquests rebuts, podeu deixar `Also acts as goods receipt` sense marcar i registrar la sortida de les mercaderies amb un rebut de mercaderies de quantitat negativa.

Una nota de dèbit és per als vostres propis registres. Normalment no s'envia al proveïdor.

## Què fa

Una nota de dèbit de 100 més un 10% d'impost:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per pagar (el proveïdor) | 110.00 | |
| El compte de despesa, o Inventari | | 100.00 |
| Impost a pagar | | 10.00 |

- Si la factura no està pagada, el seu saldo baixa.
- Si ja l'havíeu pagada, el proveïdor us deu diners. El seu estat passa a ser `Overpaid`. El saldo a favor vostre s'aplica a la seva pròxima factura.

Si a `Purchase Invoice` heu triat una factura ja pagada, el saldo a favor es queda en aquella factura i la factura mateixa mostra `Overpaid`. Deixeu el camp en `Automatic` si voleu que el saldo a favor vagi a la pròxima factura. Vegeu [Factures de compra](/purchases/purchase-invoices/).

::: note Si la compra no era una factura
Una nota de dèbit redueix `Accounts payable`. Si vau comprar amb un simple pagament, res no va passar per `Accounts payable`, de manera que no n'heu de fer servir cap. Quan us tornin els diners, registreu un rebut al mateix compte de despesa o article que la compra.
:::

## Recuperar els diners

Si el proveïdor us reemborsa en lloc de deixar-vos un saldo a favor:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, i trieu-lo.
3. Línia: `Accounts payable` → el proveïdor. Import: el reemborsament.
