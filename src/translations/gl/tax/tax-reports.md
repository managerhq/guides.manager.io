---
title: "Informes de impostos e pagamento do imposto"
description: "Obtén as cifras para a túa declaración, compróbaas e rexistra o pagamento á administración tributaria."
navTitle: "Informes de impostos"
sourceHash: "b35b156167b0"
---
Ao remate de cada período impositivo precisas dúas cousas: as cifras que van na declaración e un rexistro do pagamento ou da devolución.

## Os informes

Están na pestana `Reports`, baixo o título `Tax Codes`, en canto tes un código de imposto.

| Informe | Amosa | Úsao para |
|---|---|---|
| `Tax Summary` | Para cada código de imposto: o imposto recadado nas vendas, o imposto pagado nas compras e o importe neto | As cifras principais da declaración |
| `Tax Audit` | Para cada código de imposto: as vendas e compras netas e o imposto, con acceso ao detalle de cada transacción | Comprobar as cifras e responder a preguntas sobre elas |
| `Tax Totals` | Para cada código de imposto e compoñente: total antes de impostos, imposto, total con impostos incluídos | Declaracións que piden o volume de operacións suxeitas |
| `Tax Transactions` | Todas as liñas con imposto do período | Unha relación completa, para revisala ou exportala |
| `Tax Reconciliation` | As contas de impostos: saldo inicial, imposto xerado polos códigos de imposto, pagamentos e devolucións, saldo final | Demostrar que o balance de situación cadra coas túas declaracións |
| `Taxable Sales per Customer` | As vendas suxeitas agrupadas por cliente | Declaracións que relacionan os clientes |
| `Taxable Purchases per Supplier` | As compras suxeitas agrupadas por provedor | Declaracións que relacionan os provedores |

## Crear un informe

1. Fai clic no nome do informe e despois en `New Report`.
2. Introduce o período en `From` e `To`.
3. Escolle o `Accounting method`:
   - `Accrual basis` (criterio de devindicación): o imposto conta na data da factura.
   - `Cash basis`: o imposto conta cando se paga a factura, en proporción ao que se paga.
4. Fai clic en `Create`.

Os informes gárdanse. No período seguinte, abre o informe do período anterior, fai clic en `Clone` e cambia as datas.

## Comproba antes de presentar

1. **Deixa a cero a conta `Suspense`** e clasifica todos os movementos bancarios importados. O que está sen clasificar non ten código de imposto.
2. **Abre `Tax Audit`** e repasa as transaccións de cada código. Busca compras cun código propio de vendas e importes grandes ou que non che soen.
3. **Busca códigos que falten.** Fai clic no saldo dunha conta de ingresos en `Summary` e comproba que todas as liñas que deben levar imposto o levan.
4. **Concilia.** En `Tax Reconciliation`, o saldo final de `Tax payable` debe ser o importe que estás a piques de pagar, máis o que quede sen pagar de períodos anteriores.

## Rexistrar o pagamento

Cando lle pagas á administración tributaria:

1. `Payments` → `New Payment`.
2. `Paid from`: a túa conta bancaria. `Payee`: `Other`, a administración tributaria.
3. Liña: `Account` `Tax payable`. Importe: o que pagaches. **Sen código de imposto.**

| Conta | Cargo | Crédito |
|---|--:|--:|
| Impostos por pagar | 1,850.00 | |
| Efectivo e equivalentes de efectivo | | 1,850.00 |

Unha devolución da administración tributaria é, do mesmo xeito, un recibo en `Tax payable`.

Despois do pagamento, `Tax payable` só debe amosar o imposto xerado desde o remate do período que pagaches.

## Redondeos e axustes

As declaracións adoitan redondearse a unidades enteiras. Se pagas 1,850 e os libros din 1,850.37, os 0.37 quedan en `Tax payable`. Elimínaos cun pequeno asento de diario contra unha conta de gastos ou de ingresos.

As sancións e os xuros que cobra a administración tributaria non son imposto: rexístraos nunha conta de gastos, non en `Tax payable`.

## Bloquear o período

Despois de presentar a declaración, pon a [data de bloqueo](/accountants/lock-date/) no último día do período, para que as cifras que declaraches non poidan cambiar.

## Declaracións específicas de cada país

As declaracións dalgúns países teñen casas que non se corresponden unha a unha cos códigos de imposto. Mira en `Extensions`, na barra superior, o que hai para o teu país: varias ofrecen unha folla de traballo ou unha declaración co formato oficial. Consulta [Extensións](/customize/extensions/).
