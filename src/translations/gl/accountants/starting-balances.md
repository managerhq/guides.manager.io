---
title: "Saldos iniciais"
description: "Como traer a Manager unha empresa que xa existe. Escoller unha data de inicio e introducir o que tiñas e o que debías ese día."
sourceHash: "54928ee58f72"
---
Unha empresa acabada de crear non ten nada que traer: sáltate esta guía. Unha empresa que xa existe ten saldos bancarios, facturas sen pagar, existencias, equipos e débedas o día que comeza a usar Manager. Eses son os seus saldos iniciais.

## Escolle unha data de inicio

Escolle o día a partir do cal todas as transaccións se van introducir en Manager. O primeiro día dun exercicio é o máis doado, porque podes tomar as cifras do balance de situación de peche do ano anterior. O primeiro día de calquera mes tamén serve.

Os teus saldos iniciais son os saldos **ao final do día anterior**.

Manager non ten ningún campo para a data de inicio. Os saldos iniciais sitúanse simplemente antes de calquera transacción con data. Respectas a túa data de inicio non introducindo transaccións ordinarias con data anterior a ela.

## Onde se introducen os saldos iniciais

Vai a `Settings` → `Starting Balances`. A pantalla mostra unha sección para cada clase de conta que pode ter un. Abre unha sección e fai clic en `New Starting Balance`.

| Sección | Que introduces |
|---|---|
| `Bank and Cash Accounts` | A conta e o seu `Cleared balance`: o saldo do extracto bancario no inicio |
| `Sales Invoices` | Para unha factura que se pagou en parte antes do inicio: a factura e o `Partial payment` |
| `Purchase Invoices` | O mesmo, para as facturas de provedores |
| `Inventory Items` | Cantidades e `Average cost` de cada artigo |
| `Fixed Assets` | `Acquisition cost` e `Accumulated depreciation` de cada activo |
| `Intangible Assets` | Custo de adquisición e amortización acumulada |
| `Investments` | Cantidade e `Market price` |
| `Employees` | Se o saldo é `Debit` ou `Credit`, e o importe |
| `Capital Accounts` | `Debit` ou `Credit`, e o importe |
| `Special Accounts` | `Debit` ou `Credit`, e o importe |
| `Balance Sheet Accounts` | Para as contas que creaches ti: `Debit` ou `Credit`, e o importe |
| `Exchange Rates` | O tipo de cada moeda estranxeira no inicio |

As contas de ingresos e gastos non teñen saldos iniciais. Comezan de cero.

::: tip Debe ou haber?
Os activos van ao debe. Os pasivos e o patrimonio neto van ao haber. Así, un préstamo que debes vai ao haber. Os salarios que lle debes a un empregado van ao haber. O diñeiro que che debe un empregado vai ao debe. Na pantalla, Manager chámalle «Cargo» ao debe e «Crédito» ao haber.
:::

## Contas bancarias

Introduce en `Cleared balance` o saldo que mostra o extracto bancario ao final do día anterior á túa data de inicio.

Se había cheques que emitiras ou ingresos que fixeras e que aínda non estaban no extracto, introduce cada un como un pagamento ou recibo ordinario, coa data na que se emitiu, e déixao pendente. Consulta [Conciliación bancaria](/banking/reconciliation/).

Para comprobalo, mira a pestana `Bank and Cash Accounts`. `Cleared balance` debería ser igual ao extracto, e `Actual balance` debería ser igual ao saldo da túa contabilidade antiga, con `Pending deposits` e `Pending withdrawals` explicando a diferenza.

## Clientes e provedores

Non hai un único «saldo inicial» para un cliente. Manager necesita saber que facturas están sen pagar, para poder casar os pagamentos e para que os extractos de conta e os informes de antigüidade sexan correctos.

1. Para cada factura que estaba sen pagar no inicio, créaa na pestana `Sales Invoices` coa súa data de emisión, a súa data de vencemento e a súa referencia **orixinais**.
2. Se unha factura se pagara en parte, vai a `Settings` → `Starting Balances` → `Sales Invoices`, fai clic en `New Starting Balance`, escolle a factura e introduce o importe xa recibido en `Partial payment`.

Fai o mesmo para os provedores con `Purchase Invoices`.

Un cliente que che pagara por adiantado, ou ao que lle debías unha devolución, introdúcese como unha nota de crédito.

::: warning As facturas antigas e o beneficio deste ano
Unha factura con data anterior á túa data de inicio leva o seu ingreso a esa data anterior. Se a túa pestana `Summary` mostra todo o tempo, ese ingreso inclúese na cifra de beneficio. Fixa o período de «Resumen» no teu exercicio actual para deixalo fóra: na pestana `Summary` fai clic en `Edit`, marca `Show balances for specified period` e fixa as datas. Consulta [A pestana «Resumen»](/reports/summary/).
:::

## Inventario

Para cada artigo, en `Settings` → `Starting Balances` → `Inventory Items`:

1. Escolle o `Inventory Item`.
2. Marca `Qty on hand` e introduce a cantidade en cada localización.
3. Se compraras mercadorías que aínda non chegaran, marca `Qty to receive` e introdúceas por provedor. Se venderas mercadorías que aínda non entregaras, marca `Qty to deliver` e introdúceas por cliente.
4. Introduce o `Average cost` por unidade. Manager mostra `Qty owned` e `Total cost`.

Despois engade un custo unitario para o artigo, de modo que as túas primeiras vendas recollan un custo: consulta [Cálculo do custo do inventario](/inventory/costing/).

::: warning As facturas antigas tamén moven existencias
Unha factura sen pagar que introduces coa súa data orixinal segue contando os seus artigos de inventario. Unha factura de venda antiga saca as súas unidades das existencias, e unha factura de compra antiga mete as súas unidades nas existencias, ademais do saldo inicial. Así que a cantidade inicial dun artigo é a cantidade **antes** desas facturas:

- súmalle ao que contaches as unidades das facturas de venda antigas sen pagar, e
- deixa fóra as unidades das facturas de compra antigas sen pagar.

Se as mercadorías xa se entregaran ou recibiran, marca `Also acts as delivery note` ou `Also acts as goods receipt` na factura antiga. Despois comproba que `Qty on hand` na pestana `Inventory Items` sexa igual ao que había realmente no andel na túa data de inicio.
:::

## Activos fixos

Crea primeiro cada activo na pestana `Fixed Assets`. Despois, en `Starting Balances` → `Fixed Assets`, introduce o seu `Acquisition cost` orixinal e a `Accumulated depreciation` ata a data de inicio. A diferenza é o seu valor contable.

## Todo o demais do balance de situación

Préstamos, impostos debidos, gastos devindicados, pagamentos anticipados: crea a conta no plan de contas e despois introduce o seu saldo en `Balance Sheet Accounts`.

Para `Tax payable`, o máis sinxelo é introducir o que lle debías á administración tributaria no inicio como un saldo no haber desa conta.

## Como cadra

Cada saldo inicial leva a súa contrapartida a `Retained earnings` automaticamente. Nunca introduces unha cifra de cadre e nada está «descadrado» mentres vas pola metade.

Cando o introduciches todo, `Retained earnings` é igual aos activos menos os pasivos menos o capital dos propietarios no inicio, que é o que debe ser.

## Comproba o teu traballo

1. Abre `Reports` → `Balance Sheet` e crea un informe con data do día anterior á túa data de inicio.
2. Compárao liña a liña co balance de situación de peche do teu sistema antigo.
3. Compara o total de `Accounts receivable` coa túa lista antiga de facturas de clientes sen pagar, e `Accounts payable` coas facturas de provedores sen pagar.

Se `Retained earnings` difire do sistema antigo, falta algo ou está introducido no lado equivocado, ou o balance de situación antigo non cadraba. Busca a causa e corrixe ese saldo inicial. Non contabilices un axuste en `Retained earnings` para forzar que as cifras coincidan: iso agocha o erro e deixa outra conta mal.

## Se o teu sistema antigo pode exportar un balance de comprobación

Úsao como lista de comprobación. Cada liña do balance de situación que apareza nel ten que acabar en Manager a través dunha das seccións de arriba. As liñas de perdas e ganancias dun balance de comprobación de peche de exercicio xa están dentro dos beneficios retidos e non se introducen.

Se comezas a metade de ano e queres ter en Manager os ingresos e gastos deste ano ata a data, introduce as transaccións desde que comezou o ano, ou ben contabiliza un único asento de diario con data do día anterior á túa data de inicio cos totais acumulados do ano de cada conta de ingresos e gastos, coa contrapartida en `Retained earnings`.
