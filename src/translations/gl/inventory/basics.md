---
title: "Conceptos básicos do inventario"
description: "Que é un artigo de inventario, como se crea e que ocorre cando o compras e o vendes."
sourceHash: "8b1343ea0c40"
---
Un artigo de inventario é algo físico que compras ou fabricas, gardas e vendes. Manager controla dúas cousas de cada un: **cantas unidades** tes e **canto che custaron**.

Usa artigos de inventario cando necesites coñecer as cantidades ou o beneficio de cada produto. Se só vendes servizos, ou se compras mercadorías e as consomes de inmediato, non che fan falta. Para os servizos e as tarifas que facturas repetidamente, usa artigos non inventariados: consulta [Facturas de venda](/sales/sales-invoices/).

## A idea nun parágrafo

Comprar existencias non é un gasto. É cambiar diñeiro por mercadorías, e as mercadorías quedan no teu balance de situación, en `Inventory on hand`. Cando vendes un artigo ocorren dúas cousas: o prezo de venda é un ingreso (`Inventory - sales`) e o custo dese artigo pasa de `Inventory on hand` a un gasto (`Inventory - cost`). A diferenza é o teu beneficio bruto na venda.

## Crea un artigo

Activa `Inventory Items` con `Customize`. Abre a pestana e fai clic en `New Inventory Item`.

| Campo | Para que serve |
|---|---|
| `Item code` | Opcional. Un código de existencias ou SKU. Móstrase como «código - nome». Non uses números de serie: cada unidade converteríase nun artigo distinto |
| `Item name` | Como se chama o artigo nos documentos |
| `Unit Name` | Opcional: unidade, caixa, kg, metro. Imprímese despois das cantidades. Un artigo ten unha soa unidade, así que cómprao, véndeo e cóntao nesa unidade |
| `Valuation method` | Unha etiqueta que rexistra o método que usas. Consulta [Cálculo do custo do inventario](/inventory/costing/) para ver como calcula Manager o custo |
| `Division` | Se usas divisións |
| `Control account` | Se creaches contas de control personalizadas para o inventario |
| `Reorder point` | Marca esta opción para fixar a `Qty desired`: o nivel que queres manter. Manager dirache entón cantas unidades tes que pedir |
| `Custom income account` | Marca esta opción para levar as vendas deste artigo a unha conta distinta de `Inventory - sales` |
| `Custom expense account` | Marca esta opción para levar o seu custo das vendas a unha conta distinta de `Inventory - cost` |
| `Autofill` → `Line description` | O texto que se pon nunha liña cando se escolle o artigo |
| `Autofill` → `Purchases` → `Unit price` | O teu prezo de compra habitual |
| `Autofill` → `Sales` → `Unit price` | O teu prezo de venda habitual |
| `Autofill` → `Tax Code` | O código de imposto que se pon na liña |
| `Hide item name on printed documents` | Imprime só o código |
| `Inactive` | Oculta un artigo que xa non vendes |

Se máis adiante cambias os prezos ou o texto de completado automático dun artigo, o cambio só afecta aos documentos novos. Os documentos que xa introduciches conservan as súas cifras.

Un artigo novo non ten cantidade. Para as existencias que xa tes, introduce un saldo inicial: consulta [Saldos iniciais](/accountants/starting-balances/).

Cando engades o teu primeiro artigo, aparecen catro contas no teu plan de contas:

| Conta | Tipo | Que recolle |
|---|---|---|
| `Inventory on hand` | Activo | O custo das existencias que son túas |
| `Inventory - sales` | Ingreso | As vendas de artigos de inventario |
| `Inventory - cost` | Gasto | O custo dos artigos que vendiches |
| `Negative inventory clearing` | Activo | Normalmente baleira. Consulta [Problemas de inventario](/inventory/troubleshooting/) |

## Compra existencias

Escolle o artigo na liña dunha factura de compra (ou dun pagamento, se pagas no momento). Introduce a cantidade e o prezo que pagaches.

Unha compra de 10 unidades a 5.00:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Inventario | 50.00 | |
| Contas a pagar | | 50.00 |

Aínda non hai ningún gasto.

## Vende existencias

Escolle o artigo na liña dunha factura de venda (ou dun recibo, se é unha venda ao contado). Introduce a cantidade e o prezo de venda.

Unha venda de 4 unidades a 12.00, que custaron 5.00 cada unha:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar | 48.00 | |
| Inventario - vendas | | 48.00 |
| Inventario - custo | 20.00 | |
| Inventario | | 20.00 |

Beneficio bruto: 28.00. O segundo par de liñas nunca o escribes ti. Engádeo Manager, usando o custo unitario do artigo na data da venda.

::: warning Dúas cousas que tes que facer para que isto funcione
**1. Dille a Manager cando chegan e cando saen fisicamente as mercadorías.** Unha factura cambia quen é o dono das mercadorías. Non as pon nin as quita do teu andel, salvo que marques `Also acts as goods receipt` (facturas de compra) ou `Also acts as delivery note` (facturas de venda), ou que introduzas recibos de mercadorías e notas de entrega por separado. Consulta [As cantidades que controla Manager](/inventory/quantities/).

**2. Mantén ao día os custos unitarios.** O custo dunha venda sae do custo unitario do artigo, e os custos unitarios actualízanse cando executas `Inventory Cost Correction`. Se un artigo non ten custo unitario, as súas vendas rexístranse cun custo de cero. Consulta [Cálculo do custo do inventario](/inventory/costing/).
:::

## Devolucións e cambios

As mercadorías que che devolve un cliente ao que lle facturaches rexístranse cunha [nota de crédito](/sales/credit-notes/). As mercadorías que lle devolves a un provedor que che facturou rexístranse cunha [nota de débito](/purchases/debit-notes/).

Cando non hai factura polo medio, porque as mercadorías se pagaron no momento, podes rexistrar un cambio nun só documento. Dálle a cada artigo a súa propia liña e introduce unha cantidade **negativa** para o artigo que se devolve.

| Quen | Documento | Cantidade positiva | Cantidade negativa |
|---|---|---|---|
| Un cliente cambia un artigo | Recibo | O artigo que leva o cliente | O artigo que trae de volta o cliente |
| Ti cambias un artigo cun provedor | Pagamento | O artigo que recibes | O artigo que devolves |

No artigo devolto usa o mesmo prezo e o mesmo código de imposto que na venda ou na compra orixinal. O total é a diferenza de prezo. Un total negativo significa que o diñeiro vai no sentido contrario: nun recibo, estaslle a devolver diñeiro ao cliente.

::: example
Un cliente que pagou 195 en efectivo por unha lámpada tráea de volta e leva no seu lugar un kit de lámpada que custa 87. Introduce un recibo con dúas liñas: kit de lámpada, cantidade 1, prezo 87, e lámpada, cantidade −1, prezo 195. O total é −108, o importe que lle devolves. As lámpadas aumentan nunha unidade e os kits de lámpada diminúen nunha.
:::

Usa un recibo para un cliente e un pagamento para un provedor, non ao revés. Un recibo trata as súas liñas como vendas, de modo que o artigo devolto anula o ingreso e o custo das vendas. Un pagamento trata as súas liñas como compras, de modo que o artigo devolto sae de `Inventory on hand` ao prezo que introduzas.

## Le a pestana «Artigos de inventario»

A lista comeza con estas columnas:

| Columna | Significado |
|---|---|
| `Item name` | |
| `Qty owned` | Cantas unidades son túas |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | O que che custaron as existencias que son túas. O total desta columna é o teu `Inventory on hand` |

Hai moitas máis columnas de cantidade. Engádeas con `Edit columns`. Todas se explican en [As cantidades que controla Manager](/inventory/quantities/).

Fai clic en calquera cifra para ver as transaccións que hai detrás dela.

## Unha configuración sinxela que funciona

Para unha tenda pequena ou un comerciante que non necesita notas de entrega nin recibos de mercadorías:

1. Activa `Inventory Items`, `Suppliers`, `Purchase Invoices` e, se vendes a crédito, `Customers` e `Sales Invoices`.
2. En `Form Defaults` das facturas de compra marca `Also acts as goods receipt`. En `Form Defaults` das facturas de venda marca `Also acts as delivery note`.
3. Crea os teus artigos cos seus prezos de venda.
4. Introduce as compras e as vendas a medida que se producen.
5. Unha vez ao mes, ou antes de mirar o beneficio, executa `Inventory Cost Correction`.
6. Conta as túas existencias de cando en vez e dá de baixa a diferenza. Consulta [Localizacións, transferencias e baixas](/inventory/locations-and-write-offs/).

## Informes

| Informe | Que mostra |
|---|---|
| `Inventory Value Summary` | Para cada artigo ao longo dun período: valor inicial, compras, produción, axustes, custo das vendas, valor final |
| `Inventory Quantity Summary` | O mesmo en unidades |
| `Inventory Profit Margin` | Vendas, custo das vendas, beneficio e marxe de cada artigo |
| `Inventory Price List` | Os teus prezos de venda |
| `Inventory Quantity by Location` | A cantidade en existencia en cada localización |
