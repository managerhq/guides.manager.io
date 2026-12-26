---
title: "Reclamacións de gastos"
description: "Rexistra os custos da empresa que alguén pagou co seu propio diñeiro e devólvellos."
sourceHash: "c3de8b983313"
---
Un empregado compra papel para a impresora coa súa propia tarxeta. O propietario paga en efectivo, da súa carteira, un xantar de negocios. A empresa non pagou, así que non hai ningún pagamento que rexistrar, pero si hai un gasto, e a empresa débelle agora cartos a esa persoa.

Unha reclamación de gastos rexistra as dúas cousas.

Úsaa tamén para un custo da empresa cargado nunha tarxeta de crédito persoal. Non configures a tarxeta persoal como conta bancaria.

As reclamacións de gastos serven tamén para as axudas de custo: unha tarifa por quilómetro por usar un coche particular, ou unha axuda diaria para comidas. Non se lle pagou a ningunha tenda, pero a empresa ten un custo e débelle cartos á persoa. Describe a axuda en `Payee` ou en `Description`, por exemplo «Axuda por quilometraxe», e introduce a cantidade e a tarifa na liña.

Activa `Expense Claims` con `Customize`.

## Quen pode ser o pagador

| Pagador | Configúrase en | A empresa débelle entón a través de |
|---|---|---|
| Un empregado | Pestana `Employees` | `Employee clearing account` |
| Un propietario | Pestana `Capital Accounts` | A súa conta de capital |
| Calquera outra persoa | `Settings` → `Expense Claim Payers` | `Expense claims` |

Unha mesma persoa pode estar configurada en máis dun destes sitios. Un socio pódese engadir tamén como pagador de reclamacións de gastos, para manter as reclamacións do día a día fóra da súa conta de capital. Nese caso aparece dúas veces na lista `Paid by`, así que ponlles aos dous rexistros nomes que poidas distinguir.

## Introducir unha reclamación

Abre `Expense Claims` e fai clic en `New Expense Claim`.

| Campo | Que introducir |
|---|---|
| `Date` | A data do tícket ou da factura |
| `Reference` | Opcional |
| `Paid by` | A persoa que pagou |
| `Payee` | A tenda ou o provedor que recibiu os cartos |
| `Description` | Opcional |
| Liñas | `Account` (o gasto), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Márcao se os importes do tícket inclúen o imposto, como adoita ocorrer |

Despois de gardar, anexa unha foto do tícket.

Se o custo se lle vai repercutir a un cliente, escolle `Billable expenses` como conta e despois o cliente. Consulta [Tempo e gastos facturables](/sales/billable-time/).

## Que fai

Unha reclamación dun empregado por 66.00 de material de oficina, cun 10% de imposto incluído:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Material de oficina | 60.00 | |
| Impostos por pagar | 6.00 | |
| Conta de compensación de empregado (o empregado) | | 66.00 |

## Devolverlle os cartos á persoa

Rexistra un pagamento contra a mesma conta na que a reclamación fixo o aboamento:

| O pagador era | Liña do pagamento |
|---|---|
| Un empregado | `Employee clearing account` → o empregado. Ou engade o importe ao seu seguinte pagamento de salario: a reclamación xa está no seu saldo |
| Un propietario | Moitas veces, nada. A reclamación aumentou o que a empresa lle debe ao propietario, igual ca unha achega. Se finalmente lla pagas: `Capital Accounts` → o propietario |
| Un pagador de reclamacións de gastos | `Expense claims` → o pagador |

Un administrador ou un autónomo configurado como pagador de reclamacións de gastos pode non querer que lle devolvan os cartos. Nese caso salda a reclamación cun [asento de diario](/accountants/journal-entries/), que Manager chama «Entrada do xornal»: cargo en `Expense claims` → o pagador, aboamento na conta de préstamo do administrador ou na conta de patrimonio do propietario.

## Reclamación de gastos ou pagamento?

| Quen pagou | Usa |
|---|---|
| A empresa, desde a súa conta bancaria, a súa tarxeta ou a súa caixa | Un pagamento |
| Unha persoa, co seu propio diñeiro | Unha reclamación de gastos |
| Un provedor a crédito | Unha factura de compra |

`Reports` → `Expense Claims Summary` mostra as reclamacións, as devolucións e o saldo que se lle debe a cada pagador de reclamacións de gastos. Non inclúe as reclamacións dos empregados, que están no saldo de cada empregado na pestana `Employees`, nin as dos propietarios, que están nas súas contas de capital. Se queres as reclamacións de todo o mundo nun único informe, configura a todos como pagadores de reclamacións de gastos.
