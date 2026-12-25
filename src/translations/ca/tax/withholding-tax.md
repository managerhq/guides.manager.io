---
title: "Retenció d'impostos"
description: "Quan els clients han de retenir una part del que us deuen i pagar-la a l'Estat, o quan vosaltres heu de fer el mateix amb els proveïdors."
sourceHash: "342a3184fd9f"
---
En alguns països, qui paga una factura n'ha de retenir un percentatge i ingressar-lo a l'administració tributària en nom del proveïdor. El proveïdor cobra menys diners i rep un certificat per deduir-se aquest impost com a pagament a compte.

Això és diferent de l'impost sobre les vendes, l'IVA o el GST, que es gestionen amb [codis d'impost](/tax/tax-codes/). Si on sou no existeix la retenció d'impostos, salteu-vos aquesta pàgina.

També és diferent de l'impost que es descompta del sou dels treballadors, que és una deducció del [rebut de sou](/payroll/payslips/).

Manager gestiona tots dos sentits.

| Sentit | Qui reté | Opció |
|---|---|---|
| Per cobrar | Els vostres clients retenen del que us paguen | `Withholding tax receivable` |
| Per pagar | Vosaltres reteniu del que pagueu als proveïdors | `Withholding tax payable` |

## Activeu-la

Aneu a `Settings` → `Withholding tax` i marqueu-ne una o totes dues. Cadascuna afegeix el seu compte de balanç i una casella `Withholding tax` a les factures.

La retenció d'impostos només es registra a les factures. Un rebut o un pagament no té aquesta casella, de manera que una venda amb retenció s'ha d'introduir com a factura de venda, encara que es cobri al moment.

## Quan els clients us retenen

### A la factura

En una factura de venda, marqueu `Withholding tax` i introduïu un valor a `Rate`, en percentatge, o a `Amount`.

El percentatge de `Rate` s'aplica al total de la factura, inclòs l'impost sobre les vendes, l'IVA o el GST que porti. Si la vostra norma és diferent, per exemple un percentatge de l'import abans d'impostos, o percentatges diferents per a línies diferents, calculeu vosaltres mateixos la xifra i introduïu-la a `Amount`.

El total de la factura no canvia. La part retinguda es treu del que us deu el client i es passa a un saldo separat, també per client: `Withholding tax receivable`.

::: example
Factura de 1,000. El client ha de retenir el 10%.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar (client) | 900.00 | |
| Retenció d'impostos per cobrar (client) | 100.00 | |
| Vendes | | 1,000.00 |

El client us paga 900 i la factura queda totalment pagada.
:::

La pestanya `Customers` té una columna `Withholding tax receivable` que mostra el que cada client ha retingut i encara no ha certificat.

Una [nota de crèdit](/sales/credit-notes/) té la mateixa casella `Withholding tax`. Feu-la servir quan aboneu una factura que tenia impost retingut, perquè l'import retingut també es redueixi.

### Quan arriba el certificat

El client us dona un certificat que demostra que ha pagat els 100 a l'administració tributària.

La manera més ràpida és des de la pestanya `Customers`: feu clic a la xifra del client a la columna `Withholding tax receivable` i després a `New Receipt`. El client ja surt omplert. Introduïu els camps `Date`, `Amount` i `Description`; aquest últim pot ser, per exemple, el número del certificat.

O bé activeu la pestanya `Withholding Tax Receipts` amb `Customize` i feu clic a `New Withholding Tax Receipt`. La pestanya mostra tots els certificats que heu registrat.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Retenció d'impostos | 100.00 | |
| Retenció d'impostos per cobrar (client) | | 100.00 |

El compte `Withholding tax` és un actiu: impost ja pagat en nom vostre, que podeu compensar amb el vostre propi deute tributari. El compte apareix quan heu registrat el primer rebut de retenció d'impostos.

### Quan feu servir el crèdit a la declaració d'impostos

La deducció del crèdit es fa a la declaració d'impostos, no a Manager. Després, elimineu l'import que heu deduït amb un [assentament comptable](/accountants/journal-entries/) que aboni el compte `Withholding tax`. El compte que s'ha de carregar depèn de l'impost que s'ha pagat amb la retenció:

| L'impost és | Es carrega |
|---|---|
| Un impost de l'empresa, com ara l'impost sobre societats | El compte de despesa per impostos o de passiu per impostos que redueix |
| L'impost sobre la renda personal del propietari, com en el cas d'un empresari individual o d'una societat de persones | El compte de capital del propietari, com a retirada |

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Despesa per impost sobre beneficis | 100.00 | |
| Retenció d'impostos | | 100.00 |

El vostre comptable us dirà quin cas és el vostre.

## Quan reteniu als proveïdors

### A la factura de compra

Introduïu la factura de compra pel cost complet, amb els comptes i els codis d'impost habituals. Després marqueu `Withholding tax` i introduïu el percentatge o l'import. La retenció no és una despesa vostra: la despesa es manté per l'import complet, i només baixa el que deveu al proveïdor.

::: example
Factura d'un proveïdor de 2,000. Heu de retenir el 5%.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Honoraris de consultoria | 2,000.00 | |
| Comptes per pagar (proveïdor) | | 1,900.00 |
| Impost retenció a pagar (proveïdor) | | 100.00 |

Pagueu 1,900 al proveïdor.
:::

La pestanya `Suppliers` té una columna `Withholding tax payable`.

### Pagar-la a l'administració tributària

A la pestanya `Suppliers`, feu clic a la xifra del proveïdor a la columna `Withholding tax payable` i després a `New Payment`. El pagament s'obre amb una línia per al compte `Withholding tax payable`, amb el proveïdor i l'import pendent ja omplerts. Trieu el compte bancari i deseu.

També podeu començar des de `Payments`: a la línia, trieu el compte `Withholding tax payable` i després el proveïdor.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Impost retenció a pagar (proveïdor) | 100.00 | |
| Efectiu i equivalents d'efectiu | | 100.00 |

Això no canvia el que deveu al proveïdor. Pagueu-li els 1,900 restants com sempre.

Si heu de donar un certificat als proveïdors, o detallar-los en una declaració, la pantalla que hi ha darrere de cada xifra de la columna `Withholding tax payable` mostra tots els imports retinguts i pagats d'aquell proveïdor.

## Coses que heu de comprovar al vostre país

Els percentatges, quins pagaments hi estan subjectes, si el percentatge s'aplica abans o després de l'impost sobre les vendes, i com són els certificats: tot això depèn del vostre país. Pregunteu-ho al vostre comptable o a l'administració tributària, i introduïu un valor a `Amount` en lloc de `Rate` quan el càlcul no sigui un simple percentatge de la factura.
