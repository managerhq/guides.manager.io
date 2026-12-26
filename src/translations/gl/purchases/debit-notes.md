---
title: "Notas de débito"
description: "Rexistra unha redución do que lle debes a un provedor por devolucións, cobros de máis e rappels."
sourceHash: "c7f8e7cf32bd"
---
Unha nota de débito é, no lado das compras, a xemelga da nota de crédito. Reduce o que lle debes a un provedor e reduce o gasto ou as existencias que rexistraches.

Os provedores adoitan chamar «nota de crédito» ao documento que che envían, porque desde o seu lado é iso. En Manager introdúcela como nota de débito.

Usa unha cando:

- lle devolves mercadorías ao provedor,
- o provedor che cobrou de máis e o corrixe, ou
- o provedor che concede un rappel despois de facturar.

Activa `Debit Notes` con `Customize`.

## Crear unha nota de débito

Desde a factura de compra: `Copy to` → `New Debit Note`. Elimina as liñas que non se ven afectadas e axusta o resto.

Ou fai clic en `New Debit Note`.

| Campo | Que introducir |
|---|---|
| `Issue date` | A data do documento de aboamento do provedor |
| `Reference` | O número do documento do provedor |
| `Supplier` | De quen procede |
| `Purchase Invoice` | A factura á que corresponde, ou déixao en `Automatic` |
| Liñas | Os mesmos artigos ou contas que na factura, coas cantidades e os prezos que se anulan |
| `Also acts as goods receipt` | Para artigos do inventario devoltos: as mercadorías saen das túas existencias con esta nota de débito |

Introduce números positivos.

Se usas recibos de mercadorías e as mercadorías devoltas se recibiran cun deles, podes deixar `Also acts as goods receipt` sen marcar e rexistrar a saída das mercadorías cun recibo de mercadorías que teña unha cantidade negativa.

Unha nota de débito é para os teus propios rexistros. Normalmente non se lle envía ao provedor.

## Que fai

Unha nota de débito por 100 máis un 10% de imposto:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a pagar (o provedor) | 110.00 | |
| A conta de gastos, ou Inventario | | 100.00 |
| Impostos por pagar | | 10.00 |

- Se a factura está sen pagar, o seu saldo baixa.
- Se xa a pagaras, o provedor débeche cartos. O seu estado pasa a ser `Overpaid`. O saldo ao teu favor aplícase á súa seguinte factura.

Se escolliches unha factura pagada en `Purchase Invoice`, o saldo ao teu favor queda nesa factura e a propia factura mostra `Overpaid`. Deixa o campo en `Automatic` se queres que o saldo pase á seguinte factura. Consulta [Facturas de compra](/purchases/purchase-invoices/).

::: note Se a compra non se fixo cunha factura
Unha nota de débito reduce `Accounts payable`. Se compraches cun simple pagamento, nada pasou por `Accounts payable`, así que non uses unha. Cando che devolvan os cartos, rexistra un recibo na mesma conta de gastos ou no mesmo artigo que a compra.
:::

## Recuperar os cartos

Se o provedor che devolve os cartos en vez de deixar un saldo ao teu favor:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, e escólleo.
3. Liña: `Accounts payable` → o provedor. Importe: o reembolso.
