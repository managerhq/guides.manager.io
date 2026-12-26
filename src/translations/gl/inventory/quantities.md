---
title: "As cantidades que controla Manager"
navTitle: "Tipos de cantidade"
description: "Cantidade dispoñible (en existencia), Cantidade en propiedade, Cantidade a entregar, Cantidade a recibir, Cantidade reservada e as demais. Que significa cada unha, que a fai cambiar e un simulador para probalo."
sourceHash: "7a78d14c9cc2"
---
A maioría dos sistemas de existencias gardan un só número por artigo: cantos hai. Manager garda varios, porque a pregunta «cantos temos?» ten máis dunha resposta honesta.

Supón que onte lle facturaches 10 cadeiras a un cliente e que as cadeiras seguen no teu almacén á espera da mensaxaría. Cantas cadeiras tes? Hai dez alí. Ningunha é túa. Manager mostra os dous feitos.

## Dúas preguntas

**De quen é?** A propiedade cambia coas **facturas**. Unha factura de compra fai que as mercadorías sexan túas. Unha factura de venda fai que sexan do cliente. A propiedade é o que lles importa ás túas contas: o valor das existencias no teu balance de situación é o valor do que é teu.

**Onde está?** A localización cambia cos **recibos de mercadorías e as notas de entrega**. Un recibo de mercadorías pon as mercadorías no teu andel. Unha nota de entrega quítaas. Estes documentos non levan diñeiro e nunca tocan as túas contas.

A distancia entre as dúas preguntas dá dous números máis: as mercadorías que son túas e aínda non chegaron, e as mercadorías que están no teu andel e xa non son túas.

## As columnas de cantidade

Na pestana `Inventory Items`, fai clic en `Edit columns` para mostralas.

| Columna | Significado | Como se calcula |
|---|---|---|
| `Qty on hand` (en existencia) | O que tes fisicamente no teu poder | Mercadorías recibidas menos mercadorías entregadas |
| `Qty to receive` | Xa cho facturaron, pero as mercadorías non chegaron | Facturas de compra menos recibos de mercadorías |
| `Qty to deliver` | Xa o facturaches, pero non entregaches as mercadorías | Facturas de venda menos notas de entrega |
| `Qty owned` | O que é teu | `Qty on hand` (en existencia) + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | O prometido en pedidos de venda que aínda non se facturaron nin se entregaron | Dos pedidos de venda |
| `Qty available` (para vender) | O que aínda lle poderías prometer a un cliente novo | `Qty on hand` (en existencia) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | O que está en ordes de compra que aínda non se facturaron nin se recibiron | Das ordes de compra |
| `Qty to be available` | O que poderás vender cando chegue todo o que vén de camiño | `Qty available` (para vender) + `Qty to receive` + `Qty on order` |
| `Qty desired` | O nivel de existencias que queres manter | O punto de reordenación fixado no artigo |
| `Qty to order` | Cantas unidades comprar para volver ao nivel desexado | `Qty desired` − `Qty to be available`, cando é maior ca cero |

Manager dálles en galego o mesmo nome, «Cantidade dispoñible», a dúas columnas distintas: a das unidades que tes fisicamente e a das que aínda podes prometer. Nesta guía distínguense engadindo «(en existencia)» á primeira e «(para vender)» á segunda.

A que hai que lembrar:

**Cantidade en propiedade = Cantidade dispoñible (en existencia) + Cantidade a recibir − Cantidade a entregar**

## Próbao

Rexistra documentos dun artigo e observa os números.

O exemplo comeza cos catro documentos e as catro cantidades que máis importan. Fai clic nunha factura de compra, nun recibo de mercadorías, nunha factura de venda e nunha nota de entrega, e despois próbaos desordenados: entrega antes de facturar, ou factura antes de que cheguen as mercadorías.

Cando iso estea claro, usa o botón «+ Engadir» da parte superior do exemplo para incorporar facturas que moven as existencias nun só paso, despois pedidos e ordes, e despois a reposición.

<div data-widget="inventory-qty"></div>

## Que cambia cada documento

`q` é a cantidade da liña. Un guión significa que non hai cambio.

| Documento | En propiedade | En existencia | A recibir | A entregar | Reservada | En pedido |
|---|---|---|---|---|---|---|
| Orde de compra | – | – | – | – | – | +q |
| Factura de compra | +q | – | +q | – | – | −q se está vinculada á orde |
| Factura de compra con `Also acts as goods receipt` | +q | +q | – | – | – | −q se está vinculada |
| Recibo de mercadorías | – | +q | −q | – | – | −q se está vinculado e aínda non se facturou |
| Nota de débito (devolución ao provedor) | −q | – | −q | – | – | – |
| Nota de débito con `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Pedido de venda | – | – | – | – | +q | – |
| Factura de venda | −q | – | – | +q | −q se está vinculada ao pedido | – |
| Factura de venda con `Also acts as delivery note` | −q | −q | – | – | −q se está vinculada | – |
| Nota de entrega | – | −q | – | −q | −q se está vinculada e aínda non se facturou | – |
| Nota de crédito (devolución do cliente) | +q | – | – | −q | – | – |
| Nota de crédito con `Also acts as delivery note` | +q | +q | – | – | – | – |
| Recibo co artigo nunha liña (venda ao contado) | −q | −q | – | – | – | – |
| Pagamento ou reclamación de gastos co artigo (compra ao contado) | +q | +q | – | – | – | – |
| Baixa de inventario | −q | −q | – | – | – | – |
| Transferencia de inventario | – | −q nunha localización, +q noutra | – | – | – | – |
| Orde de produción | Artigo rematado +, materiais − | O mesmo | – | – | – | – |

As vendas e as compras ao contado moven as mercadorías de inmediato: non hai fase «a entregar» cando o cliente sae pola porta coas mercadorías.

### Como se liberan os pedidos e as ordes

Unha liña dun pedido de venda ou dunha orde de compra deixa de contar como reservada, ou como en pedido, en canto se factura **ou** se entrega, o que ocorra primeiro. A partir de aí a cantidade contrólase en `Qty to deliver` ou en `Qty to receive`, ou simplemente desaparece.

Para que isto funcione, a factura ou a nota de entrega ten que estar vinculada ao pedido ou á orde. Estao cando a creas con `Copy to` desde o pedido ou a orde, ou cando os escolles no seu formulario.

## A caixa de verificación que o decide todo

Nunha factura de venda: `Also acts as delivery note`.
Nunha factura de compra: `Also acts as goods receipt`.

| | Caixa marcada | Caixa sen marcar |
|---|---|---|
| Factura de venda | As mercadorías saen da `Qty on hand` agora | As mercadorías seguen en existencia e aparecen en `Qty to deliver` ata que introduzas unha nota de entrega |
| Factura de compra | As mercadorías súmanse á `Qty on hand` agora | As mercadorías aparecen en `Qty to receive` ata que introduzas un recibo de mercadorías |

É unha elección de cada documento, non un axuste da empresa nin do artigo. Manager non mira se as pestanas `Delivery Notes` ou `Goods Receipts` están activadas.

::: warning O erro de inventario máis frecuente
Se nunca marcas a caixa e nunca introduces notas de entrega nin recibos de mercadorías, a `Qty on hand` queda onde empezou, mentres que a `Qty to deliver` e a `Qty to receive` medran sen límite. A `Qty owned` segue a ser correcta.

Decide de que maneira traballas e despois fíxao en `Form Defaults`:

- **As mercadorías móvense coa factura:** marca as dúas caixas en `Form Defaults` das facturas de venda e das facturas de compra.
- **As mercadorías móvense por separado:** deixa as caixas sen marcar e usa as pestanas `Delivery Notes` e `Goods Receipts`.
:::

## Exemplo práctico

Vendes cadeiras. Non hai nada en existencias.

| Paso | Documento | En existencia | A recibir | A entregar | En propiedade | Reservada | En pedido |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Orde de compra de 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Factura de compra de 20, vinculada á orde | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Recibo de mercadorías de 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Pedido de venda de 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Factura de venda de 8, vinculada ao pedido | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Nota de entrega de 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Despois do paso 4, a `Qty available` (para vender) é 12: vinte no andel, oito prometidas. Despois do paso 5 segue a ser 12: vinte no andel, oito que son dun cliente.

## Ver o detalle

Cada cantidade é unha ligazón.

| Fai clic en | Para ver |
|---|---|
| `Qty on hand` | A cantidade en cada localización de inventario e despois as transaccións |
| `Qty owned` | Todas as transaccións do artigo, cun total acumulado |
| `Qty to deliver` | Que clientes están á espera |
| `Qty to receive` | Que provedores teñen entregas pendentes |
| `Qty reserved` | Os pedidos de venda |
| `Qty on order` | As ordes de compra |

## Reposición

Marca `Reorder point` nun artigo e introduce a `Qty desired`. Engade a columna `Qty to order` á lista. Ordena por ela e tes unha lista da compra que xa ten en conta as existencias que veñen de camiño e as que xa están prometidas.

## Unha «Cantidade dispoñible» (en existencia) negativa

Manager deixa que a `Qty on hand` baixe de cero e móstraa en vermello. Significa que, segundo o que introduciches, saíu máis do que entrou. Causas habituais: un recibo de mercadorías que non se introduciu, unha compra introducida despois da venda, ou unha factura de compra sen `Also acts as goods receipt`. Consulta [Problemas de inventario](/inventory/troubleshooting/).
