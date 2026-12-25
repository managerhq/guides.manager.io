---
title: "Saldos inicials"
description: "Com incorporar a Manager una empresa que ja existeix. Triar una data d'inici i introduir el que teníeu i el que devíeu aquell dia."
sourceHash: "54928ee58f72"
---
Una empresa acabada de crear no té res per incorporar: salteu-vos aquesta guia. Una empresa que ja existeix té saldos bancaris, factures impagades, existències, equipament i deutes el dia que comença a fer servir Manager. Aquests són els seus saldos inicials.

## Trieu una data d'inici

Trieu el dia a partir del qual totes les transaccions s'introduiran a Manager. El primer dia d'un exercici és el més fàcil, perquè podeu treure les xifres del balanç de tancament de l'exercici anterior. El primer dia de qualsevol mes també serveix.

Els vostres saldos inicials són els saldos **al final del dia anterior**.

Manager no té cap camp per a la data d'inici. Els saldos inicials simplement se situen abans de qualsevol transacció amb data. Respecteu la data d'inici no introduint transaccions ordinàries amb una data anterior.

## On s'introdueixen els saldos inicials

Aneu a `Settings` → `Starting Balances`. La pantalla mostra una secció per a cada mena de compte que en pot tenir. Obriu una secció i feu clic a `New Starting Balance`.

| Secció | Què hi introduïu |
|---|---|
| `Bank and Cash Accounts` | El compte i el seu `Cleared balance`: el saldo de l'extracte bancari a l'inici |
| `Sales Invoices` | Per a una factura que s'havia pagat en part abans de l'inici: la factura i el `Partial payment` |
| `Purchase Invoices` | El mateix, per a les factures de proveïdors |
| `Inventory Items` | Les quantitats i el `Average cost` de cada article |
| `Fixed Assets` | El `Acquisition cost` i la `Accumulated depreciation` de cada actiu |
| `Intangible Assets` | El cost d'adquisició i l'amortització acumulada |
| `Investments` | La quantitat i el `Market price` |
| `Employees` | Si el saldo és `Debit` o `Credit`, i l'import |
| `Capital Accounts` | `Debit` o `Credit`, i l'import |
| `Special Accounts` | `Debit` o `Credit`, i l'import |
| `Balance Sheet Accounts` | Per als comptes que heu creat vosaltres: `Debit` o `Credit`, i l'import |
| `Exchange Rates` | El tipus de canvi de cada moneda estrangera a l'inici |

Els comptes d'ingressos i de despeses no tenen saldos inicials. Comencen de zero.

::: tip Dèbit o crèdit?
Els actius van al deure (dèbit). Els passius i el patrimoni net van a l'haver (crèdit). Així, un préstec que deveu és un crèdit. Els sous que deveu a un treballador són un crèdit. Els diners que us deu un treballador són un dèbit.
:::

## Comptes bancaris

Introduïu al camp `Cleared balance` el saldo que mostra l'extracte bancari al final del dia anterior a la vostra data d'inici.

Si hi havia xecs que havíeu emès o ingressos que havíeu fet i que encara no sortien a l'extracte, introduïu cadascun com un pagament o un rebut ordinari, amb la data en què es va fer, i deixeu-lo pendent. Vegeu [Conciliació bancària](/banking/reconciliation/).

Per comprovar-ho, mireu la pestanya `Bank and Cash Accounts`. La columna `Cleared balance` ha de coincidir amb l'extracte, i la columna `Actual balance` ha de coincidir amb el saldo de la vostra comptabilitat anterior; la diferència l'expliquen les columnes `Pending deposits` i `Pending withdrawals`.

## Clients i proveïdors

No hi ha un únic «saldo inicial» per a un client. Manager necessita saber quines factures estan impagades, perquè els pagaments es puguin casar i els extractes de compte i els informes d'antiguitat siguin correctes.

1. Per a cada factura que estava impagada a l'inici, creeu-la a la pestanya `Sales Invoices` amb la data d'emissió, la data de venciment i la referència **originals**.
2. Si una factura s'havia pagat en part, aneu a `Settings` → `Starting Balances` → `Sales Invoices`, feu clic a `New Starting Balance`, trieu la factura i introduïu l'import ja cobrat al camp `Partial payment`.

Feu el mateix per als proveïdors amb `Purchase Invoices`.

Un client que us havia pagat per avançat, o a qui devíeu una devolució, s'introdueix com una nota de crèdit.

::: warning Les factures antigues i el benefici d'aquest exercici
Una factura amb data anterior a la vostra data d'inici porta el seu ingrés en aquella data anterior. Si la pestanya `Summary` mostra tot el temps, aquest ingrés s'inclou en la xifra de benefici. Limiteu el període del Resum a l'exercici actual per deixar-lo fora: a la pestanya `Summary` feu clic a `Edit`, marqueu la casella `Show balances for specified period` i definiu les dates. Vegeu [La pestanya Resum](/reports/summary/).
:::

## Inventari

Per a cada article, a `Settings` → `Starting Balances` → `Inventory Items`:

1. Trieu l'article al camp `Inventory Item`.
2. Marqueu la casella `Qty on hand` i introduïu la quantitat a cada ubicació.
3. Si havíeu comprat mercaderies que encara no havien arribat, marqueu la casella `Qty to receive` i introduïu-les per proveïdor. Si havíeu venut mercaderies que encara no havíeu lliurat, marqueu la casella `Qty to deliver` i introduïu-les per client.
4. Introduïu el `Average cost` per unitat. Manager mostra els valors `Qty owned` i `Total cost`.

Després afegiu un cost unitari a l'article perquè les primeres vendes recullin un cost: vegeu [Càlcul del cost de l'inventari](/inventory/costing/).

::: warning Les factures antigues també mouen existències
Una factura impagada que introduïu amb la data original continua comptant els seus articles d'inventari. Una factura de venda antiga treu les seves unitats de les existències, i una factura de compra antiga hi afegeix les seves, a més del saldo inicial. Per tant, la quantitat inicial d'un article és la quantitat **abans** d'aquestes factures:

- sumeu al que heu comptat les unitats de les factures de venda antigues impagades, i
- deixeu fora les unitats de les factures de compra antigues impagades.

Si les mercaderies ja s'havien lliurat o rebut, marqueu la casella `Also acts as delivery note` o la casella `Also acts as goods receipt` a la factura antiga. Després comproveu que la columna `Qty on hand` de la pestanya `Inventory Items` coincideix amb el que hi havia realment al prestatge en la vostra data d'inici.
:::

## Actius fixos

Primer creeu cada actiu a la pestanya `Fixed Assets`. Després, a `Starting Balances` → `Fixed Assets`, introduïu-ne el valor original al camp `Acquisition cost` i, al camp `Accumulated depreciation`, la depreciació acumulada fins a la data d'inici. La diferència és el seu valor comptable.

## Tota la resta del balanç

Préstecs, impostos pendents de pagament, despeses meritades, pagaments anticipats: creeu el compte al pla de comptes i després introduïu-ne el saldo a `Balance Sheet Accounts`.

Per al compte `Tax payable`, el més senzill és introduir en aquest compte, com a crèdit, el que devíeu a l'administració tributària a l'inici.

## Com quadra

Cada saldo inicial porta automàticament la seva contrapartida a `Retained earnings`. No introduïu mai cap xifra de quadre i no hi ha res «descompensat» mentre sou a mig fer.

Quan ho heu introduït tot, el compte `Retained earnings` és igual als actius menys els passius menys el capital dels propietaris a l'inici, que és el que ha de ser.

## Comproveu la feina

1. Obriu `Reports` → `Balance Sheet` i creeu un informe amb data del dia anterior a la vostra data d'inici.
2. Compareu-lo línia per línia amb el balanç de tancament del vostre sistema anterior.
3. Compareu el total del compte `Accounts receivable` amb la vostra llista antiga de factures de clients impagades, i el del compte `Accounts payable` amb les factures de proveïdors impagades.

Si el compte `Retained earnings` no coincideix amb el del sistema anterior, falta alguna cosa o s'ha introduït al costat equivocat, o bé el balanç antic no quadrava. Busqueu-ne la causa i corregiu aquell saldo inicial. No feu cap ajust a `Retained earnings` per forçar que les xifres coincideixin: això amaga l'error i deixa malament un altre compte.

## Si el vostre sistema anterior pot exportar un balanç de comprovació

Feu-lo servir com a llista de verificació. Cada línia de balanç que hi surti ha d'acabar a Manager per mitjà d'una de les seccions anteriors. Les línies de pèrdues i guanys d'un balanç de comprovació de final d'exercici ja són dins dels resultats acumulats i no s'introdueixen.

Si comenceu a mig exercici i voleu tenir a Manager els ingressos i les despeses de l'exercici fins a la data, o bé introduïu les transaccions des que va començar l'exercici, o bé feu un sol assentament comptable amb data del dia anterior a la vostra data d'inici amb els totals acumulats de l'exercici de cada compte d'ingressos i de despeses, amb contrapartida a `Retained earnings`.
