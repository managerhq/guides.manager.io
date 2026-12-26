---
title: "Cálculo do custo do inventario"
description: "Como calcula Manager o que che custaron as mercadorías que vendiches. O custo medio, os custos unitarios e a corrección do custo do inventario que tes que executar."
sourceHash: "88594c6d35e8"
---
Cando vendes un artigo, Manager necesita saber canto che custou, para poder mostrar o beneficio. Se compraches o mesmo artigo a prezos distintos ao longo do tempo, que prezo se aplica?

## Custo medio

Manager usa unha **media ponderada móbil**. Todas as unidades dun artigo trátanse como un único conxunto. Cada compra engade ao conxunto a súa cantidade e o seu custo. O custo dunha unidade é o custo total do conxunto dividido pola súa cantidade. Cada venda retira unidades a ese custo medio.

::: example
Compras 10 a 5.00 e despois 10 a 7.00. Tes 20 unidades que custaron 120.00, así que a media é 6.00. Vendes 8: o seu custo é 48.00. Quédanche 12 unidades a 6.00, que valen 72.00.
:::

Próbao. Compra a prezos distintos, vende e observa a media.

<div data-widget="average-cost"></div>

Cousas nas que fixarse:

- Unha compra a un prezo novo move a media de todo o que hai en existencias.
- Unha venda non move a media.
- O prezo de venda non ten nada que ver co custo.

## Onde garda Manager o custo: os custos unitarios

Manager almacena o custo unitario de cada artigo como unha lista con datas, en `Settings` → `Inventory Unit Costs`. Cada entrada ten unha `Date`, un `Inventory Item` e un `Unit cost` na túa moeda base.

Cando vendes un artigo, o dás de baixa ou o usas en produción, Manager busca o custo unitario do artigo **na data da transacción ou antes dela** e usa o máis recente. Unha entrada segue en vigor ata que a substitúe outra con data posterior.

| Se | Entón |
|---|---|
| O artigo ten un custo unitario na data da venda ou antes dela | Custo da venda = cantidade × ese custo unitario |
| O artigo non ten ningún custo unitario | Custo da venda = cero. As cantidades móvense igualmente. O teu beneficio está inflado ata que o corrixas |

## A corrección do custo do inventario

Os custos unitarios **non** se actualizan automaticamente cada vez que compras. Actualízalos ti executando `Inventory Cost Correction`.

Percorre por orde de data todas as compras, vendas, baixas e ordes de produción de cada artigo, calcula a media móbil en cada momento e compara o resultado cos custos unitarios que tes. Despois móstrache o que propón cambiar.

### Execútaa

1. Vai a `Settings` → `Inventory Unit Costs` e fai clic en `Inventory Cost Correction`. Ou, na pestana `Inventory Items`, fai clic en `Recalculate` enriba da columna `Total cost`.
2. Manager enumera, artigo por artigo, os custos unitarios que crearía, actualizaría ou eliminaría.
3. Deixa marcados os que aceptas e fai clic en `Apply Changes`.

Os teus informes cambian de inmediato: o custo das vendas, o beneficio e o valor das existencias usan os novos custos unitarios.

### Cando executala

- Antes de mirar o beneficio dun período: como mínimo, cada mes.
- Despois de introducir ou corrixir compras con data pasada.
- Despois de introducir ordes de produción.
- Ao peche do exercicio, antes de bloquear o período.

### Por que non é automática

Un cambio nunha soa compra pode cambiar o custo de todas as vendas posteriores dese artigo e de todo o que se fabricou con el. Facelo en silencio, cada vez que gardas un documento, faría que as cifras pasadas se movesen sen aviso. Ao executala ti, es ti quen decide cando cambian os números.

Respecta a [data de bloqueo](/accountants/lock-date/): os custos unitarios dun período bloqueado non se tocan.

### Tamén podes fixar os custos unitarios á man

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. É útil para traballar con custos estándar, ou para darlle a un artigo o seu primeiro custo o día que empezas.

## O mesmo exemplo con datas

| Data | Documento | Cant. | Valor | Cantidade en propiedade | Custo total | Media |
|---|---|--:|--:|--:|--:|--:|
| 1 mar. | Factura de compra, 10 a 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mar. | Factura de compra, 10 a 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mar. | Factura de venda, 8 a 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` crea un custo unitario para o artigo: 15 de marzo, 6.00. A venda do 15 de marzo contabilízase entón así:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar | 96.00 | |
| Inventario - vendas | | 96.00 |
| Inventario - custo | 48.00 | |
| Inventario | | 48.00 |

Ata que a executes, o artigo non ten custo unitario e as dúas últimas liñas son cero.

## Que entra no custo

| Documento | Efecto no custo |
|---|---|
| Factura de compra, pagamento ou reclamación de gastos co artigo | Suma a `Inventory on hand` o importe da liña, convertido á moeda base ao tipo de cambio do documento |
| `Freight-in` nunha factura de compra | Suma os portes, os aranceis e custos semellantes aos artigos de inventario desa factura, repartidos en proporción ao valor de cada liña |
| Unha liña de compra co artigo e a `Qty` baleira | Suma o importe ao valor do artigo sen cambiar a cantidade. Consulta [Gastos de envío facturados por un terceiro](#freight-billed-by-someone-else) |
| Nota de débito | Resta o importe devolto |
| Orde de produción | O custo do artigo rematado é o dos materiais usados máis calquera outro custo que engadas. Consulta [Kits e ordes de produción](/inventory/kits-and-production/) |
| Saldo inicial | Cantidade en propiedade × o custo medio que introduzas |

O imposto que podes recuperar non forma parte do custo.

### Exemplo de gastos de envío

Unha factura de compra ten dúas liñas: o artigo A por 600 e o artigo B por 400. Os portes son 100. Marca `Freight-in` e engade unha liña de 100.

- O custo do artigo A pasa a ser 600 + 60 = 660.
- O custo do artigo B pasa a ser 400 + 40 = 440.

### Gastos de envío facturados por un terceiro

`Freight-in` só funciona cando os portes están na mesma factura de compra que as mercadorías. Moitas veces non é así: unha empresa de transporte, un axente de alfándegas ou a propia alfándega factúranche por separado, ou págaslles no momento.

Engade ti eses custos aos artigos. Na factura de compra ou no pagamento do transporte:

1. Engade unha liña e escolle o artigo de inventario ao que corresponde o custo.
2. Borra o campo `Qty`, de modo que quede baleiro.
3. Introduce o custo como importe e indica na descrición de que se trata.

O importe súmase ao valor do artigo en `Inventory on hand`. A cantidade non cambia, así que o custo medio do artigo sobe. Engade unha liña por cada artigo que comparte o custo.

::: example
Cómpraslle a un provedor 100 unidades a 4.00. Unha empresa de mensaxaría factúrache 20.00 por entregalas. Na factura da mensaxaría, engade unha liña co artigo, sen cantidade e con 20.00. O artigo ten agora 100 unidades que custaron 420.00: unha media de 4.20.
:::

O mesmo tipo de liña serve na factura do propio provedor, en lugar de `Freight-in`, cando o custo non se debe repartir en proporción ao valor. Un artigo pesado e barato pode merecer unha parte maior dos portes que un lixeiro e caro. A repartición decídela ti.

Os dous documentos poden ter datas distintas. O custo adicional conta desde a data do documento do transporte. Executa despois `Inventory Cost Correction`.

## Cando se recoñece o custo

O custo das vendas rexístrase na **data da factura** (ou na data do recibo, se é unha venda ao contado), non na data de entrega. O ingreso e o seu custo caen no mesmo período.

## Un saldo inicial tamén necesita un custo unitario

Un saldo inicial fixa a cantidade e o valor cos que empezas. Non crea un custo unitario. Despois de introducir os saldos iniciais, executa `Inventory Cost Correction` cando xa teñas algunhas transaccións, ou engade para cada artigo un custo unitario con data do teu día de inicio, igual ao seu custo medio inicial.

## O campo «Método de valoración»

Cada artigo ten un `Valuation method` coas opcións `First in, first out`, `Weighted average cost` e `Manual`. Rexistra que método usas para o artigo e pódese mostrar como columna. `Inventory Cost Correction` calcula unha media ponderada móbil.

O informe `Inventory Costing Calculation Worksheet` pode valorar as túas existencias finais nunha data polo método de primeira entrada, primeira saída ou polo de custo medio ponderado. É unha axuda de cálculo e non cambia as túas contas.

## Para contables

::: accountant
- O sistema é de inventario permanente. As compras capitalízanse na conta de control do inventario; o custo das vendas impútase na data da venda ao custo unitario vixente nesa data.
- O custo unitario é unha serie temporal de datos mestres, non unha capa a nivel de transacción. Cambiar ou eliminar un rexistro de custo unitario volve calcular o custo de todas as saídas do seu intervalo.
- A corrección percorre cada artigo cronoloxicamente, leva a cantidade e o valor acumulados, fixa o custo unitario de cada día con saídas en valor ÷ cantidade e funde os custos iguais consecutivos. Itera para que as cadeas de ordes de produción converxan.
- As saídas que deixarían a cantidade por debaixo de cero valóranse cando entradas posteriores restablecen unha cantidade non negativa.
- No momento de xerar un informe, se un artigo ten unha cantidade en propiedade cero ou negativa e un valor residual, ese valor trasládase a `Negative inventory clearing`. Consulta [Problemas de inventario](/inventory/troubleshooting/).
- `Inventory Value Summary` debe coincidir coas contas de control do inventario no balance de situación.
:::
