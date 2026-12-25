---
title: "Pagar als proveïdors"
description: "Registreu el pagament de factures de proveïdors, els pagaments parcials, els pagaments a la bestreta i les compensacions."
sourceHash: "f6985db32757"
---
Quan pagueu la factura d'un proveïdor, registreu un pagament a `Accounts payable`. La despesa ja es va comptar quan vau introduir la factura de compra, de manera que el pagament no ha de tornar a anar a un compte de despesa.

## La manera ràpida

1. Obriu la factura de compra amb `View`.
2. Feu clic a `Copy to` → `New Payment`.
3. Manager omple el proveïdor, el compte, la factura i el saldo pendent. Indiqueu la `Date` i trieu el compte a `Paid from`.
4. Feu clic a `Create`.

## La manera llarga

En un pagament nou:

1. `Payee`: `Supplier`, i trieu el proveïdor.
2. A la línia, `Account`: `Accounts payable`. Després trieu el `Supplier`, i la `Invoice` o deixeu-hi `Automatic`.
3. Introduïu l'import.

## Què fa

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per pagar (el proveïdor) | 550.00 | |
| Efectiu i equivalents d'efectiu (el compte bancari) | | 550.00 |

## Diverses factures en un sol pagament

Afegiu una línia per factura, o feu servir una sola línia amb `Invoice` en `Automatic`. L'assignació automàtica funciona igual que amb els clients: els diners van a les factures impagades del proveïdor per ordre de data de venciment. Vegeu [Cobrar](/sales/getting-paid/) per conèixer la regla i provar-ne un exemple.

Per pagar tot el que deveu a un proveïdor, amb cada factura identificada: obriu `Reports` → `Supplier Statements (Unpaid Invoices)`, visualitzeu l'estat de compte del proveïdor i feu clic a `Copy to` → `New Payment`. El pagament té una línia per a cada factura impagada. Elimineu les línies que no pagueu, trieu el compte a `Paid from` i feu clic a `Create`.

## Pagaments parcials

Introduïu el que heu pagat. La factura conserva un `Balance due` per la resta.

## Pagar a la bestreta

Alguns proveïdors volen una bestreta abans de lliurar.

1. Registreu un pagament a `Accounts payable` → el proveïdor, sense factura.
2. L'estat del proveïdor passa a ser `Overpaid`: us deu mercaderies o els diners.
3. Quan arribi la seva factura i la introduïu, la bestreta s'hi aplica automàticament.

A la bestreta:

- No trieu cap `Item`, encara que la bestreta sigui per a existències. Encara no s'ha comprat res. Les mercaderies les registra la factura de compra.
- Deixeu `Tax Code` buit, tret que la vostra normativa fiscal consideri que la bestreta mateixa està subjecta a l'impost. Si no n'esteu segurs, consulteu-ho amb el vostre comptable.

El mateix tractament serveix per a la reserva d'un hotel, un pagament anticipat a una companyia de subministraments o la fiança d'un llogater pagada a l'arrendador, sempre que el proveïdor us hagi de facturar més endavant. La bestreta només es consumeix amb una factura de compra. Un simple pagament a un compte de despesa la deixa allà, sense aplicar.

## Descomptes per pagament anticipat

Un proveïdor ofereix un 5% de descompte si pagueu en 10 dies. L'aprofiteu. El descompte és una reducció del preu, i cal informar-ne Manager; si no, un 5% de la factura queda sense pagar.

Una factura de 300.00 més un 10% d'impost és de 330.00. Pagueu 313.50. El descompte és de 16.50.

**Amb una nota de dèbit.** Introduïu una [nota de dèbit](/purchases/debit-notes/) per al proveïdor, amb la factura triada a `Purchase Invoice`:

- Línia: el mateix compte de despesa que la factura, o un compte propi com ara «Descomptes obtinguts» si voleu veure quant estalvieu. `Unit price` 16.50, el mateix `Tax Code`, i `Amounts are tax inclusive` marcat.

El saldo de la factura baixa a 313.50. Pagueu aquest import.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per pagar (el proveïdor) | 16.50 | |
| El compte de despesa | | 15.00 |
| Impost a pagar | | 1.50 |

**Sense nota de dèbit.** Poseu el descompte al pagament mateix, com a segona línia amb un import negatiu:

| Línia | Compte | Codi d'impost | Import |
|---|---|---|--:|
| 1 | `Accounts payable` → el proveïdor → la factura | | 330.00 |
| 2 | El compte de despesa | 10% | −16.50 |

El pagament suma 313.50, la factura queda pagada del tot i els assentaments són els mateixos.

Si la factura tenia línies amb tipus impositius diferents, feu servir una línia de descompte per cada tipus.

::: warning El descompte redueix l'impost?
A la majoria de llocs, un descompte per pagament anticipat abaixa el preu, de manera que també abaixa l'impost que podeu deduir, com en l'exemple anterior. En alguns no és així. Llavors no poseu codi d'impost a la línia del descompte. Comproveu la norma que s'aplica al vostre país.
:::

## Un proveïdor us fa un abonament

Si el proveïdor redueix el que deveu, introduïu una [nota de dèbit](/purchases/debit-notes/). Si us torna diners, registreu un rebut del proveïdor a `Accounts payable`.

## Compensar amb el saldo d'un client

Quan una mateixa part és alhora client i proveïdor i acordeu compensar els dos saldos, feu servir un assentament comptable:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per pagar → el proveïdor | 300.00 | |
| Comptes per cobrar → el client | | 300.00 |

## Planificar què s'ha de pagar

`Reports` → `Aged Payables` mostra les factures impagades per antiguitat. A la pestanya `Purchase Invoices`, ordeneu per `Due date` o per `Days overdue`.

## Pagaments que arriben amb una importació bancària

Si pagueu des de la banca en línia i importeu l'extracte, el pagament arriba sense categoria. Categoritzeu-lo a `Accounts payable` → el proveïdor. Una [regla bancària](/banking/bank-rules/) ho pot fer per als proveïdors que pagueu habitualment.
