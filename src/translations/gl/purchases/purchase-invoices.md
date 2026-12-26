---
title: "Facturas de compra"
description: "Introduce as facturas que che envían os provedores, para que o gasto conte na data correcta e saibas o que debes."
sourceHash: "508da6b0f6c5"
---
Unha factura de compra é unha factura dun provedor que pagarás máis adiante. Non a creas ti: créaa o provedor. Ti introdúcela en Manager para que a túa contabilidade mostre o gasto e a débeda.

::: note Pagas no momento? Non precisas unha factura de compra
Se pagas no momento de mercar, non hai ningunha débeda que rexistrar. Introduce no seu lugar un pagamento e escolle na súa liña a conta de gastos ou o artigo: consulta [Escoller a conta](/banking/receipts-and-payments/#choosing-the-account). A excepción é unha compra con retención fiscal, que ten que ser unha factura aínda que se pague no momento.
:::

Activa `Suppliers` e `Purchase Invoices` con `Customize`.

## Introducir unha factura de compra

Abre `Purchase Invoices` e fai clic en `New Purchase Invoice`.

| Campo | Que introducir |
|---|---|
| `Issue date` | A data impresa na factura do provedor |
| `Due date` | `Immediate`, `Net` e un número de días, ou `By` e unha data |
| `Reference` | O número de factura do provedor |
| `Supplier` | De quen procede |
| `Purchase Quote`, `Purchase Order` | Ligazóns opcionais |
| `Description` | Opcional |

As liñas:

| Columna | Que introducir |
|---|---|
| `Item` | Un artigo do inventario ou un artigo non inventariado, se os usas. Os artigos non inventariados tamén serven para as compras: para algo que compras con regularidade, asígnalle a un deles unha conta de compras e un prezo en `Settings` → `Non-inventory Items`, e ao escollelo énchese a liña |
| `Account` | En que consistiu a compra: unha conta de gastos, ou un activo como `Fixed assets, at cost` |
| `Description` | Detalle opcional |
| `Qty`, `Unit price` | A cantidade e o prezo por unidade |
| `Discount` | Se a columna de desconto está activada |
| `Tax Code` | O imposto da liña, se o podes deducir |
| `Project`, `Division` | Se os usas |

Opcións debaixo das liñas:

| Opción | Que fai |
|---|---|
| `Amounts are tax inclusive` | Os prezos que escribiches inclúen o imposto |
| `Freight-in` | Engade os gastos de envío e outros custos semellantes ao custo dos artigos do inventario da factura. Consulta [Cálculo do custo do inventario](/inventory/costing/). Se os gastos de envío os factura alguén distinto do provedor das mercadorías, consulta [Gastos de envío facturados por un terceiro](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Se tes que practicar unha retención ao pagarlle a este provedor |
| `Also acts as goods receipt` | Para artigos do inventario: as mercadorías chegaron con esta factura. Consulta [As cantidades que controla Manager](/inventory/quantities/) |
| `Closed invoice` | Oculta a factura nas listas onde se escolle unha factura |

Fai clic en `Create`.

::: warning Os números do provedor ou os teus, non os dous
`Reference` pode conter o número de factura do provedor, ou podes marcar `Automatic reference` e deixar que Manager numere as facturas. A numeración automática colle o número máis alto xa usado e súmalle un, así que un só número de factura dun provedor como 884213 fai que o seguinte número automático sexa 884214. Escolle un método e manteno.
:::

Para unha factura parecida a outra que xa introduciches, abre a factura anterior e fai clic en `Clone`. Se emitiches unha orde de compra, ábrea e usa `Copy to` → `New Purchase Invoice`. Consulta [Orzamentos de compra, ordes de compra e recibos de mercadorías](/purchases/purchase-orders/).

::: tip Anexa o orixinal
Despois de gardar, anexa desde a pantalla de visualización unha copia escaneada ou unha foto da factura do provedor. Sempre a poderás atopar, e o teu contable pode vela sen ter que pedircha.
:::

## Que fai nas túas contas

Unha factura por 500 de reparacións máis un 10% de imposto:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Reparacións e mantemento | 500.00 | |
| Impostos por pagar | 50.00 | |
| Contas a pagar (o provedor) | | 550.00 |

O imposto que pagaches reduce o que lle debes á Administración tributaria, e por iso é un cargo en `Tax payable`.

Se unha liña ten un artigo do inventario, o importe vai a `Inventory on hand` en vez de a un gasto. Pasa a ser gasto cando se venden as mercadorías.

## Que escoller como conta

| A factura é por | Conta |
|---|---|
| Un custo corrente: alugueiro, electricidade, teléfono, reparacións | A conta de gastos |
| Mercadorías para revender que controlas como existencias | Escolle o artigo do inventario na liña |
| Equipos, vehículos, mobles | `Fixed assets, at cost`, e despois o activo. Crea antes o activo na pestana `Fixed Assets` |
| Algo que lle vas repercutir a un cliente | `Billable expenses`, e despois o cliente. Consulta [Tempo e gastos facturables](/sales/billable-time/) |
| Un custo que cobre meses futuros, como un seguro anual | Unha conta de activo «Gastos anticipados», que se vai imputando mes a mes cun [asento de diario](/accountants/journal-entries/) |

## Estados

Os mesmos que nas facturas de venda, vistos desde o teu lado:

| Estado | Significado |
|---|---|
| `Coming due` | Sen pagar, aínda non vencida |
| `Overdue` | Sen pagar, pasada a data de vencemento |
| `Paid in full` | Non queda nada por pagar |
| `Overpaid` | Pagaches máis ca o total da factura |

O pagamento explícase en [Pagar aos provedores](/purchases/paying-suppliers/).

### Unha factura que mostra «Exceso de pago»

`Overpaid` nunha factura significa que se lle aplicou máis ca o seu total. Fai clic no `Balance due` da factura para ver todas as transaccións que se lle aplicaron. A causa adoita ser unha destas:

| Causa | Solución |
|---|---|
| O pagamento escribiuse cun importe equivocado | Edita o pagamento |
| O pagamento aplicouse á factura equivocada | Edita o pagamento e escolle a factura correcta |
| Pagaches de máis de verdade | Edita o pagamento e divídeo en dúas liñas: unha polo total da factura coa factura escollida, outra polo exceso con `Invoice` en `Automatic`. O exceso vai ás outras facturas sen pagar do provedor, primeiro as de vencemento máis antigo, ou queda como saldo ao teu favor para a seguinte |
| Chegou unha nota de débito despois de pagar a factura | Ou ben pides un reembolso e rexistras o recibo contra a factura, ou ben editas a nota de débito e baleiras o seu campo `Purchase Invoice` para que o saldo ao teu favor se garde para a seguinte factura |

Dille ao provedor que prefires: un reembolso, ou manter o saldo ao teu favor na túa conta.

## Cando o teu total difire do do provedor nun céntimo

Manager calcula o desconto e o imposto liña por liña e arredonda cada liña. Algúns provedores suman primeiro as liñas e despois aplican o desconto ou o imposto unha soa vez. Os dous métodos poden diferir nun céntimo ou dous.

::: example
Dúas liñas de 11.55 e 24.59 cun desconto do 3%.

- Liña por liña: 11.20 + 23.85 = **35.05**
- Sobre o total: 36.14 × 0.97 = 35.0558, arredondado a **35.06**
:::

A túa factura ten que coincidir coa do provedor, ou o seu extracto e o teu `Accounts payable` non cadrarán nunca. Neste caso non uses un desconto en porcentaxe. Escolle unha destas opcións:

- escribe os prezos xa descontados en `Unit price` e engádelle a un deles o céntimo que falta, ou
- cambia a columna `Discount` a `Exact amount` e introduce descontos que sumen a cifra do provedor.

Non importa que liña leva o céntimo.

Se a diferenza vén do imposto, marca `Amounts are tax inclusive` e introduce os prezos con imposto incluído da factura do provedor.

## Facturas que se repiten

Os alugueiros, as subscricións e os arrendamentos pódense configurar como facturas de compra recorrentes en `Settings` → `Recurring Transactions`. Consulta [Transaccións recorrentes](/customize/recurring-transactions/).

## Introducir moitas facturas rapidamente

`Batch Create`, na pestana `Purchase Invoices`, permite pegar filas dunha folla de cálculo. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).
