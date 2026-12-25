---
title: "Temps facturable i despeses facturables"
navTitle: "Temps i despeses facturables"
description: "Anoteu sobre la marxa les hores treballades i els costos pagats per compte d'un client, i factureu-los més endavant en un sol pas."
sourceHash: "ae06c467bf8b"
---
Si cobreu per hores, o pagueu costos per compte d'un client i després els hi repercutiu, necessiteu un lloc on anar acumulant aquests imports fins que els factureu. Manager en té un per a cada cas.

## Temps facturable

### Configuració

Activeu `Billable Time` amb `Customize`. Si un client té un preu per hora habitual, introduïu-lo a la fitxa del client, a `Autofill` → `Billable Time` → `Hourly rate`.

### Anotar el temps

Obriu `Billable Time` i feu clic a `New Billable Time`.

| Camp | Què s'hi introdueix |
|---|---|
| `Date` | El dia en què es va fer la feina |
| `Customer` | Per a qui es va fer |
| `Description` | Què es va fer. Aquest text serà el de la línia de la factura |
| `Hourly rate` | S'omple a partir de la fitxa del client |
| `Hours`, `Minutes` | El temps dedicat |
| `Status` | Comença amb el valor `Uninvoiced`. No el toqueu: la facturació el canvia per vosaltres |

El temps facturable és un registre de la feina que s'ha de cobrar. No és un rellotge de fitxar: no té hores d'inici ni de final i no alimenta les nòmines.

Per anotar qui va fer la feina o de quina mena de feina es tractava, afegiu [camps personalitzats](/customize/custom-fields/) al temps facturable, per exemple el nom d'un membre de l'equip o una llista de tipus de servei. Es poden mostrar com a columnes a la pestanya, on podeu cercar-hi i ordenar-hi.

### Facturar-lo

1. Obriu la pestanya `Customers`. La columna `Uninvoiced` mostra, per a cada client, el valor del temps que encara no s'ha facturat.
2. Feu clic a l'import. Manager en llista les entrades.
3. Marqueu les que voleu facturar i feu clic a `New Sales Invoice`.

Manager crea una factura amb una línia per a cada entrada i canvia l'estat d'aquestes entrades a `Invoiced`. Cada entrada mostra ara la factura on s'ha inclòs.

La factura és una factura corrent. Feu servir `Edit` per afegir-hi altres línies, canviar un preu o fer un descompte abans d'enviar-la. Comenceu des de la llista `Uninvoiced` i afegiu les altres línies després: a la factura no hi ha cap botó per incorporar-hi temps.

### Cobrar menys del que heu anotat

| Quan | Què cal fer |
|---|---|
| Abans de facturar, i no ho facturareu mai | Editeu l'entrada i poseu el camp `Status` a `Written-off` |
| Abans de facturar, i en facturareu una part | Editeu l'entrada i reduïu-ne el temps o el preu per hora |
| En el moment de facturar | Editeu la factura nova i abaixeu el preu o introduïu un valor al camp `Discount` de la línia |
| Després de facturar | Una [nota de crèdit](/sales/credit-notes/) amb una línia al compte `Billable time - invoiced`, amb la factura seleccionada. Si el client simplement no pot pagar, doneu de baixa el deute com a incobrable: vegeu [Assentaments comptables](/accountants/journal-entries/) |

### Estats

| Estat | Significat |
|---|---|
| `Uninvoiced` | Anotat i pendent de facturar |
| `Invoiced` | Inclòs en una factura de venda |
| `Written-off` | No es facturarà. Editeu l'entrada i indiqueu-hi l'estat i la data en què hi vau renunciar |

### Com afecta els vostres comptes

::: accountant
El temps facturable es reconeix com a ingrés quan es fa la feina, no quan es factura.

Quan s'anota una entrada de 300:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Temps facturable (actiu) | 300.00 | |
| Temps facturable moviment (ingrés) | | 300.00 |

Quan es factura, aquest assentament es reverteix en la data de la factura i la línia de la factura s'abona a `Billable time - invoiced`:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar | 300.00 | |
| Factura de temps facturable (ingrés) | | 300.00 |
| Temps facturable moviment (ingrés) | 300.00 | |
| Temps facturable (actiu) | | 300.00 |

L'ingrés net dels dos passos és de 300, reconegut quan es va fer la feina. El compte `Billable time` del balanç general és la vostra feina en curs pendent de facturar. Una baixa reverteix el primer assentament en la data de la baixa.

Si canvieu el preu a la factura, només canvia la línia de `Billable time - invoiced`. La reversió és sempre pels 300 anotats. Si factureu el temps a 250, l'ingrés queda en 250: els 300 reconeguts abans, menys els 300 revertits, més els 250 facturats.
:::

Dit planerament: el temps no facturat apareix com un actiu a la pestanya `Summary` i ja compta com a ingrés.

`Reports` → `Billable Time Summary` dona els totals per client.

## Despeses facturables

Una despesa facturable és un cost que pagueu per compte d'un client i que després li cobrareu: un missatger, una taxa de registre, materials per al seu encàrrec.

### Configuració

Aneu a `Settings` → `Billable Expenses` i marqueu `Enabled`. Manager afegeix el compte `Billable expenses`.

### Anotar-ne una

Quan registreu el pagament, la factura de compra o la declaració de despeses corresponent al cost, trieu `Billable expenses` com a compte de la línia i després trieu-hi el client al camp `Customer`.

En aquest moment el cost no és una despesa vostra. Queda al balanç general com un import per recuperar.

Podeu fer el mateix en una línia d'un assentament comptable. Una [nota de dèbit](/purchases/debit-notes/) del proveïdor per un cost que havíeu fet facturable també va a `Billable expenses` i al mateix client. Apareix com un import negatiu per repercutir.

::: note L'impost sobre el cost
- **Impost que podeu recuperar** (l'IVA o el GST de les vostres compres): feu servir el codi d'impost a la línia de la compra com sempre. L'impost va al vostre compte d'impostos i només el cost net passa a ser facturable.
- **Impost que no podeu recuperar**: no feu servir cap codi d'impost i introduïu-hi el preu complet. L'impost forma part del cost que repercutiu.
:::

### Facturar-la

Apareix a la mateixa columna `Uninvoiced` de la pestanya `Customers`, al costat del temps facturable. Feu clic a l'import, marqueu les despeses i feu clic a `New Sales Invoice`.

::: accountant
En facturar, la línia de la factura s'abona a `Billable expenses - invoiced` (ingrés) i el cost original es traspassa de l'actiu `Billable expenses` a `Billable expenses - cost` (despesa). El compte de pèrdues i guanys mostra aleshores la refacturació i el seu cost en línies separades.
:::

Si la llista inclou un import negatiu procedent d'una nota de dèbit, marqueu-lo juntament amb el cost a què correspon. Si no, facturareu al client el cost complet i us quedareu l'abonament del proveïdor.

### Marge i rebaixa

La línia de la factura parteix del cost. Canvieu el preu a la factura si hi afegiu un marge o decidiu assumir una part del cost. Només canvia l'import que va a `Billable expenses - invoiced`. L'import traspassat a `Billable expenses - cost` és sempre el que vau pagar, de manera que la diferència entre els dos comptes és el vostre benefici o pèrdua en les refacturacions.

::: example
Heu pagat 350 per materials per a un client i els hi factureu a 400. `Billable expenses - invoiced` mostra 400, `Billable expenses - cost` mostra 350 i el benefici és de 50.
:::

### Un cost que no recuperareu

| Quan | Què cal fer |
|---|---|
| Abans de facturar | Editeu el pagament o la factura de compra i canvieu el compte de la línia de `Billable expenses` a un compte de despesa corrent. Passa a ser una despesa vostra |
| En el moment de facturar | Abaixeu el preu o introduïu un valor al camp `Discount` de la línia de la factura. Un descompte del 100% regala el cost |
| Després de facturar | Una [nota de crèdit](/sales/credit-notes/) amb una línia al compte `Billable expenses - invoiced`. Això redueix el que deu el client i deixa el cost tal com estava. En una nota de crèdit no podeu triar el compte `Billable expenses` mateix |

### Posar un cost en una factura a mà

La llista `Uninvoiced` és el camí segur. Si escriviu vosaltres mateixos la refacturació en una factura, trieu `Billable expenses - invoiced` com a compte de la línia. Després indiqueu a Manager a quin cost correspon:

- **El cost ja estava registrat.** Editeu el pagament o la factura de compra. A la línia de `Billable expenses`, canvieu el camp `Invoice` de `Uninvoiced` a aquesta factura de venda.
- **El cost arriba més tard.** Quan el registreu, trieu `Billable expenses`, el client i aquesta factura de venda al camp `Invoice`.

::: warning
Si us salteu aquest pas, el cost es queda a `Billable expenses` com si encara s'hagués de facturar. Tant els vostres actius com el vostre benefici queden sobrevalorats fins que l'enllaceu.
:::
