---
title: "Orzamentos e pedidos de venda"
navTitle: "Orzamentos e pedidos"
description: "Envía un orzamento, convérteo nun pedido e despois nunha factura. Para que serve cada documento e que significa o seu estado."
sourceHash: "543675053929"
---
Os orzamentos e os pedidos van antes da factura. Ningún dos dous afecta ás túas contas: rexistran intencións, non vendas.

| Documento | Di | Afecta ás contas | Afecta ás cantidades en existencias |
|---|---|---|---|
| Orzamento (en Manager, «Nota de venta») | «Isto é o que custaría» | Non | Non |
| Pedido de venda | «O cliente aceptou comprar» | Non | Reserva existencias |
| Factura de venda | «O cliente débenos» | Si | Si |
| Nota de entrega | «A mercadoría entregouse» | Non | Si |

Usa só os que precises. Moitas empresas van directamente á factura.

## A cadea

Cada documento pódese converter no seguinte con `Copy to` na súa pantalla de visualización. Manager copia o cliente e as liñas, e vincula o documento novo co anterior.

1. Crea un orzamento. Envíao.
2. O cliente acepta: abre o orzamento, `Copy to` → `New Sales Order`.
3. Xa podes facturar: abre o pedido, `Copy to` → `New Sales Invoice`.
4. Envías a mercadoría: abre a factura ou o pedido, `Copy to` → `New Delivery Note`.

As datas e os números de referencia non se copian, así que cada documento ten os seus. Tamén podes saltar pasos: un orzamento pódese copiar directamente a unha factura.

## Orzamentos

Activa `Sales Quotes`. Fai clic en `New Sales Quote`.

O formulario é coma o dunha factura, con estas diferenzas:

| Campo | Significado |
|---|---|
| `Valid for` … `Days` | Canto tempo se mantén a oferta. Despois, o orzamento aparece como caducado |
| `Cancelled` | Márcao para sinalar un orzamento que o cliente rexeitou ou que ti retiraches |
| `Hide total amount` | Para orzamentos que enumeran prezos por unidade sen un total xeral |

Usos que van máis alá dunha simple oferta de prezo:

- **Un orzamento para alguén que aínda non é cliente.** Deixa `Customer` baleiro e escribe o nome e o enderezo en `Billing address`. Imprímense no lugar habitual. Se o orzamento acaba nunha venda, crea o cliente nese momento. Mentres non o fagas, o nome non se traslada cando copias o orzamento a un pedido ou a unha factura.
- **Varias opcións para escoller.** Pon cada opción na súa propia liña e marca `Hide total amount`, para que o orzamento non sume alternativas das que o cliente só vai escoller unha.
- **Unha factura pro forma, unha proposta ou unha lista de prezos.** Marca `Custom title` e escribe o nome que debe levar o documento.
- **Prezos actualizados para un pedido que se repite.** Abre a factura anterior e usa `Copy to` → `New Sales Quote`.

### Estado do orzamento

O estado calcúlao Manager. Non o defines ti.

| Estado | Cando |
|---|---|
| `Active` | O orzamento está aberto e dentro do seu prazo de validez |
| `Accepted` | Creouse a partir del un pedido de venda ou unha factura de venda |
| `Expired` | O prazo de validez pasou sen pedido nin factura |
| `Cancelled` | Marcaches `Cancelled` |

Un orzamento só pasa a `Accepted` a través do seu vínculo cun pedido ou cunha factura. `Copy to` crea o vínculo. Se escribes ti mesmo o pedido ou a factura, escolle o orzamento no seu campo `Sales Quote`.

Os orzamentos en `Active` e `Expired` son os que están á espera dunha decisión. Mantén a lista fiel á realidade: cando un cliente di que non, marca `Cancelled` en vez de borrar o orzamento, e así conservas o rexistro do que ofreciches.

## Pedidos de venda

Activa `Sales Orders`. Fai clic en `New Sales Order` ou copia desde un orzamento.

Un pedido de venda rexistra que o cliente se comprometeu. É especialmente útil cando pasa un tempo entre o pedido e a factura: mercadoría que hai que fabricar ou comprar, ou entregas por fases.

### Columnas dos pedidos

| Columna | Significado |
|---|---|
| `Order Amount` | O valor do pedido |
| `Invoice Amount` | O total das facturas vinculadas a el |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ou `Invoiced` |
| `Qty reserved` | Para artigos de inventario: o que aínda non se facturou nin se entregou |
| `Status` | `Pending`, `Completed` ou `Cancelled` |

`Status` indícache se o pedido aínda necesita atención:

- `Pending` mentres algún artigo de inventario do pedido non estea nin facturado nin entregado.
- `Completed` cando todos os artigos de inventario do pedido estean facturados ou entregados, o que ocorra primeiro.
- `Cancelled` se marcaches `Cancelled`.

Abonda con calquera das dúas cousas, porque a partir de aí Manager controla a mercadoría para o cliente, non para o pedido. A mercadoría facturada pero aínda non entregada aparece en `Qty to deliver`. A mercadoría entregada pero aínda non facturada aparece en `Qty to invoice`. As dúas son columnas das pestanas `Customers` e `Inventory Items`. Así que un pedido en `Completed` aínda pode ter unha entrega ou unha factura por chegar, e é aí onde hai que buscala. Para as razóns disto, consulta [Por que funciona así](/inventory/quantities/#why-it-works-this-way).

Un pedido sen artigos de inventario está en `Completed` cando as súas facturas vinculadas suman o valor de `Order Amount`. Se un pedido ten artigos de inventario e tamén outras liñas, `Status` segue só os artigos de inventario, así que comproba tamén `Invoice Status`.

Os estados do pedido non din nada sobre o pagamento: iso contrólase na factura.

Marca `Cancelled` nun pedido que non vaia seguir adiante.

### Pedidos e existencias

Un pedido de venda con artigos de inventario resérvaos. `Qty reserved` do artigo sobe e `Qty available` (a cantidade que aínda podes vender) baixa, de xeito que podes ver que as existencias do andel xa están comprometidas. Cando facturas ou entregas contra o pedido, a reserva libérase, e a mercadoría pasa a `Qty to deliver` ou a `Qty to invoice`. Consulta [As cantidades que controla Manager](/inventory/quantities/).

### Facturar parte dun pedido

Copia o pedido a unha factura e elimina ou reduce as liñas que aínda non vas facturar. O pedido amosa `Partially Invoiced`. Repite máis tarde co resto. Cada factura ten que conservar o seu vínculo co pedido: o campo `Sales Order` da factura.

`Invoice Status` compara importes, non liñas. O pedido está en `Invoiced` cando as súas facturas vinculadas suman polo menos o valor de `Order Amount`. Se acabas facturando menos do que dicía o pedido, por exemplo tras un cambio de prezo, o pedido segue en `Partially Invoiced` ata que o edites para que coincida. Unha factura escrita desde cero e non vinculada ao pedido non se conta en absoluto.

### Entregar por fases

Copia o pedido a unha nota de entrega polo que envías agora. Máis tarde copia cada nota de entrega a unha factura, ou factura o pedido enteiro ao final. Ata entón, o que entregaches aparece na `Qty to invoice` do cliente.

## Consellos

- Dálles aos orzamentos, aos pedidos e ás facturas series de numeración propias. Activa `Automatic reference` en `Form Defaults` en cada pestana.
- Un orzamento que queres revisar: usa `Clone`, cambia a copia e marca `Cancelled` no orixinal.
- Os orzamentos e os pedidos poden ser recorrentes. Consulta [Transaccións recorrentes](/customize/recurring-transactions/).
