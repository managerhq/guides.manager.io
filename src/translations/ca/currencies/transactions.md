---
title: "Transaccions en moneda estrangera"
description: "Factures, rebuts, pagaments i transferències en què intervé una moneda estrangera, inclòs el pagament d'una factura estrangera des d'un compte bancari en moneda base."
sourceHash: "0b6732fe6993"
---
Introduir una transacció en moneda estrangera és el mateix que introduir-ne qualsevol altra, amb un o dos camps més. Quins camps apareixen depèn de les monedes dels elements que hi intervenen.

## La mateixa moneda als dos costats

Un client en euros paga al vostre compte bancari en euros. A un proveïdor en euros se li paga des d'aquest compte.

El document és en euros. A la part superior apareix un camp `Exchange rate`.

- Deixeu-lo buit i Manager hi posa el tipus de canvi més recent de la taula `Exchange Rates` que tingui una data igual o anterior a la del document.
- O bé escriviu el tipus de canvi real.

El tipus de canvi es desa al document i s'hi queda. Canviar la taula més endavant no modifica els documents desats.

El mateix val per a les factures: una factura de venda a un client en euros és en euros i té un camp `Exchange rate`.

## Monedes diferents: el camp de l'import en divisa

Sovint els dos costats són en monedes diferents. Un client en euros paga, i els diners entren al vostre compte bancari en dòlars, ja com a dòlars.

Quan el compte d'una línia pertany a algú que té una moneda diferent de la del document, en aquella línia apareix un camp addicional, etiquetat amb el codi de l'altra moneda. En direm l'**import en divisa**.

Aleshores introduïu tots dos imports, que és exactament la informació que hi ha a l'extracte bancari i a la factura:

| Camp | Què s'hi ha d'introduir |
|---|---|
| L'import de la línia | El que s'ha mogut al compte bancari, en la moneda del compte bancari |
| L'import en divisa | El que això liquida, en la moneda del client o del proveïdor |

El tipus de canvi es dedueix dels dos imports. No l'heu de calcular mai.

Apareix a les línies que van a `Accounts receivable`, `Accounts payable`, `Employee clearing account`, comptes especials i comptes bancaris.

### Exemple: una factura en euros cobrada en un compte en dòlars

Heu facturat 1,000 EUR a un client en euros. El banc us abona 1,150 USD.

Al rebut:

- `Received in`: el compte bancari en USD.
- Línia: `Accounts receivable` → el client → la factura.
- Import: 1,150.00.
- Import en divisa (EUR): 1,000.00.

La factura queda pagada del tot, en euros. El vostre compte bancari ha pujat 1,150 dòlars.

### Exemple: pagar a un proveïdor en euros des d'un compte en dòlars

La factura del proveïdor és de 2,000 EUR. El banc us carrega 2,240 USD.

Al pagament:

- `Paid from`: el compte bancari en USD.
- Línia: `Accounts payable` → el proveïdor → la factura.
- Import: 2,240.00.
- Import en divisa (EUR): 2,000.00.

### Exemple: un client en moneda base paga a un compte en moneda estrangera

Un client en dòlars paga 500 USD de la seva factura al vostre compte en euros, on s'abonen 455 EUR.

- `Received in`: el compte bancari en EUR. Import: 455.00.
- Import en divisa (USD): 500.00.

### Si deixeu buit l'import en divisa

Manager fa la conversió amb la taula `Exchange Rates` en la data del document. El resultat poques vegades coincidirà exactament amb la factura, i hi deixarà un petit saldo. Introduïu l'import en divisa sempre que el sapigueu.

## Transferències entre els vostres propis comptes

En una [transferència entre comptes](/banking/transfers/) entre comptes en monedes diferents, apareix un segon camp `Amount` al costat de `Received in`. Introduïu el que ha sortit d'un compte i el que ha arribat a l'altre.

| Comptes | Què introduïu |
|---|---|
| Moneda base ↔ moneda estrangera | Tots dos imports. El tipus de canvi se'n dedueix |
| Moneda estrangera ↔ una altra moneda estrangera | Tots dos imports, més un valor a `Exchange rate` per a la moneda del compte d'origen, perquè la transferència es pugui valorar en moneda base |

## Comissions bancàries i el marge del banc

El tipus de canvi del vostre banc acostuma a ser pitjor que el del mercat, i a més pot cobrar una comissió. Registreu el que ha passat realment: l'import que de debò ha arribat al vostre compte o n'ha sortit. El marge del banc acaba a `Foreign exchange gains (losses)` sense cap feina addicional. Una comissió que aparegui a part a l'extracte és un pagament a part, o una segona línia del mateix pagament, a un compte de despeses bancàries.

## Assentaments comptables i declaracions de despeses

Aquests dos documents tenen el seu propi camp `Currency`. Trieu-hi una moneda estrangera i tots els imports del document seran en aquesta moneda, convertits al valor de `Exchange rate` del document.

## Inventari i actius fixos comprats en moneda estrangera

L'inventari i els actius fixos es porten sempre en moneda base. Una factura de compra en moneda estrangera es converteix al seu propi tipus de canvi, i aquest valor en moneda base passa a ser el cost de l'element. Després no es revalora. Assegureu-vos que el tipus de canvi d'una factura així és correcte, perquè determina el vostre cost.

## Imprimir una factura en moneda estrangera amb un total en moneda base

En una factura de venda a un client estranger, marqueu `Total amount in base currency` per imprimir també el total en la vostra moneda. Algunes administracions tributàries ho exigeixen.
