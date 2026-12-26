---
title: "O imposto nas transaccións"
description: "Como poñer un código de imposto nunha liña, importes con impostos incluídos e sen impostos, e en que se diferencia a caixa de verificación dun documento a outro."
sourceHash: "faf4d62d41a2"
---
En canto tes polo menos un [código de imposto](/tax/tax-codes/), nas liñas das túas transaccións aparece unha columna `Tax Code`. Escolle un código nunha liña e Manager calcula o imposto desa liña.

## Con impostos incluídos ou sen impostos

Un prezo pode darse **antes** de impostos («100 máis impostos») ou **con** impostos incluídos («110 con impostos incluídos»). Ti dislle a Manager que clase de número estás escribindo.

<div data-widget="tax"></div>

O cálculo, para un importe de 110 ao 10%:

| Escribes | Significado | Imposto | Neto | Total |
|---|---|--:|--:|--:|
| 110, sen impostos | 110 antes de impostos | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, con impostos incluídos | 110 con impostos incluídos | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

O imposto calcúlase e redondéase en cada liña.

## A caixa de verificación é distinta en documentos distintos

Isto confunde a moita xente.

| Documento | Os importes considéranse | Para cambialo, marca |
|---|---|---|
| Orzamentos, pedidos e facturas de venda; notas de crédito | **Sen** impostos | `Amounts are tax inclusive` |
| Orzamentos, pedidos e facturas de compra; notas de débito | **Sen** impostos | `Amounts are tax inclusive` |
| Reclamacións de gastos | **Sen** impostos | `Amounts are tax inclusive` |
| Recibos e pagamentos | **Con** impostos incluídos | `Amounts are tax exclusive` |
| Asentos de diario | **Con** impostos incluídos, sempre | – |

A razón: unha factura adoita construírse a partir de prezos antes de impostos. Un recibo ou un pagamento parte do importe que realmente se moveu no banco, que inclúe o imposto.

Se sempre traballas dunha mesma maneira, define a caixa de verificación en `Form Defaults` para esa pestana.

::: warning Os prezos dos artigos non se converten
Un prezo de venda ou de compra gardado nun artigo de inventario ou non inventariado ponse tal como está. Marcar ou desmarcar a caixa de verificación non o recalcula. Decide se os prezos dos teus artigos inclúen o imposto e pon a caixa de verificación de acordo con iso.
:::

## Que se contabiliza

O importe neto vai á conta da liña. O imposto vai á conta do código de imposto, normalmente `Tax payable`.

Unha venda de 100 máis un 10% de imposto:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar | 110.00 | |
| Ventas | | 100.00 |
| Impostos por pagar | | 10.00 |

Unha compra de 100 máis un 10% de imposto:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Reparacións | 100.00 | |
| Impostos por pagar | 10.00 | |
| Contas a pagar | | 110.00 |

Despois das dúas, `Tax payable` queda a cero: recadaches 10 e pagaches 10.

## Liñas nas que non debes usar un código de imposto

- **Pagar unha factura.** Unha liña dun recibo ou dun pagamento a `Accounts receivable` ou `Accounts payable` non leva código de imposto. O imposto xa se tratou na factura.
- **Diñeiro que non é unha venda nin unha compra:** transferencias, préstamos, diñeiro do propietario, salarios.
- **Pagarlle á administración tributaria.** Iso é un pagamento a `Tax payable` sen código de imposto.
- **Compras nas que non podes deducir o imposto.** Introduce o importe completo sen código de imposto, para que o imposto pase a formar parte do custo.

## Gastos en parte privados

Cando unha parte dunha compra é para uso privado do propietario, o imposto desa parte normalmente non se pode deducir. Divide a compra en dúas liñas: a parte da empresa, co código de imposto, e a parte privada, co seu imposto incluído, sen código de imposto e contabilizada a cargo do propietario.

::: example Combustible por 110 cun 10% de imposto incluído, a metade privado
Introducido nun pagamento, onde os importes inclúen o imposto:

| Liña | Conta | Importe | Código de imposto |
|---|---|--:|---|
| Parte da empresa | Costos dos vehículos de motor | 55.00 | GST 10% |
| Parte privada | A conta de capital do propietario, como retiradas | 55.00 | Ningún |

| Conta | Cargo | Crédito |
|---|--:|--:|
| Costos dos vehículos de motor | 50.00 | |
| Impostos por pagar | 5.00 | |
| Contas de capital (propietario) | 55.00 | |
| Efectivo e equivalentes de efectivo | | 110.00 |

Só se deducen 5 dos 10 de imposto, e os informes de impostos amosan unha compra de 50.
:::

A mesma división funciona nunha factura de compra ou nunha reclamación de gastos. Pregúntalle ao teu contable que parte se admite.

## O imposto nos asentos de diario

Se unha liña dun asento de diario (que Manager chama «Entrada do xornal») debe aparecer nos informes de impostos, ponlle un código de imposto. O importe considérase con impostos incluídos, e Manager separa o imposto. Usa `For tax purposes, this is` para indicar se conta como venda ou como compra.

## Tipos distintos nun mesmo documento

Cada liña ten o seu propio código de imposto, así que unha mesma factura pode mesturar liñas ao tipo xeral, ao tipo reducido e ao tipo cero.

## A columna do imposto nos documentos impresos

Marca `Show tax amount column` nun documento para imprimir o imposto de cada liña. Os totais de cada código de imposto imprímense ao pé.

## O imposto polo criterio de caixa

Se declaras o imposto cando cobras, non cando facturas, introduces todo igual ca sempre. Escolle `Cash basis` como `Accounting method` nos informes de impostos. Consulta [Informes de impostos](/tax/tax-reports/).
