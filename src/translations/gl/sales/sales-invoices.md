---
title: "Facturas de venda"
description: "Crea unha factura, entende todas as opcións do formulario e interpreta os estados das facturas."
sourceHash: "dc61139d94e2"
---
Unha factura de venda dille a un cliente canto che debe e para cando. Nos teus libros fai dúas cousas na súa data de emisión: rexistra o ingreso e rexistra que o cliente che debe.

::: note Páganche no momento? Non precisas unha factura
Unha factura é para un cliente que paga máis adiante. Se o cliente paga no momento da venda, rexistra no seu lugar un recibo e escolle na súa liña a túa conta de vendas ou o artigo: consulta [Unha venda ao contado](/banking/receipts-and-payments/#a-cash-sale). A excepción é unha venda con retención fiscal, que ten que ser unha factura aínda que se pague no momento.
:::

Activa `Customers` e `Sales Invoices` con `Customize`.

## Crear unha factura

Abre `Sales Invoices` e fai clic en `New Sales Invoice`.

### A parte superior do formulario

| Campo | Que indicar |
|---|---|
| `Issue date` | A data da factura. O ingreso conta desde esta data |
| `Due date` | `Immediate`, `Net` un número de días despois da data de emisión, ou `By` unha data fixa |
| `Reference` | O número da factura. Marca `Automatic reference` e Manager usa o número seguinte ao máis alto xa utilizado. Só se len os díxitos das referencias existentes, así que evita prefixos como INV- coa numeración automática: consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | A quen lle facturas. Énchense as súas condicións de pagamento e o seu enderezo de facturación |
| `Sales Quote`, `Sales Order` | Vínculos opcionais co orzamento (en Manager, «Nota de venta») ou co pedido dos que procede esta factura. Aparecen despois de escoller un cliente |
| `Billing address` | Tómase do cliente. Podes cambialo para esta factura |
| `Exchange rate` | Só para clientes en moeda estranxeira |
| `Description` | Encabezamento opcional para toda a factura |

### As liñas

| Columna | Que indicar |
|---|---|
| `Item` | Un artigo de inventario, un artigo non inventariado ou un kit. Ao escoller un énchense a descrición, o prezo, a conta e o código de imposto |
| `Account` | A conta de ingresos da liña. Énchese se escolliches un artigo |
| `Description` | O que cobras |
| `Qty` | A cantidade |
| `Unit price` | O prezo dunha unidade |
| `Discount` | Aparece se activas a columna de desconto. Unha porcentaxe ou un importe |
| `Tax Code` | Aparece cando xa tes códigos de imposto |
| `Project`, `Division` | Aparecen se os usas |

Total da liña = `Qty` × `Unit price` − `Discount`. Fai clic en `Add line` para engadir máis.

Un desconto introducido na columna `Discount` non se contabiliza nunha conta propia. Fai a liña máis pequena, así que se rexistra menos ingreso, exactamente coma se escribises un prezo máis baixo. Se queres ver os descontos concedidos como unha cifra nas túas contas, engade no seu lugar unha liña á parte: escolle unha conta como «Descontos concedidos», describe o desconto e indícao como un valor negativo en `Unit price`.

Non precisas artigos. Nunha empresa sinxela, escribe unha descrición, escolle a túa conta de vendas e indica un prezo. Os artigos aforran escritura cando vendes as mesmas cousas unha e outra vez: consulta [Artigos non inventariados](#non-inventory-items) máis abaixo.

### As opcións

Debaixo das liñas hai unha lista de caixas de verificación. Cada unha activa unha función para esta factura.

| Opción | Que fai |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Amosa esas columnas |
| `Amounts are tax inclusive` | Os prezos que escribiches xa inclúen o imposto. Sen marcar, o imposto súmase ao prezo |
| `Rounding` | Arredonda o total da factura. A diferenza vai a `Rounding expense` |
| `Withholding tax` | Para clientes que teñen que reter impostos cando che pagan. Consulta [Retencións fiscais](/tax/withholding-tax/) |
| `Early payment discount` | Ofrece un desconto se se paga dentro dun número de días |
| `Late payment fees` | Cobra unha porcentaxe mensual se se paga tarde. Consulta [Recargas por atraso e descontos por pronto pagamento](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Nas facturas en moeda estranxeira, imprime tamén o total na túa propia moeda |
| `Custom title` | Substitúe a palabra «Factura» da parte superior, por exemplo por «Factura fiscal» |
| `Custom theme` | Usa un deseño distinto. Consulta [Temas e pés de páxina](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Non os inclúe na factura impresa |
| `Show item images`, `Show tax amount column` | Engádeos á factura impresa |
| `Also acts as delivery note` | Para facturas con artigos de inventario: a mercadoría sae das túas existencias con esta factura. Consulta [As cantidades que controla Manager](/inventory/quantities/) |
| `Footers` | Texto na parte inferior, como os datos bancarios |
| `Closed invoice` | Nas facturas existentes. Oculta a factura das listas nas que se escolle unha factura |

Fai clic en `Create`. Verás a factura rematada.

::: tip Defíneo unha soa vez
Se marcas as mesmas opcións en todas as facturas, defíneas como valores predeterminados. Na lista `Sales Invoices` fai clic en `Form Defaults`, enche o formulario tal como debe comezar unha factura nova e fai clic en `Update`. A numeración automática, as condicións de pagamento e os pés de páxina son os máis habituais. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).
:::

## Partir dun documento existente

Poucas veces precisas escribir unha factura desde cero.

| Punto de partida | Como |
|---|---|
| Unha factura anterior polo mesmo concepto | Ábrea e fai clic en `Clone` |
| Un orzamento, un pedido ou unha nota de entrega | Ábreo e usa `Copy to` → `New Sales Invoice`. Consulta [Orzamentos e pedidos](/sales/quotes-and-orders/) |
| Unha factura de compra de mercadoría que revendes | Ábrea e usa `Copy to` → `New Sales Invoice`. As liñas pasan cos teus prezos de venda. Escolle o cliente |
| Tempo e gastos facturables | Desde a columna `Uninvoiced` da pestana `Customers`. Consulta [Tempo e gastos facturables](/sales/billable-time/) |

::: tip Poñer ao día un prezo antigo
Unha factura clonada ou copiada leva os prezos do documento do que procede. Se desde entón cambiaches o prezo dun artigo, baleira o campo `Item` na liña e escolle outra vez o mesmo artigo. Manager enche o prezo actual do artigo, xunto coa súa descrición, cantidade e código de imposto habituais, así que compróbaos despois. Isto funciona en todos os formularios que teñen artigos.
:::

## Enviala

Desde a pantalla de visualización da factura:

- `Print` imprímea.
- `PDF` descárgaa.
- `Email` envíaa como PDF anexo, unha vez configurado o [correo electrónico](/customize/email/).

## Que efecto ten a factura nas túas contas

Unha factura de 1,000 máis un 10% de imposto:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar (o cliente) | 1,100.00 | |
| Ventas | | 1,000.00 |
| Impostos por pagar | | 100.00 |

Se as liñas conteñen artigos de inventario, o custo desa mercadoría pasa de `Inventory on hand` a `Inventory - cost` na mesma data. Consulta [Cálculo do custo do inventario](/inventory/costing/).

## Estados

A columna `Status` indícache en que situación está cada factura.

| Estado | Significado |
|---|---|
| `Coming due` | Sen pagar, e a data de vencemento aínda non pasou |
| `Overdue` | Sen pagar, e a data de vencemento xa pasou |
| `Paid in full` | Non queda nada por pagar |
| `Overpaid` | Recibiuse contra a factura máis ca o seu total |

`Balance due` amosa o que segue sen pagar. Fai clic nel para ver os pagamentos e os aboamentos aplicados á factura. `Days to Due Date` e `Days overdue` axúdanche a ordenar por urxencia.

O rexistro do pagamento explícase en [Cobrar](/sales/getting-paid/).

## Cambiar ou anular unha factura

- **Un erro, antes de que o cliente actuase a partir dela:** usa `Edit` na factura e corríxea.
- **O cliente xa a ten:** deixa a factura como está e emite unha [nota de crédito](/sales/credit-notes/), para que os teus rexistros e os seus amosen os mesmos documentos.
- **Creada por erro:** `Edit` e despois `Delete`. Unha factura cun pagamento aplicado non se pode borrar ata que se cambie o pagamento.

Se a factura ten data dentro dun período bloqueado, consulta [Data de bloqueo](/accountants/lock-date/).

## Artigos non inventariados

Se facturas os mesmos servizos unha e outra vez, créaos unha soa vez en `Settings` → `Non-inventory Items`. Cada un ten un nome, unha descrición predeterminada, un prezo de venda, unha conta de ingresos e un código de imposto. Ao escoller o artigo nunha liña énchense todos.

Un artigo non inventariado non ten cantidade en existencias nin custo. Para a mercadoría que tes en existencias, usa [artigos de inventario](/inventory/basics/).

## Facturas que se repiten

Para un cliente ao que lle facturas o mesmo importe cada mes, crea unha factura de venda recorrente en `Settings` → `Recurring Transactions`, ou abre unha factura existente e usa `Copy to` → `New Recurring Sales Invoice`. Consulta [Transaccións recorrentes](/customize/recurring-transactions/).

## Informes útiles

| Informe | Amosa |
|---|---|
| `Aged Receivables` | As facturas sen pagar por antigüidade |
| `Sales Invoice Totals by Customer` | A quen lle vendiches máis nun período |
| `Sales Invoice Totals by Item` | O que máis vendiches |
| `Sales Invoice Totals by Custom Field` | As vendas agrupadas por un campo propio, como o vendedor |

Os tres informes de totais só contan facturas de venda. Unha venda rexistrada como un recibo sen factura non está neles, así que os seus totais poden ser inferiores aos das túas contas de vendas.

`Sales Invoice Totals by Custom Field` pode agrupar por un campo personalizado da factura, da liña da factura, do cliente, do artigo de inventario ou do artigo non inventariado. Iso cobre a maioría das preguntas: vendas por vendedor (un campo da factura), por país (un campo do cliente), por marca (un campo do artigo). As vendas nas que o campo está baleiro quedan fóra do informe. Consulta [Campos personalizados](/customize/custom-fields/).
