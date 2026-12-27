---
title: "Orzamentos de compra, ordes de compra e recibos de mercadorías"
navTitle: "Ordes e recibos de mercadorías"
description: "Pídelles prezos aos provedores, fai pedidos e rexistra a chegada das mercadorías por separado da factura."
sourceHash: "5aa6aea78fda"
---
Estes tres documentos rodean a factura de compra. Ningún deles afecta ás túas contas.

| Documento | Que di | Afecta ás contas | Afecta ás cantidades en existencias |
|---|---|---|---|
| Orzamento de compra | «Canto custaría isto?» ou «Isto é o que ofreceu o provedor» | Non | Non |
| Orde de compra | «Pedimos isto» | Non | `Qty on order` |
| Factura de compra | «Debémoslle ao provedor» | Si | Si |
| Recibo de mercadorías | «As mercadorías chegaron» | Non | Si |

Usa só o que necesites. Unha empresa que compra no mostrador non necesita ningún.

## A cadea

Cada un pódese copiar ao seguinte con `Copy to`:

1. Orzamento de compra → `New Purchase Order`
2. Orde de compra → `New Goods Receipt` cando chegan as mercadorías
3. Orde de compra → `New Purchase Invoice` cando chega a factura

O documento novo queda ligado a aquel do que procede.

`Copy to` tamén permite pasar das vendas ás compras. Se só compras as mercadorías cando un cliente xa as pediu, abre o orzamento de venda, o pedido de venda ou a factura de venda e usa `Copy to` → `New Purchase Order`. As liñas cópianse e ti escolles o provedor. Cando as liñas son de varios provedores, copia unha vez para cada un e elimina as liñas que non correspondan.

## Orzamentos de compra

Activa `Purchase Quotes`. Úsaos para rexistrar as ofertas dos provedores ou para enviar unha solicitude.

Marca `Request for quotation` para xerar un documento que enumera o que queres sen prezos, para enviárllelo aos provedores.

Cando o provedor responda, ou ben editas a solicitude, desmarcas `Request for quotation` e enches os seus prezos, ou ben deixas a solicitude como está e introduces a súa oferta como un segundo orzamento de compra. Da segunda maneira queda constancia das dúas cousas.

| Estado | Cando |
|---|---|
| `Active` | Aberto |
| `Accepted` | Creouse a partir del unha orde de compra ou unha factura de compra |
| `Cancelled` | Marcaches `Cancelled` |

## Ordes de compra

Activa `Purchase Orders`. Fai clic en `New Purchase Order`, introduce o provedor e as liñas, e envíalla ao provedor con `Email`, `PDF` ou `Print`.

| Columna | Significado |
|---|---|
| `Order Amount` | O valor da orde |
| `Invoice Amount` | O total das facturas de compra ligadas a ela |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ou `Invoiced` |
| `Qty on order` | Para artigos do inventario: o que aínda non se facturou nin se recibiu |
| `Status` | `Pending`, `Completed` ou `Cancelled` |

Unha orde de compra de artigos do inventario aumenta `Qty on order` para eses artigos, o que che indica que hai existencias de camiño antes de que volvas pedir por erro.

`Status` indícache se a orde aínda necesita atención:

- `Pending` mentres algún artigo do inventario da orde non estea nin facturado nin recibido.
- `Completed` cando todos os artigos do inventario da orde estean facturados ou recibidos, o que ocorra primeiro.
- `Cancelled` se marcaches `Cancelled`.

Abonda con calquera das dúas cousas, porque a partir de aí Manager controla as mercadorías para o provedor, non para a orde. As mercadorías facturadas pero aínda non recibidas aparecen en `Qty to receive`. As mercadorías recibidas pero aínda non facturadas aparecen en `Qty awaiting invoice`. As dúas son columnas das pestanas `Suppliers` e `Inventory Items`. Así que unha orde en `Completed` aínda pode ter mercadorías ou unha factura por chegar, e é aí onde hai que buscalas. Para as razóns disto, consulta [Por que funciona así](/inventory/quantities/#why-it-works-this-way).

Unha orde sen artigos do inventario está en `Completed` cando as súas facturas ligadas suman o valor de `Order Amount`. Se unha orde ten artigos do inventario e tamén outras liñas, `Status` segue só os artigos do inventario, así que comproba tamén `Invoice Status`.

As liñas das ordes de compra poden levar un `Project`. A pestana [Proxectos](/accountants/divisions-and-projects/) mostra as ordes de compra non facturadas como custos comprometidos.

Marca `Cancelled` nunha orde que non se vaia servir.

## Recibos de mercadorías

Un recibo de mercadorías rexistra que as mercadorías chegaron fisicamente. Ten cantidades e non ten prezos.

### Necesito recibos de mercadorías?

| A túa situación | Usar recibos de mercadorías? |
|---|---|
| Non tes existencias | Non |
| As mercadorías e a factura chegan xuntas, ou case | Non. Marca `Also acts as goods receipt` nas facturas de compra |
| As mercadorías chegan antes ou despois da factura, e necesitas saber o que non chegou | Si |
| Tes varias localizacións e necesitas rexistrar a onde foron as mercadorías | Si |

::: warning Se compras artigos do inventario, escolle unha das dúas opcións
Unha factura de compra de artigos do inventario fai que as mercadorías sexan túas en Manager, pero non as pon no teu andel. Esperan en `Qty to receive` ata que se introduce un recibo de mercadorías, ou ata que a factura ten marcado `Also acts as goods receipt`.

Se non queres recibos de mercadorías, marca `Also acts as goods receipt` en `Form Defaults` para as facturas de compra.
:::

### Crear un recibo de mercadorías

Activa `Goods Receipts`. Copia desde a orde de compra ou desde a factura, ou fai clic en `New Goods Receipt`.

| Campo | Que introducir |
|---|---|
| `Date` | Cando chegaron as mercadorías |
| `Reference` | O teu número, ou o número do albará de entrega do provedor |
| `From` | O provedor |
| `To` | A localización do inventario na que entraron as mercadorías |
| Ligazóns á orde e á factura | A orde de compra e a factura de compra |
| Liñas | `Item`, `Qty` |

Aumenta `Qty on hand`. Se o provedor xa facturou as mercadorías, reduce `Qty to receive`. Se non, aumenta `Qty awaiting invoice`, que volve baixar cando introduces a factura de compra. Consulta [As cantidades que controla Manager](/inventory/quantities/).

## Entregas incompletas

O provedor envía 80 das 100 unidades pedidas.

1. Recibo de mercadorías por 80. `Qty on hand` sobe en 80, e `Qty awaiting invoice` mostra 80 ata que se introduza a factura.
2. Se factura as 100, `Qty to receive` mostra 20 ata que chegue o resto.
3. Se factura só 80, a orde mostra `Partially Invoiced` e `Qty on order` mostra 20.
