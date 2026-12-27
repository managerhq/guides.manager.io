---
title: "Manager para contables"
description: "O que Manager ten de diferente se xa coñeces a partida dobre, e por que está feito así. O libro maior, as contas de control, o peche do exercicio e máis."
sourceHash: "aa8c8382c328"
---
Se xa usaches outros programas de contabilidade, case todo en Manager vaiche resultar familiar. Algunhas cousas funcionan doutra maneira, cada unha por unha razón. Esta páxina explica cales son e que gañas con elas, di con claridade onde o deseño che deixa traballo a ti e enlaza co detalle.

## O libro maior derívase, non se almacena

Manager almacena documentos: recibos, pagamentos, facturas, nóminas, asentos de diario. Non almacena apuntamentos do libro maior. O libro maior xérase a partir dos documentos cada vez que se necesita unha cifra, de modo que o libro maior e os documentos nunca poden discrepar.

O que isto che dá:

- **Un documento gardado xa está no libro maior.** Non hai paso de contabilización, nin lotes, nin estado «sen contabilizar» que vixiar.
- **Corrixes un erro alí onde se cometeu.** Corrixe unha factura antiga, a conta que hai detrás dun artigo de inventario, a conta de control dun cliente ou o tipo dun código de imposto, e todas as transaccións afectadas quedan ben na súa data orixinal. Non hai anulacións nin asentos novos que explicar despois.
- **A pista de auditoría está completa sen asentos de anulación.** A pantalla `History` rexistra cada creación, actualización e eliminación cos valores de antes e de despois.
- **Ti decides cando un período é definitivo.** Fixa a [data de bloqueo](/accountants/lock-date/) cando xa se informou dun período, e nada desa data ou anterior poderá cambiar.

## O peche do exercicio non precisa asento de peche

As contas de ingresos e gastos nunca se pechan contra o patrimonio neto, porque non fai falta. Cada apuntamento nunha conta de ingresos ou gastos cóntase, no mesmo momento, en `Retained earnings` no balance de situación. Por iso, un balance de situación a calquera data mostra os beneficios retidos incluíndo o resultado ata esa data, e sempre cadra.

Unha conta de perdas e ganancias suma as contas de ingresos e gastos entre dúas datas calquera, de modo que un ano novo comeza de cero porque escolles datas novas. Non hai ningún proceso de peche que executar nin nada que reabrir se hai que corrixir unha cifra dun ano anterior. Calquera período se informa da mesma maneira: un exercicio económico, un ano natural ou os últimos doce meses. Consulta [Peche do exercicio](/accountants/year-end/).

## Os libros auxiliares son contas de control, automaticamente

Os clientes, os provedores, as contas bancarias, os empregados, os artigos de inventario, os activos fixos, os investimentos, as contas de capital e as contas especiais son libros auxiliares. Cada un agrégase nunha conta de control que Manager crea cando se engade o primeiro rexistro: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etc.

- Non podes contabilizar nunha conta de control sen indicar a subconta. Unha liña a `Accounts receivable` pide o cliente. Se falta a subconta, o importe vai a `Suspense`.
- O libro auxiliar sempre coincide coa súa conta de control, porque son os mesmos datos.
- Podes crear contas de control adicionais e asignarlles clientes, contas bancarias ou activos concretos, por exemplo para mostrar unha tarxeta de crédito como pasivo. Consulta [Contas de control](/accountants/control-accounts/).

## O plan de contas deséñalo ti

O plan de contas case non ten estrutura fixa. A estrutura da conta de perdas e ganancias constrúela ti con grupos, grupos aniñados e subtotais, de modo que unha conta en varios niveis co beneficio bruto, o resultado de explotación e calquera outro subtotal que presentes é cuestión de ordenala. Non hai un campo de «tipo» de conta: a natureza dunha conta vén de onde a pos, no lado do balance de situación, baixo `Assets`, `Liabilities` ou `Equity`, ou no lado de perdas e ganancias, nun grupo de ingresos ou de gastos. Por iso, o tipo dunha conta e o seu lugar nos estados non poden discrepar.

Pola mesma razón non hai un plan de contas modelo. Unha empresa nova comeza con só unhas poucas contas, e as contas de control aparecen a medida que se usan as funcións, de modo que o plan contén o que a empresa necesita en lugar dunha lista predeterminada que haxa que depurar. O custo é que a configuración inicial é un traballo que fas á man. Consulta [Plan de contas](/accountants/chart-of-accounts/).

Os códigos de conta son opcionais.

## As anotacións incompletas gárdanse e sinálanse, non se rexeitan

Manager garda un documento incompleto e sinálao en lugar de negarse a gardalo. Unha liña sen conta, un asento de diario descadrado ou unha importación bancaria sen categorizar levan o importe sen explicar a `Suspense`. Nunca se perde traballo porque falte un detalle, a contabilidade segue cadrando e todo o que precisa atención está nun só lugar. `Suspense` aparece na pestana `Summary` só cando ten saldo, así que unha contabilidade limpa non a mostra. Consulta [A conta Temporal](/accountants/suspense/).

## Contabilidade por devindicación, criterio de caixa cando o pidas

A contabilidade lévase sempre polo criterio de devindicación. O criterio de caixa é unha opción dos informes (`Accounting method`) nos estados financeiros e nos informes de impostos, que se calcula no momento recoñecendo cada factura en proporción ao importe pagado. Unha soa contabilidade dá as dúas visións. Consulta [O beneficio non é efectivo](/concepts/profit-vs-cash/).

## Os pagamentos asígnanse automaticamente, salvo que digas outra cousa

Un recibo contabilizado en `Accounts receivable` para un cliente, sen ningunha factura seleccionada, aplícase ás facturas dese cliente comezando pola de vencemento máis antigo. O mesmo vale para os provedores. Selecciona unha factura na liña para cambialo. Consulta [Cobrar](/sales/getting-paid/).

## A moeda estranxeira revalorízase nos informes, nunca cun asento

Os saldos en moeda estranxeira (contas bancarias, clientes, provedores, empregados, contas especiais) reexprésanse ao último tipo de cambio da data do informe ou anterior cada vez que se xera un informe. A diferenza vai a `Foreign exchange gains (losses)`. Por iso, un balance de situación a calquera data xa está revalorizado: non hai ningún asento de revalorización de fin de mes que contabilizar nin ningún que anular ao mes seguinte.

A conta de perdas e ganancias mostra unha soa cifra para as diferenzas de cambio, realizadas e non realizadas xuntas. O total calcúlase rápido. A desagregación non, porque obriga a percorrer todas as transaccións en moeda estranxeira do período, así que só se calcula cando a pides, nun informe á parte. Así os estados financeiros seguen sendo rápidos, e a desagregación segue sendo unha análise do total, non un apuntamento na túa contabilidade. Consulta [Ganancias e perdas por diferenzas de cambio](/currencies/gains-and-losses/).

## Inventario: permanente, e os custos só cambian cando ti o dis

O inventario é permanente. As compras cárganse en `Inventory on hand`. As vendas contabilizan o custo das vendas na data da factura usando un custo unitario con data. Os custos unitarios actualízanse cando executas `Inventory Cost Correction`, que calcula un custo medio ponderado móbil a partir do historial de transaccións e che mostra o que propón cambiar antes de gardar nada.

Este paso é deliberado. Se os custos se recalculasen automaticamente, unha compra con data anterior cambiaría sen avisar o custo das vendas dos meses posteriores, posiblemente en períodos dos que xa informaches. Moitos sistemas evítano non recalculando nunca os custos despois dunha anotación con data anterior, o que te deixa sen forma de corrixir un erro real. Manager permíteche corrixir retroactivamente, pero só cando ti o decides e despois de veres os cambios. Como os custos unitarios son cifras almacenadas, a túa contabilidade tampouco se move só porque unha versión nova de Manager calcule o custo doutra maneira.

O que che pide: execútaa con regularidade, e antes de presentar informes. Mentres non o fagas, as vendas dun artigo sen custo unitario contabilizan un custo cero. Consulta [Cálculo do custo do inventario](/inventory/costing/).

As cantidades séguense en dúas dimensións, a propiedade e a localización física, de modo que as mercadorías facturadas pero non entregadas quedan á vista, e tamén as entregadas pero non facturadas.

A propiedade segue a factura, non o movemento das mercadorías. Unha factura de venda contabiliza a venda e o custo das vendas. Unha nota de entrega non contabiliza nada. Por iso, as mercadorías que entregaches pero non facturaches seguen en `Inventory on hand` e aínda non se rexistra ningún ingreso por elas. No lado das compras, as mercadorías que recibiches pero que aínda non che facturaron non están en `Inventory on hand` e non se rexistra ningunha conta a pagar.

É unha simplificación deliberada. Un só documento decide todas as contabilizacións, de modo que unha nota de entrega ou un recibo de mercadorías pódese introducir, cambiar ou omitir sen mover o saldo de ningunha conta, e unha empresa que nunca os usa ten igualmente unha contabilidade correcta.

O que che pide: se unha venda ten que recoñecerse cando saen as mercadorías, ponlle á factura a data dese día. `Qty to invoice` e `Qty awaiting invoice` mostran o que se moveu sen factura, para que poidas comprobalo antes de presentar informes. Consulta [As cantidades que controla Manager](/inventory/quantities/).

## A depreciación introdúcese, non se programa

Manager non garda un plan de depreciación para cada activo e non contabiliza a depreciación pola súa conta. Introduces a depreciación de cada período, de modo que á contabilidade non chega nada que non vises. Un informe en forma de folla de traballo calcula os importes polo método do saldo decrecente e pode crear o asento por ti; para calquera outro método, calculas o importe e introdúcelo. Con moitos activos, isto é máis traballo ca un proceso programado. Consulta [Activos fixos e depreciación](/assets/fixed-assets/).

## Os saldos iniciais non teñen data

Os saldos iniciais introdúcense en `Settings` → `Starting Balances`. Sitúanse antes de calquera transacción con data e cada un ten a súa contrapartida en `Retained earnings`, así que non hai ningún asento de apertura que facer cadrar e podes introducilos sección por sección, en calquera orde. As contas a cobrar e a pagar tráense como facturas individuais sen pagar. Consulta [Saldos iniciais](/accountants/starting-balances/).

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
