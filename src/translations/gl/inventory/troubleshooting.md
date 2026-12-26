---
title: "Problemas de inventario e como resolvelos"
navTitle: "Problemas de inventario"
description: "Cantidades negativas, custo das vendas a cero, un saldo en «Liquidación negativa de inventario» e cantidades que nunca baixan."
sourceHash: "2d39c5898243"
---
A maioría dos problemas de inventario veñen dunha destas tres causas: documentos introducidos na orde equivocada, a caixa de verificación «Tamén actúa como…» ou custos unitarios desactualizados. Esta páxina enumera os síntomas e a solución de cada un.

## A «Cantidade dispoñible» (en existencia) nunca baixa (ou nunca sobe)

**Síntoma.** Levas meses vendendo e a `Qty on hand` non cambia. A `Qty to deliver` é grande.

**Causa.** As túas facturas de venda non teñen marcado `Also acts as delivery note` e non estás a introducir notas de entrega. A versión do lado das compras: a `Qty to receive` é grande porque as facturas de compra non teñen marcado `Also acts as goods receipt`.

**Solución.**

1. De aquí en diante, marca a caixa en `Form Defaults` nas pestanas `Sales Invoices` e `Purchase Invoices`.
2. Para as facturas que xa existen, usa `Batch Update` nesas pestanas para marcar a caixa en todas dunha vez. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

Consulta [As cantidades que controla Manager](/inventory/quantities/).

## O custo das vendas é cero, ou o beneficio parece demasiado alto

**Síntoma.** `Inventory - cost` está a cero ou é demasiado baixo. `Inventory Profit Margin` mostra unha marxe próxima ao 100%.

**Causa.** Os artigos non teñen custo unitario, ou os custos unitarios están desactualizados.

**Solución.** Executa `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction` e despois `Apply Changes`. Consulta [Cálculo do custo do inventario](/inventory/costing/).

## A «Cantidade en propiedade» ou a «Cantidade dispoñible» (en existencia) é negativa

**Síntoma.** Unha cantidade está por debaixo de cero e móstrase en vermello.

**Causa.** Segundo os teus rexistros, vendiches ou entregaches máis do que compraches ou recibiches. Manager permíteo, porque na vida real a venda introdúcese moitas veces antes ca a compra. Motivos habituais:

| Motivo | Solución |
|---|---|
| A compra aínda non se introduciu | Introdúcea |
| A compra ten unha data posterior á da venda | Corrixe a data |
| A compra introduciuse noutro artigo | Edita a compra e escolle o artigo correcto |
| Unha venda introduciuse dúas veces | Elimina a duplicada |
| Había existencias antes de que empezases a usar Manager | Introduce un saldo inicial para o artigo |
| As unidades non coinciden: cómprase en caixas e véndese por unidades | Usa sempre a mesma unidade, ou convértea cunha orde de produción |

Fai clic na cantidade para ver as transaccións por orde de data e atopar onde pasou a ser negativa por primeira vez.

::: note Vendas ao contado de mercadorías que aínda non tes
Un recibo sempre quita as mercadorías do andel de inmediato. Se cobras algo que está esgotado, o artigo queda en negativo e non aparece nada en `Qty to deliver` que che lembre que o cliente segue á espera. Leva ti a túa propia nota do que se debe. Ou rexistra a venda como unha factura de venda sen `Also acts as delivery note` e un recibo contra esa factura: as mercadorías aparecen entón en `Qty to deliver` ata que as entregues.
:::

## Un saldo en «Liquidación negativa de inventario»

**Síntoma.** Unha conta chamada `Negative inventory clearing` mostra un saldo na pestana `Summary`.

**Que é.** Cando a cantidade en propiedade dun artigo é cero ou negativa, non hai nada no andel que `Inventory on hand` poida valorar. Calquera importe de custo que siga asociado ao artigo móstrase entón en `Negative inventory clearing`, de modo que `Inventory on hand` só mostre sempre o valor das existencias que realmente son túas.

Un saldo aí significa: estes artigos teñen unha cantidade de cero ou menos, e os seus custos non se regularizaron.

**Solución.**

1. Fai clic no saldo. Manager enumera os artigos afectados.
2. Resolve a causa: normalmente unha compra que falta ou que chega tarde, como na táboa anterior.
3. Fai clic en `Recalculate` para executar `Inventory Cost Correction`.

Cando o artigo volve ter existencias e os seus custos se recalculan, o saldo desaparece só.

Se queda un importe pequeno dun artigo que xa non tes en existencias, a mesma pantalla ten un botón `New Journal Entry`. Prepara un asento de diario que traslada os saldos seleccionados a `Inventory - cost`.

## O «Custo total» da pestana «Artigos de inventario» non coincide co balance de situación

**Comproba.**

- `Negative inventory clearing`: os importes que hai aí non están en `Inventory on hand`.
- Contas de control personalizadas: os artigos asignados a outra conta de control están nunha liña distinta do balance de situación.
- Datas: a pestana mostra a situación de hoxe; o teu balance de situación pode ser doutra data.

`Reports` → `Inventory Value Summary` concilia o valor inicial, os movementos e o valor final de cada artigo.

## O custo medio dun artigo parece incorrecto

Fai clic no `Total cost` ou na `Qty owned` do artigo para ver todas as transaccións co seu importe.

| O que ves | Significado |
|---|---|
| Unha compra con cantidade e sen importe, ou con importe e sen cantidade | Unha liña mal introducida. Edita o documento |
| Unha compra en moeda estranxeira cun valor estraño | A tipo de cambio desa factura é incorrecta |
| Unha factura de compra con prezos con impostos incluídos e sen código de imposto | O imposto incluíuse no custo |
| Vendas valoradas a custos unitarios moi distintos en datas próximas | Os custos unitarios introducíronse á man, ou hai unha corrección pendente. Executa `Inventory Cost Correction` |

## Cambiei unha compra antiga e o custo das vendas non se moveu

Os custos unitarios só se actualizan cando executas `Inventory Cost Correction`. Execútaa.

Se o período está bloqueado, os custos unitarios dese período non se cambiarán. Consulta [Data de bloqueo](/accountants/lock-date/).

## Non podo eliminar un artigo de inventario

Úsase polo menos nun documento. Manager enuméraos. En lugar de eliminalo, marca `Inactive` no artigo: desaparece das listas e o seu historial consérvase.
