---
title: "Que contabiliza cada transacción"
description: "Referencia: os cargos e aboamentos que Manager deduce de cada tipo de documento, incluídos os efectos dos impostos, do inventario e da moeda estranxeira."
sourceHash: "68c539744401"
---
Manager garda documentos e deduce deles o libro maior. Esta páxina enumera o que contabiliza cada documento. Úsaa para prever o efecto dun documento, para explicar unha cifra ou cando escribas software que cree documentos a través da [API](/admin/api/).

Convencións:

- **Debe** é un cargo, **Haber** un aboamento.
- Os apuntamentos levan a data do documento, salvo que se indique outra cousa.
- «A conta da liña» é a conta escollida na liña, ou a conta que se deduce do artigo da liña.
- As contas de control contabilízanse sempre xunto coa súa subconta: o cliente, o provedor, o empregado, o activo, etc.
- Os importes convértense á moeda base ao tipo de cambio do documento.

## Documentos que non contabilizan nada

Estes documentos rexistran intencións ou movementos físicos. Nunca afectan ao saldo dunha conta.

| Documento | Efecto |
|---|---|
| Orzamento de venda, orzamento de compra | Ningún |
| Pedido de venda | `Qty reserved` |
| Orde de compra | `Qty on order` |
| Nota de entrega | `Qty on hand` baixa. `Qty to deliver` baixa, ou `Qty to invoice` sobe se as mercadorías aínda non están facturadas |
| Recibo de mercadorías | `Qty on hand` sobe. `Qty to receive` baixa, ou `Qty awaiting invoice` sobe se as mercadorías aínda non están facturadas |
| Transferencia de inventario | `Qty on hand` móvese entre localizacións |

Consulta [As cantidades que controla Manager](/inventory/quantities/).

## Banco e efectivo

### Recibo

| | Conta |
|---|---|
| Debe | A conta bancaria ou de efectivo (dentro de `Cash & cash equivalents`), polo total |
| Haber | A conta da liña, polo importe neto de cada liña |
| Haber | A conta do código de imposto (normalmente `Tax payable`), polo imposto de cada liña |

Efectos adicionais:

- Unha liña cun artigo de inventario é unha venda ao contado: contabiliza tamén o par de apuntamentos do custo das vendas que se mostra en Factura de venda, e reduce `Qty on hand` e `Qty owned`.
- Unha liña sen conta contabilízase en `Suspense`.
- Con `Fixed total`, calquera diferenza entre o total e as liñas contabilízase en `Suspense`.

### Pagamento

| | Conta |
|---|---|
| Debe | A conta da liña, polo importe neto de cada liña |
| Debe | A conta do código de imposto, polo imposto de cada liña |
| Haber | A conta bancaria ou de efectivo, polo total |

Unha liña cun artigo de inventario carga `Inventory on hand` e aumenta `Qty on hand` e `Qty owned`.

### Transferencia entre contas

| | Conta |
|---|---|
| Debe | A conta bancaria que recibe |
| Haber | A conta bancaria desde a que se paga |

As dúas contas bancarias contabilízanse directamente. A conta `Inter Account Transfers` só se usa cando unha transferencia se rexistra como un pagamento e un recibo separados, cada un imputado a ela: consulta [Transferencias entre contas](/banking/transfers/).

### Conciliación bancaria

Non contabiliza nada. Compara o saldo dun extracto coas transaccións liquidadas.

## Vendas

### Factura de venda

| | Conta |
|---|---|
| Debe | `Accounts receivable` (cliente, esta factura), polo total |
| Haber | A conta da liña, polo importe neto de cada liña. Para un artigo de inventario: `Inventory - sales`, ou a conta de ingresos personalizada do artigo |
| Haber | A conta do código de imposto, polo imposto |

Para cada liña cun artigo de inventario, ademais:

| | Conta | Importe |
|---|---|---|
| Debe | `Inventory - cost`, ou a conta de gastos personalizada do artigo | Cantidade × o custo unitario do artigo na data da factura |
| Haber | `Inventory on hand` | O mesmo |

Opcións:

| Opción | Apuntamento |
|---|---|
| `Rounding` | A diferenza de arredondamento, a `Rounding expense` |
| `Withholding tax` | Debe `Withholding tax receivable` (cliente), Haber `Accounts receivable`, polo importe retido |

Cantidades: `Qty owned` baixa. `Qty to deliver` sobe, ou `Qty on hand` baixa se está marcado `Also acts as delivery note`. Se as mercadorías se entregaron antes da factura, `Qty to invoice` baixa e `Qty to deliver` non cambia.

### Nota de crédito

O inverso dunha factura de venda.

| | Conta |
|---|---|
| Debe | A conta da liña, neto |
| Debe | A conta do código de imposto, imposto |
| Haber | `Accounts receivable` (cliente; a factura escollida, ou a asignada automaticamente) |

Para os artigos de inventario: Debe `Inventory on hand`, Haber `Inventory - cost`, ao custo unitario da data da nota de crédito.

### Recarga por pagamento atrasado

| | Conta |
|---|---|
| Debe | `Accounts receivable` (cliente, a factura) |
| Haber | `Late payment fees` |

### Tempo facturable

| Cando | Cargo | Crédito |
|---|---|---|
| Ao introducilo | `Billable time` (cliente) | `Billable time - movement` |
| Ao facturalo, na data da factura | `Billable time - movement` | `Billable time` (cliente) |
| | (e a liña da factura abóase en `Billable time - invoiced`) | |
| Ao dalo de baixa, na data da baixa | `Billable time - movement` | `Billable time` (cliente) |

### Recibo de retención

| | Conta |
|---|---|
| Debe | `Withholding tax` |
| Haber | `Withholding tax receivable` (cliente) |

## Compras

### Factura de compra

| | Conta |
|---|---|
| Debe | A conta da liña, neto. Para un artigo de inventario: `Inventory on hand` |
| Debe | A conta do código de imposto, imposto |
| Haber | `Accounts payable` (provedor, esta factura), polo total |

Opcións:

| Opción | Apuntamento |
|---|---|
| `Freight-in` | O importe do transporte engádese ás liñas de inventario en proporción ao seu valor |
| `Withholding tax` | Debe `Accounts payable`, Haber `Withholding tax payable` (provedor) |

Cantidades: `Qty owned` sobe. `Qty to receive` sobe, ou `Qty on hand` sobe se está marcado `Also acts as goods receipt`. Se as mercadorías se recibiron antes da factura, `Qty awaiting invoice` baixa e `Qty to receive` non cambia.

### Nota de débito

O inverso dunha factura de compra: Debe `Accounts payable`; Haber a conta da liña ou `Inventory on hand`; Haber o imposto.

### Reclamación de gastos

| | Conta |
|---|---|
| Debe | A conta da liña, neto |
| Debe | A conta do código de imposto, imposto |
| Haber | Depende de `Paid by`: un empregado → `Employee clearing account`; unha conta de capital → `Capital Accounts`; un pagador de reclamacións de gastos → `Expense claims` |

## Nóminas

### Nómina

| | Conta | Importe |
|---|---|---|
| Debe | A conta de gastos de cada concepto de retribución | Retribucións |
| Haber | A conta de cada concepto de dedución | Deducións |
| Haber | `Employee clearing account` (empregado) | Salario neto = retribucións − deducións |
| Debe | A conta de gastos de cada concepto de contribución | Contribucións |
| Haber | A conta de pasivo de cada concepto de contribución | Contribucións |

## Activos

### Entrada de depreciación

| | Conta |
|---|---|
| Debe | `Fixed assets - depreciation`, ou a conta de gastos personalizada do activo |
| Haber | `Fixed assets, accumulated depreciation` (activo) |

### Entrada de amortización

| | Conta |
|---|---|
| Debe | `Intangible assets - amortization` |
| Haber | `Intangible assets, accumulated amortization` (activo) |

### Baixa dun activo fixo ou intanxible

Non é un documento: prodúcese ao marcar o cadro de verificación de baixa no activo. Na data da baixa:

| | Conta | Importe |
|---|---|---|
| Debe | Depreciación acumulada (activo) | A depreciación acumulada |
| Debe | `Fixed assets - loss on disposal`, ou a conta escollida | O valor contable |
| Haber | `Fixed assets, at cost` (activo) | O custo |

O importe da venda rexistrado contra o activo a custo, con data igual ou anterior á data da baixa, reduce a cantidade que vai á perda pola baixa. Consulta [Activos fixos](/assets/fixed-assets/).

## Inventario

### Baixa de inventario

| | Conta | Importe |
|---|---|---|
| Debe | A conta de baixas escollida (de forma predeterminada: a conta de gastos de baixas de inventario) | Cantidade × custo unitario nesa data |
| Haber | `Inventory on hand` | O mesmo |

### Orde de produción

| | Conta | Importe |
|---|---|---|
| Haber | `Inventory on hand`, por cada material | Cantidade × custo unitario |
| Haber | Cada conta de custos non inventariados que se engada | O importe introducido |
| Debe | `Inventory on hand`, polo artigo acabado | O total do anterior |

### Custo unitario

Cada «custo unitario» mencionado arriba é a entrada do artigo en `Settings` → `Inventory Unit Costs` coa data máis recente que sexa igual ou anterior á data da transacción. Se non hai ningunha entrada, o custo é cero. Consulta [Cálculo do custo do inventario](/inventory/costing/).

## Asento de diario

Exactamente os cargos e aboamentos introducidos, máis as liñas de imposto onde se use un código de imposto. Se o asento non cadra, a diferenza contabilízase en `Suspense`.

## Saldos iniciais

Cada saldo inicial contabilízase na súa propia conta e toma a contrapartida de `Retained earnings`. Os saldos iniciais van antes de todas as transaccións con data. Consulta [Saldos iniciais](/accountants/starting-balances/).

## Impostos

| Na liña | Apuntamento |
|---|---|
| Importe sen imposto | O neto, á conta da liña; o imposto súmase e contabilízase na conta do código de imposto |
| Importe con imposto incluído | Imposto = importe ÷ (100 + tipo) × tipo, que se separa do importe; o resto, á conta da liña |
| Código `Reverse charged` | O imposto contabilízase dúas veces, como cargo e como aboamento, cun efecto neto de cero |
| Código `Pass-through (100%)` | Todo o importe da liña, á conta do código de imposto |
| Un código con varios tipos | Cada compoñente, á súa propia conta |

## Apuntamentos que Manager engade ao xerar os informes

Non se gardan nin están ligados a ningún documento. Calcúlanse cada vez que se executa un informe.

| Apuntamento | Que fai | Consulta |
|---|---|---|
| Resultado ao patrimonio neto | Cada apuntamento nunha conta de ingresos ou de gastos cóntase tamén en `Retained earnings` no balance de situación | [Peche do exercicio](/accountants/year-end/) |
| Revalorización de moeda estranxeira | Recalcula cada saldo en moeda estranxeira ao tipo de cambio máis recente que sexa igual ou anterior á data do informe; a diferenza, a `Foreign exchange gains (losses)` | [Ganancias e perdas por diferenzas de cambio](/currencies/gains-and-losses/) |
| Revalorización de investimentos | Recalcula cada investimento como cantidade × o prezo de mercado máis recente; a diferenza, a `Investment gains (losses)` | [Investimentos](/assets/investments/) |
| Inventario negativo | Move o valor dos artigos con cantidade en propiedade igual a cero ou negativa de `Inventory on hand` a `Negative inventory clearing` | [Problemas de inventario](/inventory/troubleshooting/) |
| Asignación automática de facturas | Aplica os recibos, pagamentos e aboamentos que non indican ningunha factura ás facturas por orde de data de vencemento | [Cobrar](/sales/getting-paid/) |
| Criterio de caixa | Cando un informe usa `Cash basis`: elimina a proporción non pagada dos ingresos, dos gastos e do imposto de cada factura | [O beneficio non é efectivo](/concepts/profit-vs-cash/) |
| Préstamo interdivisional | Equilibra cada división cando unha transacción afecta a varias divisións | [Divisións e proxectos](/accountants/divisions-and-projects/) |
