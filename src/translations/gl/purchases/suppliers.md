---
title: "Provedores"
description: "Engade as empresas ás que lles compras a crédito e leva a conta do que lle debes a cada unha."
sourceHash: "d66bb6988759"
---
Un provedor en Manager é alguén que che envía facturas que pagas máis adiante. Non necesitas un rexistro de provedor para o que pagas no momento: rexistra un [pagamento](/banking/receipts-and-payments/) e escribe o nome.

Activa a pestana `Suppliers` con `Customize`.

## Engadir un provedor

Abre `Suppliers`, fai clic en `New Supplier`, enche o formulario e fai clic en `Create`.

| Campo | Que fai |
|---|---|
| `Name` | O nome do provedor |
| `Code` | Opcional. Podes escribilo en vez do nome |
| `Credit limit` | O máximo que o provedor che deixa deber. Manager mostra canto queda |
| `Currency` | Móstrase se tes moedas estranxeiras. As ordes, as facturas e as notas de débito do provedor estarán entón nesa moeda |
| `Address` | Imprímese nas ordes de compra |
| `Email` | Úsase cando envías unha orde de compra por correo electrónico |
| `Division` | Móstrase se usas divisións |
| `Control account` | Móstrase se creaches contas de control personalizadas para provedores |
| `Inactive` | Oculta o provedor nas listas |

Un provedor con transaccións non se pode eliminar, porque as transaccións quedarían sen provedor. No seu lugar, marca `Inactive`. Os provedores inactivos quedan ao final da lista `Suppliers`, atenuados, e alí podes editalos e desmarcar a opción de novo.

`Code` serve para algo máis que para introducir datos rápido: distingue dous provedores co mesmo nome, ou dous departamentos de pedidos dunha mesma empresa que configuraches como provedores separados. Para rexistrar calquera outra cousa sobre un provedor, como unha persoa de contacto, engade un [campo personalizado](/customize/custom-fields/).

## Ler a lista

| Columna | Significado |
|---|---|
| `Accounts payable` | O que lle debes agora ao provedor, na súa moeda. Fai clic para ver as transaccións |
| `Status` | `Paid` cando o saldo é cero, `Unpaid` cando lle debes, `Overpaid` cando el che debe a ti |
| `Available credit` | `Credit limit` menos `Accounts payable` |
| `Qty to receive` | Mercadorías que o provedor facturou e que non chegaron |
| `Qty awaiting invoice` | Mercadorías que chegaron pero que o provedor non facturou |
| `Withholding tax payable` | O imposto que retiveches dos pagamentos ao provedor e que aínda lle debes á Administración tributaria |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Cantos hai de cada un. Fai clic para velos |

O total da columna `Accounts payable` é a liña `Accounts payable` do teu balance de situación.

## Extractos e antigüidade

| Informe | Mostra |
|---|---|
| `Aged Payables` | As facturas de provedores sen pagar segundo o atraso que levan. Úsao para planificar os pagamentos |
| `Supplier Summary` | O saldo inicial, o facturado, o pagado e o saldo final de cada provedor nun período |
| `Supplier Statements (Unpaid Invoices)` | As facturas sen pagar dun provedor |
| `Supplier Statements (Transactions)` | Todo o que houbo cun provedor nun período, para comprobalo co extracto que el che enviou |

Os extractos de provedores son para o teu propio uso. Poucas veces se lle envían ao provedor.

En `Supplier Statements (Transactions)`, o debe e o haber están desde o punto de vista do que ti debes: unha factura vai ao haber, porque aumenta a débeda, e un pagamento vai ao debe.

Nun extracto só aparece o que pasou por `Accounts payable`. Unha factura que pagaches cun simple pagamento a unha conta de gastos non aparece, aínda que escolleses o provedor como `Payee`.

## Cando non necesitas provedores para nada

Se pagas cada factura en canto chega, podes prescindir de `Suppliers` e de `Purchase Invoices` e rexistrar cada factura como un pagamento contra unha conta de gastos. Perdes a posibilidade de ver o que debes, porque nunca debes nada durante moito tempo.

Podes combinar as dúas cousas: facturas para os provedores que che dan crédito, e simples pagamentos para a tenda, as subministracións e todo o que compres con tarxeta. Ten en conta que un simple pagamento non consome un anticipo nin un saldo ao teu favor que teñas cun provedor, e non forma parte do historial dese provedor. Para iso, introduce unha factura de compra e págaa.

Usa provedores e facturas de compra cando:

- pagas as facturas algún tempo despois de recibilas,
- queres que os gastos conten no mes ao que pertencen e non no mes en que pagas,
- compras existencias a crédito, ou
- necesitas unha lista do que debes.
