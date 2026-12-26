---
title: "Manager para contables"
description: "O que Manager ten de diferente se xa coñeces a partida dobre. O libro maior, as contas de control, o peche do exercicio e as cousas que che van sorprender."
sourceHash: "4dc3ee6ed1d7"
---
Se xa usaches outros programas de contabilidade, case todo en Manager vaiche resultar familiar. Algunhas decisións de deseño son o bastante diferentes como para que conveña coñecelas antes de comezar. Esta páxina enuméraas e enlaza co detalle.

## O libro maior derívase, non se almacena

Manager almacena documentos: recibos, pagamentos, facturas, nóminas, asentos de diario. Non almacena apuntamentos do libro maior. O libro maior xérase a partir dos documentos cada vez que se necesita unha cifra.

Consecuencias:

- **Non hai paso de contabilización, nin lotes, nin estado «sen contabilizar».** Un documento gardado xa está no libro maior.
- **As edicións volven contabilizar o pasado.** Cambiar unha factura antiga, a conta que hai detrás dun artigo de inventario, a conta de control dun cliente ou o tipo dun código de imposto cambia o libro maior para todas as transaccións afectadas, nas datas orixinais.
- **A eliminación non deixa asento de anulación.** A pista de auditoría é a pantalla `History`, que rexistra cada creación, actualización e eliminación cos valores de antes e de despois, non unha cadea de anulacións.
- **A integridade dos períodos é cousa túa.** Usa a [data de bloqueo](/accountants/lock-date/) cando xa se informou dun período.

## Non hai peche do exercicio

As contas de ingresos e gastos nunca se pechan contra o patrimonio neto. Cada apuntamento nunha conta de ingresos ou gastos cóntase, no mesmo momento, en `Retained earnings` no balance de situación. Por iso, un balance de situación a calquera data mostra os beneficios retidos incluíndo o resultado ata esa data, e sempre cadra.

Unha conta de perdas e ganancias simplemente suma as contas de ingresos e gastos entre dúas datas. Un ano novo comeza de cero porque escolles datas novas. Consulta [Peche do exercicio](/accountants/year-end/).

## Os libros auxiliares son contas de control, automaticamente

Os clientes, os provedores, as contas bancarias, os empregados, os artigos de inventario, os activos fixos, os investimentos, as contas de capital e as contas especiais son libros auxiliares. Cada un agrégase nunha conta de control que Manager crea cando se engade o primeiro rexistro: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etc.

- Non podes contabilizar nunha conta de control sen indicar a subconta. Unha liña a `Accounts receivable` pide o cliente. Se falta a subconta, o importe vai a `Suspense`.
- O libro auxiliar sempre coincide coa súa conta de control, porque son os mesmos datos.
- Podes crear contas de control adicionais e asignarlles clientes, contas bancarias ou activos concretos, por exemplo para mostrar unha tarxeta de crédito como pasivo. Consulta [Contas de control](/accountants/control-accounts/).

## O plan de contas comeza case baleiro

Non hai un plan de contas modelo nin un campo de «tipo» de conta. A natureza dunha conta vén de onde a pos: no lado do balance de situación, baixo `Assets`, `Liabilities` ou `Equity`, ou no lado de perdas e ganancias, nun grupo de ingresos ou de gastos. A estrutura da conta de perdas e ganancias constrúela ti con grupos e subtotais. Consulta [Plan de contas](/accountants/chart-of-accounts/).

Os códigos de conta son opcionais.

## A conta Temporal en lugar de erros de validación

Manager prefire gardar un documento incompleto e sinalalo antes que negarse a gardalo. Unha liña sen conta, un asento de diario descadrado ou unha importación bancaria sen categorizar levan o importe sen explicar a `Suspense`, que aparece na pestana `Summary` só cando ten saldo. Consulta [A conta Temporal](/accountants/suspense/).

## Contabilidade por devindicación, criterio de caixa cando o pidas

A contabilidade lévase sempre polo criterio de devindicación. O criterio de caixa é unha opción dos informes (`Accounting method`) nos estados financeiros e nos informes de impostos, que se calcula no momento recoñecendo cada factura en proporción ao importe pagado. Unha soa contabilidade dá as dúas visións. Consulta [O beneficio non é efectivo](/concepts/profit-vs-cash/).

## Os pagamentos asígnanse automaticamente, salvo que digas outra cousa

Un recibo contabilizado en `Accounts receivable` para un cliente, sen ningunha factura seleccionada, aplícase ás facturas dese cliente comezando pola de vencemento máis antigo. O mesmo vale para os provedores. Selecciona unha factura na liña para cambialo. Consulta [Cobrar](/sales/getting-paid/).

## A moeda estranxeira revalorízase nos informes, nunca cun asento

Os saldos en moeda estranxeira (contas bancarias, clientes, provedores, empregados, contas especiais) reexprésanse ao último tipo de cambio da data do informe ou anterior cada vez que se xera un informe. A diferenza vai a `Foreign exchange gains (losses)`. Nunca contabilizas un asento de revalorización. Os importes realizados e non realizados non se separan na conta de perdas e ganancias; un informe á parte dá a parte realizada. Consulta [Ganancias e perdas por diferenzas de cambio](/currencies/gains-and-losses/).

## Inventario: permanente, cun paso de cálculo de custos que executas ti

O inventario é permanente. As compras cárganse en `Inventory on hand`. As vendas contabilizan o custo das vendas na data da factura usando un custo unitario con data. Eses custos unitarios non se manteñen automaticamente: es ti quen executa `Inventory Cost Correction`, que calcula un custo medio ponderado móbil a partir do historial de transaccións e os actualiza. Mentres non o fagas, as vendas dun artigo sen custo unitario contabilizan un custo cero. Consulta [Cálculo do custo do inventario](/inventory/costing/).

As cantidades séguense en dúas dimensións, a propiedade e a localización física, de modo que as mercadorías facturadas pero non entregadas quedan á vista. Consulta [As cantidades que controla Manager](/inventory/quantities/).

## A depreciación introdúcese, non se programa

Non hai un proceso automático de depreciación. Un informe en forma de folla de traballo calcula os importes polo método do saldo decrecente e pode crear o asento por ti; calquera outra cousa introdúcela por importe. Consulta [Activos fixos e depreciación](/assets/fixed-assets/).

## Os saldos iniciais non teñen data

Os saldos iniciais introdúcense en `Settings` → `Starting Balances`. Sitúanse antes de calquera transacción con data e cada un ten a súa contrapartida en `Retained earnings`, así que non hai ningún asento de apertura que facer cadrar. As contas a cobrar e a pagar tráense como facturas individuais sen pagar. Consulta [Saldos iniciais](/accountants/starting-balances/).

## Traballar con clientes

- Un cliente coa edición de escritorio pode enviarche un ficheiro de copia de seguridade. Impórtalo, traballas e devólveslle unha copia. Só un dos dous debería introducir datos en cada momento.
- Na edición de servidor ou na edición na nube, o cliente engádete como usuario. Consulta [Usuarios e permisos](/admin/users-and-permissions/).
- Os cambios en lote fanse copiando unha lista a unha folla de cálculo, editándoa e pegándoa de volta. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

## Referencia rápida

| Queres | Vai a |
|---|---|
| Ver o balance de comprobación | `Reports` → `Trial Balance` |
| Ver o libro maior dunha conta | Fai clic no seu saldo en `Summary`, ou `Reports` → `General Ledger Transactions` |
| Contabilizar un axuste | `Journal Entries` (asentos de diario) |
| Ver que contabiliza un documento | [Que contabiliza cada transacción](/reference/postings/) |
| Bloquear un período | `Settings` → `Lock Date` |
| Ver quen cambiou que | `History`, arriba á dereita dentro da empresa |
