---
title: "Como leva Manager a contabilidade por ti"
navTitle: "Como leva Manager a contabilidade"
description: "Ti rexistras o que pasou como un recibo, un pagamento ou unha factura. Manager convérteo en partida dobre. Aquí vese como se conectan as dúas cousas."
sourceHash: "1e9c951303ec"
---
Os sistemas de contabilidade antigos, e a maioría dos manuais, parten do libro diario: escribes un asento e despois pásalo ao libro maior. Manager funciona ao revés. Ti rexistras **o que pasou**, co tipo de documento que unha empresa xa ten, e Manager deduce o asento.

## Ti rexistras documentos

| O que pasou | O que introduces en Manager | Pestana |
|---|---|---|
| Entrou diñeiro nunha conta bancaria ou de efectivo | Un recibo | `Receipts` |
| Saíu diñeiro dunha conta bancaria ou de efectivo | Un pagamento | `Payments` |
| Moviches diñeiro entre as túas propias contas | Unha transferencia entre contas | `Inter Account Transfers` |
| Facturácheslle a un cliente que pagará máis tarde | Unha factura de venda | `Sales Invoices` |
| Un provedor facturouche e pagarás máis tarde | Unha factura de compra | `Purchase Invoices` |
| Devolvícheslle diñeiro a un cliente ou reduciches o que debe | Unha nota de crédito | `Credit Notes` |
| Un provedor reduciu o que lle debes | Unha nota de débito | `Debit Notes` |
| Alguén pagou un gasto da empresa do seu peto | Unha reclamación de gastos | `Expense Claims` |
| Calculaches a paga dun empregado | Unha nómina | `Payslips` |
| Calquera cousa que non encaixa en ningún outro sitio | Un asento de diario (en Manager, «Entrada do xornal») | `Journal Entries` |

Cada pestana actívase só cando a necesitas. Unha empresa que vende ao contado e non ten existencias podería usar `Bank and Cash Accounts`, `Receipts` e `Payments` e nada máis. Consulta [Escolle as túas pestanas](/start/tabs/).

## Manager fai os asentos

Cada documento ten un patrón fixo. Uns poucos exemplos, cada un por un importe de 100 sen impostos:

**Un pagamento de alugueiro desde a conta bancaria**

| Conta | Cargo | Crédito |
|---|--:|--:|
| Alquiler | 100.00 | |
| Efectivo e equivalentes de efectivo | | 100.00 |

**Unha factura de venda por consultoría**

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar | 100.00 | |
| Ingresos por consultoría | | 100.00 |

**Un recibo dese cliente, que paga a factura**

| Conta | Cargo | Crédito |
|---|--:|--:|
| Efectivo e equivalentes de efectivo | 100.00 | |
| Contas a cobrar | | 100.00 |

Nos documentos só escolliches «que conta bancaria», «que cliente» e «que conta de ingresos ou de gastos». O outro lado viña dado polo tipo de documento.

A lista completa está en [Que contabiliza cada transacción](/reference/postings/).

## O libro maior está sempre ao día

Manager non garda asentos do libro maior. Calcúlaos a partir dos teus documentos cada vez que amosa unha cifra. Disto séguense tres cousas útiles:

- **Non hai ningún paso de «contabilizar».** Un documento afecta aos informes no momento en que o gardas.
- **Editar arránxao todo.** Se cambias o importe, a data ou a conta dunha factura antiga, todos os informes reflicten o cambio. Non hai nada que anular e volver introducir.
- **Eliminar quítao de verdade.** Un documento eliminado non deixa rastro nas contas.

Por esa liberdade Manager ten tamén unha [data de bloqueo](/accountants/lock-date/): cando un período é definitivo, bloquéalo para que ninguén o cambie por accidente.

## Ver os asentos que hai detrás de calquera número

Na pestana `Summary`, cada saldo é unha ligazón. Fai clic na cifra que hai á beira de `Accounts receivable` e Manager amosa quen debe o diñeiro. Fai clic no saldo dun cliente e amosa a lista das facturas e dos recibos que o compoñen. Fai clic na cifra que hai á beira dunha conta de gastos e ves todas as transaccións que contén, coas columnas `Debit` e `Credit`.

Cando un número parece incorrecto, esta é a maneira de descubrir por que: fai clic nel, e segue facendo clic ata chegares ao documento.

## Contas que nunca tes que crear

Algunhas contas aparecen soas cando empezas a usar unha función:

| Cando engades | Manager engade a conta |
|---|---|
| Unha conta bancaria ou de efectivo | `Cash & cash equivalents` |
| Un cliente | `Accounts receivable` |
| Un provedor | `Accounts payable` |
| Un artigo de inventario | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Un empregado | `Employee clearing account` |
| Un activo fixo | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Un código de imposto | `Tax payable` |

Cada unha é unha soa liña do balance de situación que suma moitos saldos máis pequenos. `Accounts receivable` é o total que deben todos os clientes; o importe de cada cliente está na pestana `Customers`. Os contables chámanlles **contas de control**. Podes cambiarlles o nome e podes dividilas, pero non podes eliminalas mentres a función estea en uso. Máis información en [Contas de control](/accountants/control-accounts/).

As contas de ingresos e de gastos deséñalas ti. Consulta [Plan de contas](/accountants/chart-of-accounts/).

## Cando Manager non sabe onde poñer algo

Se gardas unha liña sen escoller unha conta, o importe vai a unha conta chamada `Suspense`. Aparece na pestana `Summary` só cando contén algo. Trátaa como unha lista de tarefas pendentes: fai clic no saldo, abre cada transacción e escolle a conta correcta. Unha contabilidade rematada non ten saldo en `Suspense`. Consulta [A conta «Temporal»](/accountants/suspense/).
