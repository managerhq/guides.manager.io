---
title: "Contas integradas"
description: "Referencia: todas as contas que Manager crea por si mesmo, onde se sitúan, que fai que aparezan e para que serven."
sourceHash: "1efad2ad0ded"
---
Manager engade contas ao teu [plan de contas](/accountants/chart-of-accounts/) a medida que comezas a usar as funcións. Podes cambiarlles o nome, asignarlles un código e movelas a outro grupo. Non podes eliminalas mentres estea en uso a función que as necesita. Desaparecen cando esa función deixa de usarse.

## Balance de situación: activo

| Conta | Aparece cando | Recolle |
|---|---|---|
| `Cash & cash equivalents` | Engades unha conta bancaria ou de efectivo | O total de todas as contas bancarias e de efectivo |
| `Accounts receivable` | Engades un cliente | O que che deben os clientes |
| `Inventory on hand` | Engades un artigo de inventario | O custo das existencias que son túas |
| `Negative inventory clearing` | Engades un artigo de inventario | O custo asociado a artigos cuxa cantidade en propiedade é cero ou negativa. Normalmente está baleira |
| `Fixed assets, at cost` | Engades un activo fixo | O que pagaches polos activos fixos |
| `Fixed assets, accumulated depreciation` | Engades un activo fixo | A depreciación cargada ata a data (un importe negativo) |
| `Intangible assets, at cost` | Engades un activo intanxible | O que pagaches polos activos intanxibles |
| `Intangible assets, accumulated amortization` | Engades un activo intanxible | A amortización cargada ata a data |
| `Investments` | Engades un investimento | Os investimentos a valor de mercado |
| `Special Accounts` | Engades unha conta especial | O total das contas especiais da conta de control predeterminada |
| `Billable time` | Rexistras tempo facturable | O traballo feito e aínda non facturado |
| `Billable expenses` | Activas os gastos facturables | Os custos que se van repercutir aos clientes |
| `Withholding tax receivable` | Actívala en `Settings` → `Withholding tax` | O imposto que retiveron os clientes, á espera dos certificados |
| `Withholding tax` | Rexistras un recibo de retención | O imposto retido e certificado que podes deducir |

## Balance de situación: pasivo

| Conta | Aparece cando | Recolle |
|---|---|---|
| `Accounts payable` | Engades un provedor | O que lles debes aos provedores |
| `Tax payable` | Engades un código de imposto cun tipo, na conta predeterminada | O imposto cobrado menos o imposto pagado: o que lle debes á administración tributaria |
| `Employee clearing account` | Engades un empregado | O que lles debes aos empregados, ou o que eles che deben a ti |
| `Expense claims` | Engades un pagador de reclamacións de gastos | O que lles debes ás persoas que pagaron custos da empresa |
| `Withholding tax payable` | Actívala en `Settings` → `Withholding tax` | O imposto que lles retiveches aos provedores e que lle debes á administración tributaria |
| `Interdivisional loan` | Engades unha división | O que as divisións se deben entre si. Para a empresa no seu conxunto suma cero |

## Balance de situación: patrimonio neto

| Conta | Aparece cando | Recolle |
|---|---|---|
| `Retained earnings` | Sempre | Todas as perdas e ganancias ata a data, máis as contrapartidas dos saldos iniciais e os apuntamentos directos |
| `Capital Accounts` | Engades unha conta de capital | As participacións dos propietarios |
| `Inter Account Transfers` | Engades unha conta bancaria ou de efectivo | Unha conta de compensación para as transferencias rexistradas como pagamentos e recibos separados. Debería estar a cero |
| `Suspense` | Sempre, pero só se mostra cando ten saldo | Os importes que Manager non puido situar. Debería estar a cero |

## Perdas e ganancias: ingresos

| Conta | Aparece cando | Recolle |
|---|---|---|
| `Inventory - sales` | Engades un artigo de inventario | As vendas de artigos de inventario |
| `Billable time - invoiced` | Rexistras tempo facturable | O tempo facturado |
| `Billable time - movement` | Rexistras tempo facturable | O tempo rexistrado menos o tempo facturado ou dado de baixa |
| `Billable expenses - invoiced` | Activas os gastos facturables | Os gastos repercutidos |
| `Late payment fees` | Rexistras unha recarga por pagamento atrasado | As taxas cobradas aos clientes |
| `Investment gains (losses)` | Engades un investimento | A variación do valor de mercado dos investimentos |

## Perdas e ganancias: gastos

| Conta | Aparece cando | Recolle |
|---|---|---|
| `Inventory - cost` | Engades un artigo de inventario | O custo dos artigos de inventario vendidos |
| Baixas de inventario | Rexistras unha baixa de inventario | O custo das existencias dadas de baixa |
| `Billable expenses - cost` | Activas os gastos facturables | O custo dos gastos repercutidos |
| `Fixed assets - depreciation` | Engades un activo fixo | A depreciación do período |
| `Fixed assets - loss on disposal` | Dás de baixa un activo fixo | O valor contable dos activos dados de baixa, menos o importe obtido |
| `Intangible assets - amortization` | Engades un activo intanxible | A amortización do período |
| `Intangible assets - loss on disposal` | Dás de baixa un activo intanxible | O valor contable dos intanxibles dados de baixa, menos o importe obtido |
| `Foreign exchange gains (losses)` | Engades unha moeda estranxeira | As ganancias e perdas por diferenzas de cambio, realizadas e non realizadas |
| `Rounding expense` | Usas `Rounding` nunha factura de venda | As diferenzas de arredondamento |

## As contas de control e as súas versións personalizadas

Moitas das contas do balance de situación anteriores son contas de control: unha soa liña que suma un libro auxiliar. Podes crear máis de cada tipo en `Settings` → `Control Accounts` e asignarlles rexistros. Cando xa nada usa a predeterminada, esta desaparece. Consulta [Contas de control](/accountants/control-accounts/).

## As contas que creas ti

Todo o demais: as túas contas de vendas de servizos, cada gasto corrente, os préstamos, o capital social, as periodificacións e os pagamentos anticipados. Consulta [Plan de contas](/accountants/chart-of-accounts/).
