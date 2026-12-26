---
title: "Asentos de diario"
description: "Cando usar un asento de diario, cando non, como cubrir o formulario e axustes habituais con exemplos prácticos."
sourceHash: "f523927e0799"
---
Un asento de diario (nas pantallas de Manager, «Entrada do xornal») é o único lugar de Manager onde escribes ti mesmo os importes do debe e do haber. É para os axustes que ningún outro documento cobre.

## Cando usalo e cando non

Usa a pestana específica sempre que haxa unha. Dáche numeración, estados, extractos e informes que un asento de diario non dá.

| Non uses un asento de diario para | Usa no seu lugar |
|---|---|
| Diñeiro recibido ou pagado | `Receipts`, `Payments` |
| Mover diñeiro entre as túas contas | `Inter Account Transfers` |
| Vendas e compras a crédito | `Sales Invoices`, `Purchase Invoices` |
| Salarios | `Payslips` |
| Depreciación | `Depreciation Entries` |
| Perdas de existencias | `Inventory Write-offs` |
| Saldos iniciais | `Settings` → `Starting Balances` |

Usa un asento de diario para:

- Gastos devindicados e gastos anticipados ao final do período
- Corrixir un importe que se puxo na conta equivocada, cando non podes editar o orixinal
- Asignar o beneficio ás contas de capital dos socios
- Acordar un dividendo
- Rexistrar os xuros engadidos a un préstamo
- Dar de baixa un crédito incobrable
- Reclasificar entre contas de balance

## Cubrir o formulario

Abre `Journal Entries` e fai clic en `New Journal Entry`.

| Campo | Que introducir |
|---|---|
| `Date` | A data á que se aplica o axuste |
| `Reference` | Un número. Marca `Automatic reference` para que Manager numere os asentos por ti |
| `Narration` | Por que se fai o asento. Escríbeo para a persoa que o lea dentro de dous anos |
| `Currency` | Só se o asento é nunha moeda estranxeira |

Cada liña ten:

| Columna | Que introducir |
|---|---|
| `Account` | A conta. As contas de control piden o cliente, o provedor, o empregado, o activo, etc. |
| `Description` | Detalle opcional para a liña |
| `Debit` ou `Credit` | O importe, nun só lado: no debe ou no haber |
| `Tax Code` | Só se a liña debe aparecer nos informes de impostos. Consulta [Liñas con código de imposto](#lines-with-a-tax-code) |
| `Project`, `Division` | Se os usas e a conta os admite |

Fai clic en `Add line` para ter máis liñas. Un asento necesita polo menos dúas.

**O debe ten que ser igual ao haber.** Manager mostra a diferenza como `Out of balance` mentres traballas. Na lista, unha columna `Status` mostra `Balanced` ou `Unbalanced`. Calquera diferenza nun asento descadrado lévase a `Suspense`, de modo que a contabilidade no seu conxunto segue cadrando.

Opcións debaixo das liñas:

- `Column` → `Item`, `Description`, `Qty`: columnas adicionais, para os asentos que moven artigos de inventario, como [dar de alta existencias que atopas](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: se as liñas con código de imposto contan como vendas ou como compras nos informes de impostos.
- `Cash transaction for cash flow statement purposes`: márcaa se o asento representa un movemento de efectivo.

### Liñas con código de imposto

Nun asento de diario, un importe con código de imposto é sempre o importe **con** imposto incluído. Manager divídeo: a parte neta vai á conta da liña e a parte do imposto vai á conta do imposto, no mesmo lado. As liñas sen código de imposto contabilízanse por enteiro.

Cando algunha liña ten código de imposto, aparece `For tax purposes, this is`. Escolle `sale or sale adjustment` ou `purchase or purchase adjustment` para que o imposto caia no lado correcto dos teus informes de impostos.

::: example Pasar un gasto con imposto a un activo fixo
Un soporte para un camión novo custou 100.00 cun 10% de imposto incluído e rexistrouse como gasto de vehículos de motor, co imposto deducido. O teu contable decide que os 100.00 enteiros, imposto incluído, pertencen ao custo do camión e que o imposto non se pode deducir.

| Conta | Código de imposto | Cargo | Crédito |
|---|---|--:|--:|
| Activos fixos, a custo → o camión | | 100.00 | |
| Costos dos vehículos de motor | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. O custo do camión sobe 100.00. O gasto baixa 90.91, que é o que se contabilizou nel ao principio, e anúlanse os 9.09 de imposto deducido.
:::

## Exemplos prácticos

Os importes son exemplos. Os nomes de contas que non son as integradas de Manager son contas que crearías ti.

### Devindicar un gasto

A electricidade consumida en decembro, 400, facturarase en xaneiro.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Electricidade | 400.00 | |
| Gastos devindicados | | 400.00 |

Con data do 31 de decembro. Cando chegue a factura en xaneiro, introduce a factura de compra contra «Gastos devindicados» en lugar de `Electricity`.

### Rexistrar un gasto anticipado

O 1 de outubro pagaches 1,200 polo seguro dun ano e rexistraches o pagamento contra «Gastos anticipados». O 31 de decembro xa se consumiron tres meses.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Seguros | 300.00 | |
| Gastos anticipados | | 300.00 |

### Dar de baixa un crédito incobrable

Un cliente nunca vai pagar a factura 1042, de 950.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Créditos incobrables | 950.00 | |
| Contas a cobrar → o cliente → factura 1042 | | 950.00 |

A factura aparece entón como pagada. O ingreso queda onde se rexistrou ao principio, así que as túas cifras de vendas seguen mostrando a venda, e o gasto en «Créditos incobrables» compénsaa.

Unha baixa é para o diñeiro que non podes cobrar. As devolucións de mercadorías, as rebaixas de prezo e os reembolsos por garantía son [notas de crédito](/sales/credit-notes/), non créditos incobrables.

**Se a factura incluía imposto**, o asento depende das túas normas fiscais. Pregúntalle ao teu contable cal se aplica. Toma unha factura de 350.00 máis un 10% de imposto, 385.00 en total.

*O imposto segue debéndose aínda que nunca cobraches.* Dá de baixa os 385.00 enteiros sen código de imposto. Os 35.00 de imposto pasan a formar parte da túa perda.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Créditos incobrables | 385.00 | |
| Contas a cobrar → o cliente → a factura | | 385.00 |

*O imposto pódese recuperar.* Introduce os mesmos importes, pon o código de imposto da factura na liña de «Créditos incobrables» e fixa `For tax purposes, this is` en `sale or sale adjustment`. Manager leva 350.00 a «Créditos incobrables» e quita 35.00 de `Tax payable`.

| Conta | Código de imposto | Cargo | Crédito |
|---|---|--:|--:|
| Créditos incobrables | 10% | 385.00 | |
| Contas a cobrar → o cliente → a factura | | | 385.00 |

**Se o cliente acaba pagando**, non elimines a baixa. Fai o asento contrario o día que o saibas: cargo en `Accounts receivable` para o cliente e a factura, aboamento en «Créditos incobrables», co mesmo código de imposto se usaches un. A factura volve estar sen pagar e rexistras o recibo contra ela do modo habitual.

### Compensar o que che debe un cliente co que ti lle debes

Unha empresa é á vez o teu cliente e o teu provedor. Débeche 1,000 por unha factura de venda e ti débeslle 200 por unha factura de compra. Acordades compensar unha coa outra.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a pagar → o provedor → a factura de compra | 200.00 | |
| Contas a cobrar → o cliente → a factura de venda | | 200.00 |

O importe é o menor dos dous saldos. A factura de compra aparece como pagada e á factura de venda quédanlle 800 por cobrar.

Se hai varias facturas implicadas, deixa `Invoice` en `Automatic` nas dúas liñas. Manager aplica o importe primeiro ás facturas de vencemento máis antigo.

Un asento de diario é un rexistro interno, sen nada que enviarlle á outra parte, así que acorda a compensación con ela por escrito. Se prefires intercambiar documentos, emítelle unha [nota de crédito](/sales/credit-notes/) como cliente e introduce unha [nota de débito](/purchases/debit-notes/) dela como provedor, cada unha polo importe que se compensa.

### Engadir xuros a un préstamo

O banco engadiu 85 de xuros ao saldo do teu préstamo.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Gastos por xuros | 85.00 | |
| Préstamo bancario | | 85.00 |

### Repartir o beneficio entre os socios

O beneficio do ano, 60,000, repártese a partes iguais entre dous socios.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Beneficios retidos | 60,000.00 | |
| Contas de capital → Socio A → Distribución de beneficios | | 30,000.00 |
| Contas de capital → Socio B → Distribución de beneficios | | 30,000.00 |

Consulta [Contas de capital](/assets/capital-accounts/).

### Acordar un dividendo

| Conta | Cargo | Crédito |
|---|--:|--:|
| Beneficios retidos | 10,000.00 | |
| Dividendos a pagar | | 10,000.00 |

Pagalo máis adiante é un pagamento contra «Dividendos a pagar».

## Asentos de diario recorrentes

Para un asento que fas todos os meses, como imputar a gasto un gasto anticipado, configura un asento de diario recorrente en `Settings` → `Recurring Transactions`. Consulta [Transaccións recorrentes](/customize/recurring-transactions/).

## Anular un asento

Manager non ten ningún botón de «anular». Para anular un gasto devindicado no período seguinte, abre o asento con `View`, fai clic en `Clone`, cambia a data e intercambia os importes do debe e do haber.
