---
title: "Notas de entrega"
description: "Rexistra a mercadoría que sae das túas instalacións por separado da súa facturación."
sourceHash: "e7ca13e9f2eb"
---
Unha nota de entrega enumera a mercadoría entregada a un cliente. Ten cantidades e non ten prezos. Acompaña a mercadoría, e o cliente asínaa.

En Manager, unha nota de entrega só cambia as cantidades en existencias. Nunca toca as túas contas.

## Preciso notas de entrega?

| A túa situación | Usar notas de entrega? |
|---|---|
| Vendes servizos | Non |
| A mercadoría sae cando facturas, ou case | Non. No seu lugar, marca `Also acts as delivery note` nas túas facturas |
| Envías antes ou despois de facturar e precisas saber o que queda por entregar | Si |
| Tes varios almacéns e precisas rexistrar de cal saíu a mercadoría | Si |

::: warning Se vendes artigos de inventario, escolle unha das dúas opcións
En Manager, unha factura con artigos de inventario non retira por si soa a mercadoría do teu andel. Rexistra que lle debes mercadoría ao cliente (`Qty to deliver`). A mercadoría sae de `Qty on hand` cando introduces unha nota de entrega ou cando a factura ten marcada a opción `Also acts as delivery note`.

Se non fas ningunha das dúas cousas, `Qty on hand` non baixa nunca. Se non queres notas de entrega, marca `Also acts as delivery note` en `Form Defaults` das facturas de venda para que estea activada en cada factura nova.
:::

## Crear unha nota de entrega

Activa `Delivery Notes`. O habitual é partir da factura ou do pedido de venda: ábreo e usa `Copy to` → `New Delivery Note`.

| Campo | Que indicar |
|---|---|
| `Delivery date` | Cando saíu a mercadoría |
| `Reference` | O número da nota de entrega |
| `From` | A localización de inventario da que saíu a mercadoría |
| `To` | O cliente |
| `Order number`, `Invoice number` | Vínculos co pedido de venda e coa factura de venda |
| `Delivery address` | Tómase da ficha do cliente |
| Liñas | `Item`, `Description`, `Qty` |

Cousas que convén saber sobre o formulario:

- `Delivery address` só se enche se o cliente ten un valor en `Delivery address` na súa ficha. Manager non recorre ao enderezo de facturación, así que escribe o enderezo se o campo está baleiro.
- Unha nota de entrega retira mercadoría dunha soa localización de inventario. Se a mercadoría sae de dúas localizacións, fan falta dúas notas de entrega.
- O vínculo co pedido de venda é o que lle permite a Manager liberar a `Qty reserved` do pedido e calcular o seu `Status`. `Copy to` enche os vínculos por ti. Se escribes unha nota de entrega desde cero, escolle ti mesmo o pedido e a factura.
- `Custom title` cambia o nome do documento, por exemplo a «Lista de embalaxe».
- Mercadoría que devolve o cliente: introduce unha nota de entrega cun valor negativo en `Qty` que acompañe a [nota de crédito](/sales/credit-notes/), a non ser que a nota de crédito teña marcada a opción `Also acts as delivery note`.

## Que efecto ten

Para cada artigo de inventario da nota:

- `Qty on hand` baixa.
- `Qty to deliver` baixa, se ao cliente xa se lle facturou a mercadoría.
- `Qty to invoice` sobe, se non. Volve baixar cando lla facturas.

`Qty owned` non cambia: a propiedade pasa ao cliente coa factura, non coa entrega. Isto explícase cun exemplo co que podes probar en [As cantidades que controla Manager](/inventory/quantities/).

## Ver o que queda por entregar

- Pestana `Customers`, columna `Qty to deliver`: fai clic nunha cifra para ver os artigos.
- Pestana `Inventory Items`, columna `Qty to deliver`: fai clic nunha cifra para ver os clientes.
- Pestana `Sales Orders`, columna `Qty reserved`: a mercadoría de pedidos que non se facturou nin se entregou.

## Ver o que queda por facturar

A mercadoría que entregaches antes de facturar é fácil de esquecer. Manager mantena á vista:

- Pestana `Customers`, columna `Qty to invoice`: fai clic nunha cifra para ver os artigos.
- Pestana `Inventory Items`, columna `Qty to invoice`: fai clic nunha cifra para ver os clientes.
