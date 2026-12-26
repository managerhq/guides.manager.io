---
title: "Pagamentos devoltos e anulados"
description: "Que facer cando o cheque dun cliente se devolve sen pagar ou o banco retira un ingreso que xa tiñas rexistrado."
navTitle: "Pagamentos devoltos"
sourceHash: "15e4fd83a520"
---
Rexistraches un recibo dun cliente. Despois o cheque devólvese sen pagar, ou o banco anula o ingreso. O cliente segue debéndoche o diñeiro, e os teus libros teñen que reflectilo.

Cal das tres solucións usar depende dunha soa pregunta: **chegou o diñeiro a aparecer no teu extracto bancario?**

| Que pasou no banco | Que facer en Manager |
|---|---|
| Nada aínda. O cheque vaise presentar de novo | Deixa o recibo pendente |
| Nada. O cheque non vale nada e nunca chegou ao teu extracto | Elimina o recibo |
| O ingreso apareceu no extracto e despois retirouse | Rexistra a anulación como un pagamento |

## Deixalo pendente

Usa esta opción cando o problema é temporal e o banco vai aceptar o cheque máis adiante.

Edita o recibo, pon `Cleared` en `On a later date` e deixa a data baleira. O recibo queda agora como `Pending`. Cando o cheque por fin se cobre, introduce a data.

Isto só funciona nunha conta bancaria que teña marcado `Can have pending transactions`. Consulta [Contas bancarias e de efectivo](/banking/bank-accounts/).

## Eliminar o recibo

Un cheque que nunca se chegou a pagar é o mesmo que non ter cobrado nada. Se nunca apareceu no teu extracto bancario, elimina o recibo. A factura volve quedar sen pagar.

::: warning Non para unha venda ao contado
Se o recibo era unha venda ao contado, sen factura de venda detrás, o recibo é o único rexistro da venda e das existencias que saíron. Eliminalo elimina a venda. Nese caso anúlao, como se describe máis abaixo.
:::

## Rexistrar a anulación

Se o banco rexistrou o ingreso e despois o retirou, o teu extracto mostra dúas liñas: diñeiro que entra e diñeiro que sae. Os teus libros necesitan as dúas, ou a conta non se poderá [conciliar](/banking/reconciliation/).

Conserva o recibo orixinal. Rexistra un pagamento polo diñeiro que saíu:

| Campo | Que introducir |
|---|---|
| `Date` | A data en que o banco anulou o ingreso |
| `Paid from` | A conta bancaria |
| `Payee` | `Customer`, e escolle o cliente |
| `Account` | `Accounts receivable`, despois o cliente e despois a mesma factura á que se aplicara o recibo |
| Importe | O importe do cheque |
| `Description` | Por exemplo «Cheque 1234 devolto sen pagar» |

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar (o cliente) | 550.00 | |
| Efectivo e equivalentes de efectivo (a conta bancaria) | | 550.00 |

A factura volve estar sen pagar e aparece como atrasada se xa pasou a súa data de vencemento.

Se importas extractos bancarios, a anulación chega soa como un pagamento sen categorizar. Categorízaa do mesmo xeito.

### Se non había factura

Nunha venda ao contado non hai factura que reabrir e pode que tampouco haxa ficha do cliente. Crea o cliente e despois rexistra o pagamento contra `Accounts receivable` e o cliente, sen factura. A venda e o movemento de existencias quedan como estaban, e o cliente débeche agora o diñeiro.

Cando pague como é debido, rexistra un recibo contra `Accounts receivable` e o cliente. Se non paga nunca, dá de baixa o saldo como crédito incobrable: consulta [Asentos de diario](/accountants/journal-entries/#write-off-a-bad-debt).

## A comisión do banco

A comisión que che cobra o banco polo cheque devolto é un pagamento á parte: en `Payee` pon o banco, e como conta, a túa conta de gastos por comisións bancarias.

Se lle repercutes a comisión ao cliente, emite unha factura de venda á parte por ela. Non a engadas á anulación.
