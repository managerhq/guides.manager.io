---
title: "As cantidades que controla Manager"
navTitle: "Tipos de cantidade"
description: "Cantidade dispoñible (en existencia), Cantidade en propiedade, Cantidade a entregar, Cantidade a facturar, Cantidade a recibir, Cantidade reservada e as demais. Que significa cada unha, que a fai cambiar e un simulador para probalo."
sourceHash: "41f0388ef16c"
---
A maioría dos sistemas de existencias gardan un só número por artigo: cantos hai. Manager garda varios, porque a pregunta «cantos temos?» ten máis dunha resposta honesta.

Supón que onte lle facturaches 10 cadeiras a un cliente e que as cadeiras seguen no teu almacén á espera da mensaxaría. Cantas cadeiras tes? Hai dez alí. Ningunha é túa. Manager mostra os dous feitos.

## Dúas preguntas

**De quen é?** A propiedade cambia coas **facturas**. Unha factura de compra fai que as mercadorías sexan túas. Unha factura de venda fai que sexan do cliente. A propiedade é o que lles importa ás túas contas: o valor das existencias no teu balance de situación é o valor do que é teu.

**Onde está?** A localización cambia cos **recibos de mercadorías e as notas de entrega**. Un recibo de mercadorías pon as mercadorías no teu andel. Unha nota de entrega quítaas. Estes documentos non levan diñeiro e nunca tocan as túas contas.

A distancia entre as dúas preguntas dá dous números máis: as mercadorías que son túas e aínda non chegaron, e as mercadorías que están no teu andel e xa non son túas.

A distancia tamén pode ir no outro sentido, cando as mercadorías se moven antes da factura: as mercadorías que están no teu andel e aínda non son túas, e as mercadorías que saíron pero seguen a ser túas. Iso dá dous máis.

## As columnas de cantidade

Na pestana `Inventory Items`, fai clic en `Edit columns` para mostralas.

| Columna | Significado | Como se calcula |
|---|---|---|
| `Qty on hand` (en existencia) | O que tes fisicamente no teu poder | Mercadorías recibidas menos mercadorías entregadas |
| `Qty to receive` | Xa cho facturaron, pero as mercadorías non chegaron | Facturas de compra menos recibos de mercadorías |
| `Qty awaiting invoice` | As mercadorías chegaron, pero o provedor non chas facturou | Recibos de mercadorías menos facturas de compra |
| `Qty to deliver` | Xa o facturaches, pero non entregaches as mercadorías | Facturas de venda menos notas de entrega |
| `Qty to invoice` | Xa entregaches as mercadorías, pero non as facturaches | Notas de entrega menos facturas de venda |
| `Qty owned` | O que é teu | `Qty on hand` (en existencia) + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | O prometido en pedidos de venda que aínda non se facturaron nin se entregaron | Dos pedidos de venda |
| `Qty available` (para vender) | O que aínda lle poderías prometer a un cliente novo | `Qty on hand` (en existencia) − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | O que está en ordes de compra que aínda non se facturaron nin se recibiron | Das ordes de compra |
| `Qty to be available` | O que poderás vender cando chegue todo o que vén de camiño | `Qty available` (para vender) + `Qty to receive` + `Qty on order` |
| `Qty desired` | O nivel de existencias que queres manter | O punto de reordenación fixado no artigo |
| `Qty to order` | Cantas unidades comprar para volver ao nivel desexado | `Qty desired` − `Qty to be available`, cando é maior ca cero |

Manager dálles en galego o mesmo nome, «Cantidade dispoñible», a dúas columnas distintas: a das unidades que tes fisicamente e a das que aínda podes prometer. Nesta guía distínguense engadindo «(en existencia)» á primeira e «(para vender)» á segunda.

`Qty to deliver` e `Qty to invoice` son as dúas caras dun mesmo saldo, que se leva para cada cliente: facturas de venda menos notas de entrega. Cando a un cliente se lle facturou máis do que lle entregaches, a diferenza é `Qty to deliver`. Cando lle entregaches máis do que lle facturaches, é `Qty to invoice`. Un cliente nunca ten as dúas para o mesmo artigo.

`Qty to receive` e `Qty awaiting invoice` funcionan do mesmo xeito para cada provedor.

Como o saldo se leva para cada cliente e para cada provedor, un non anula o outro. Se lle debes 10 cadeiras a un cliente e lle entregaches 4 cadeiras a outro sen facturar, o artigo mostra `Qty to deliver` 10 e `Qty to invoice` 4.

A que hai que lembrar, cando a factura sempre vai primeiro:

**Cantidade en propiedade = Cantidade dispoñible (en existencia) + Cantidade a recibir − Cantidade a entregar**

A versión completa, para cando as mercadorías tamén se moven antes da factura:

**Cantidade en propiedade = Cantidade dispoñible (en existencia) + Cantidade a recibir − Qty awaiting invoice − Cantidade a entregar + Cantidade a facturar**

## Próbao

Rexistra documentos dun artigo e observa os números.

O exemplo comeza cos catro documentos e as catro cantidades que máis importan. Fai clic nunha factura de compra, nun recibo de mercadorías, nunha factura de venda e nunha nota de entrega, e despois próbaos desordenados: entrega antes de facturar, ou recibe mercadorías antes de que o provedor chas facture. `Qty to invoice` e `Qty awaiting invoice` aparecen no exemplo a primeira vez que as necesitas.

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

### Cando as mercadorías se moven antes da factura

A táboa anterior supón que a factura vai primeiro. Cando as mercadorías se moven primeiro, cambia a outra cantidade da parella:

| Documento | Que cambia |
|---|---|
| Nota de entrega de mercadorías aínda non facturadas | `Qty to invoice` +q, e `Qty to deliver` non cambia |
| Factura de venda de mercadorías xa entregadas | `Qty to invoice` −q, e `Qty to deliver` non cambia |
| Recibo de mercadorías aínda non facturadas | `Qty awaiting invoice` +q, e `Qty to receive` non cambia |
| Factura de compra de mercadorías xa recibidas | `Qty awaiting invoice` −q, e `Qty to receive` non cambia |

A cantidade en propiedade e a cantidade en existencia cambian como na táboa anterior.

Manager casa as facturas e os movementos por cliente e artigo, ou por provedor e artigo, non documento a documento. A factura de venda non ten que nomear a nota de entrega, e ningunha das dúas ten que estar vinculada a un pedido de venda.

Un documento pode facer un pouco de cada cousa. Se a un cliente se lle facturaron 6 cadeiras que seguen contigo e lle entregas 10, `Qty to deliver` baixa en 6 e `Qty to invoice` sobe en 4.

### Como se liberan os pedidos e as ordes

Unha liña dun pedido de venda ou dunha orde de compra deixa de contar como reservada, ou como en pedido, en canto se factura **ou** se entrega, o que ocorra primeiro. A partir de aí a cantidade contrólase para o cliente ou para o provedor, non para o pedido ou a orde, ou simplemente desaparece:

| Que ocorreu primeiro | A onde vai a cantidade |
|---|---|
| Factura de venda | `Qty to deliver`, ata que entregues |
| Nota de entrega | `Qty to invoice`, ata que factures |
| Factura de compra | `Qty to receive`, ata que cheguen as mercadorías |
| Recibo de mercadorías | `Qty awaiting invoice`, ata que o provedor che facture |

Por iso abonda con calquera das dúas cousas para rematar co pedido ou coa orde. Sexa cal sexa a metade que aínda falta, hai unha cantidade que cha segue lembrando.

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

A mesma venda coas mercadorías saíndo primeiro. Os pasos 1 a 4 son como os de arriba.

| Paso | Documento | En existencia | A entregar | A facturar | En propiedade | Reservada |
|---|---|--:|--:|--:|--:|--:|
| 4 | Pedido de venda de 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Nota de entrega de 8, vinculada ao pedido | 12 | 0 | 8 | 20 | 0 |
| 6 | Factura de venda de 8 | 12 | 0 | 0 | 12 | 0 |

Despois do paso 5 as cadeiras xa saíron, o pedido xa non reserva nada e segues a ter 20 en propiedade: as oito de `Qty to invoice` son túas ata que as factures.

## Ver o detalle

Cada cantidade é unha ligazón.

| Fai clic en | Para ver |
|---|---|
| `Qty on hand` | A cantidade en cada localización de inventario e despois as transaccións |
| `Qty owned` | Todas as transaccións do artigo, cun total acumulado |
| `Qty to deliver` | Que clientes están á espera |
| `Qty to invoice` | Que clientes teñen mercadorías que non facturaches |
| `Qty to receive` | Que provedores teñen entregas pendentes |
| `Qty awaiting invoice` | Que provedores aínda non che facturaron |
| `Qty reserved` | Os pedidos de venda |
| `Qty on order` | As ordes de compra |

## Reposición

Marca `Reorder point` nun artigo e introduce a `Qty desired`. Engade a columna `Qty to order` á lista. Ordena por ela e tes unha lista da compra que xa ten en conta as existencias que veñen de camiño e as que xa están prometidas.

## Por que funciona así

Paga a pena coñecer as razóns de tres decisións sobre como conta Manager.

### A un pedido ou a unha orde abóndalle unha das dúas cousas

Pode parecer que un pedido debería seguir aberto ata que estea facturado e tamén entregado. Manager sóltao despois da primeira das dúas cousas, por estas razóns:

- **Non todo o mundo usa os dous documentos.** Se marcas `Also acts as delivery note`, ou non controlas as entregas en absoluto, unha regra que agardase polas dúas deixaría todos os pedidos abertos para sempre.
- **Só un documento ten que estar vinculado ao pedido.** A segunda metade atópase por cliente e artigo, así que se conta aínda que ninguén escollese o pedido nela.
- **Non se perde nada.** A metade que aínda falta non se esquece, trasládase: a `Qty to deliver` ou a `Qty to invoice` nunha venda, a `Qty to receive` ou a `Qty awaiting invoice` nunha compra. Esas cifras permanecen ata que se introduce o segundo documento.

Así, un pedido responde a unha soa pregunta: hai nel algo sobre o que ninguén actuou aínda? O que aínda lle debes a un cliente, ou o que un cliente aínda che debe a ti, é unha pregunta sobre o cliente, e é aí onde Manager a responde.

### As facturas e as entregas cásanse por artigo, non unha a unha

Dez cadeiras do mesmo tipo son intercambiables. Se lle entregaches 10 a un cliente en tres viaxes e llas facturas dunha vez a fin de mes, non importa que liña da factura cobre que viaxe: 10 entregadas e 10 facturadas non deixan nada pendente.

Por iso unha factura de venda non ten que nomear as súas notas de entrega, e por iso facturar en bloque moitas entregas pequenas funciona sen pasos adicionais.

### Cada cliente e cada provedor cóntanse por separado

As mercadorías que lle debes a un cliente non quedan cubertas polas que lle entregaches a outro. Se as dúas se sumasen, 10 cadeiras aínda debidas a un cliente e 10 entregadas sen factura a outro aparecerían como nada que facer, cando hai dúas cousas que facer. O mesmo vale para os provedores.

## Unha «Cantidade dispoñible» (en existencia) negativa

Manager deixa que a `Qty on hand` baixe de cero e móstraa en vermello. Significa que, segundo o que introduciches, saíu máis do que entrou. Causas habituais: un recibo de mercadorías que non se introduciu, unha compra introducida despois da venda, ou unha factura de compra sen `Also acts as goods receipt`. Consulta [Problemas de inventario](/inventory/troubleshooting/).
