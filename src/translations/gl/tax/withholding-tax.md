---
title: "Retencións fiscais"
description: "Cando os clientes teñen que reter unha parte do que che deben e pagarlla ao Estado, ou cando ti tes que facer o mesmo cos provedores."
sourceHash: "342a3184fd9f"
---
Nalgúns países, quen paga unha factura ten que reter unha porcentaxe e ingresala na administración tributaria por conta do provedor. O provedor cobra menos diñeiro e recibe un certificado para deducir ese imposto como crédito fiscal.

Isto é distinto do imposto sobre as vendas, do IVE ou do GST, que se xestionan cos [códigos de imposto](/tax/tax-codes/). Se onde ti estás non existen as retencións, sáltate esta páxina.

Tamén é distinto do imposto que se desconta do salario dos empregados, que é unha dedución na [nómina](/payroll/payslips/).

Manager xestiona os dous sentidos.

| Sentido | Quen retén | Opción |
|---|---|---|
| A cobrar | Os teus clientes reteñen do que che pagan | `Withholding tax receivable` |
| A pagar | Ti reteñes do que lles pagas aos provedores | `Withholding tax payable` |

## Activalo

Vai a `Settings` → `Withholding tax` e marca unha ou as dúas. Cada unha engade a súa conta do balance de situación e unha caixa de verificación `Withholding tax` nas facturas.

As retencións só se rexistran nas facturas. Un recibo ou un pagamento non ten esa caixa de verificación, así que unha venda con retención ten que introducirse como factura de venda, aínda que se pague no momento.

## Cando os clientes che reteñen a ti

### Na factura

Nunha factura de venda, marca `Withholding tax` e introduce un valor en `Rate`, en tanto por cento, ou en `Amount`.

O valor de `Rate` aplícase ao total da factura, incluído o imposto sobre as vendas, o IVE ou o GST que leve. Se a túa norma é outra, por exemplo unha porcentaxe do importe antes de impostos, ou tipos distintos para liñas distintas, calcula ti a cifra e introdúcea en `Amount`.

O total da factura non cambia. A parte retida réstase do que che debe o cliente e pasa a un saldo separado, tamén por cliente: `Withholding tax receivable`.

::: example
Factura de 1,000. O cliente ten que reter o 10%.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar (cliente) | 900.00 | |
| Imposto retido a cobrar (cliente) | 100.00 | |
| Ventas | | 1,000.00 |

O cliente págache 900 e a factura queda pagada por completo.
:::

A pestana `Customers` ten unha columna `Withholding tax receivable` que amosa o que cada cliente reteu e aínda non certificou.

Unha [nota de crédito](/sales/credit-notes/) ten a mesma caixa de verificación `Withholding tax`. Úsaa cando aboes unha factura que tiña retención, para que tamén se reduza o importe retido.

### Cando chega o certificado

O cliente dáche un certificado que acredita que ingresou os 100 na administración tributaria.

O máis rápido é facelo desde a pestana `Customers`: fai clic na cifra do cliente na columna `Withholding tax receivable` e despois en `New Receipt`. O cliente xa vén posto. Introduce os campos `Date`, `Amount` e `Description`; neste último, por exemplo, o número do certificado.

Ou activa a pestana `Withholding Tax Receipts` con `Customize` e fai clic en `New Withholding Tax Receipt`. A pestana amosa todos os certificados que rexistraches.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Imposto de retención | 100.00 | |
| Imposto retido a cobrar (cliente) | | 100.00 |

`Withholding tax` é un activo: imposto xa pagado por conta túa, que podes compensar coa túa propia débeda tributaria. A conta aparece cando rexistras o teu primeiro recibo de retención.

### Cando usas o crédito na túa declaración

O crédito dedúcese na declaración, non en Manager. Despois, elimina o importe que deduciches cun [asento de diario](/accountants/journal-entries/) que aboe `Withholding tax`. Que conta cargar depende de de quen era o imposto que pagou:

| O imposto é | Cargar en |
|---|---|
| Un imposto da empresa, como o imposto de sociedades | A conta de gasto por impostos ou de pasivo por impostos que reduce |
| O imposto persoal sobre a renda do propietario, como nun autónomo ou nunha sociedade de persoas | A conta de capital do propietario, como retiradas |

| Conta | Cargo | Crédito |
|---|--:|--:|
| Gasto polo imposto sobre beneficios | 100.00 | |
| Imposto de retención | | 100.00 |

O teu contable dirache cal corresponde.

## Cando ti lles reteñes aos provedores

### Na factura de compra

Introduce a factura de compra polo seu custo completo, coas contas e os códigos de imposto habituais. Despois marca `Withholding tax` e introduce o tipo ou o importe. A retención non é un gasto teu: o gasto queda polo importe completo, e só baixa o que lle debes ao provedor.

::: example
Factura dun provedor de 2,000. Tes que reter o 5%.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Honorarios de consultoría | 2,000.00 | |
| Contas a pagar (provedor) | | 1,900.00 |
| Retención de impostos a pagar (provedor) | | 100.00 |

Págaslle 1,900 ao provedor.
:::

A pestana `Suppliers` ten unha columna `Withholding tax payable`.

### Ingresalo na administración tributaria

Na pestana `Suppliers`, fai clic na cifra do provedor na columna `Withholding tax payable` e despois en `New Payment`. O pagamento ábrese cunha liña para `Withholding tax payable`, co provedor e o importe pendente xa postos. Escolle a conta bancaria e garda.

Tamén podes partir de `Payments`: na liña, escolle a conta `Withholding tax payable` e despois o provedor.

| Conta | Cargo | Crédito |
|---|--:|--:|
| Retención de impostos a pagar (provedor) | 100.00 | |
| Efectivo e equivalentes de efectivo | | 100.00 |

Isto non cambia o que lle debes ao provedor. Págalle os 1,900 restantes como sempre.

Se tes que darlles un certificado aos provedores, ou relacionalos nunha declaración, a pantalla que hai detrás de cada cifra da columna `Withholding tax payable` amosa todos os importes retidos e pagados dese provedor.

## Cousas que tes que comprobar no teu país

Os tipos, que pagamentos están suxeitos, se a porcentaxe se aplica antes ou despois do imposto sobre as vendas e como son os certificados dependen do teu país. Pregúntalle ao teu contable ou á administración tributaria, e introduce un valor en `Amount` en vez de en `Rate` cando o cálculo non sexa unha simple porcentaxe da factura.
