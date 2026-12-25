---
title: "Transacciones en moneda extranjera"
description: "Facturas, recibos, pagos y transferencias en los que interviene una moneda extranjera, incluido el pago de una factura en moneda extranjera desde una cuenta bancaria en moneda local."
sourceHash: "0b6732fe6993"
---
Introducir una transacción en moneda extranjera es igual que introducir cualquier otra, con uno o dos campos adicionales. Qué campos aparecen depende de las monedas de los elementos que intervienen.

## La misma moneda en los dos lados

Un cliente en euros paga en su cuenta bancaria en euros. A un proveedor en euros se le paga desde ella.

El documento está en euros. En la parte superior aparece un campo `Exchange rate`.

- Déjelo vacío y Manager lo rellena con el tipo de cambio más reciente de su tabla `Exchange Rates` en la fecha del documento o antes.
- O bien escriba el tipo de cambio real.

El tipo de cambio se guarda en el documento y se queda con él. Cambiar la tabla más adelante no altera los documentos guardados.

Lo mismo se aplica a las facturas: una factura de venta a un cliente en euros está en euros y tiene un campo `Exchange rate`.

## Monedas distintas: el campo del importe en la otra moneda

A menudo los dos lados están en monedas distintas. Un cliente en euros paga, y el dinero llega en dólares a su cuenta bancaria en dólares.

Cuando la cuenta de una línea pertenece a alguien cuya moneda es distinta de la del documento, en esa línea aparece un campo adicional, rotulado con el código de la otra moneda. Llamémoslo el **importe en la otra moneda**.

Usted introduce entonces los dos importes, que es exactamente la información que figura en su extracto bancario y en la factura:

| Campo | Introduzca |
|---|---|
| El importe de la línea | Lo que se movió en la cuenta bancaria, en la moneda de la cuenta bancaria |
| El importe en la otra moneda | Lo que ese movimiento salda, en la moneda del cliente o del proveedor |

El tipo de cambio se desprende de los dos importes. Usted nunca tiene que calcularlo.

Aparece en las líneas a `Accounts receivable`, `Accounts payable`, `Employee clearing account`, cuentas especiales y cuentas bancarias.

### Ejemplo: una factura en euros cobrada en una cuenta en dólares

Usted facturó 1,000 EUR a un cliente en euros. Su banco le abona 1,150 USD.

En el recibo:

- `Received in`: la cuenta bancaria en USD.
- Línea: `Accounts receivable` → el cliente → la factura.
- Importe: 1,150.00.
- Importe en la otra moneda (EUR): 1,000.00.

La factura queda pagada en su totalidad, en euros. Su cuenta bancaria sube 1,150 dólares.

### Ejemplo: pagar a un proveedor en euros desde una cuenta en dólares

La factura del proveedor es de 2,000 EUR. Su banco le carga 2,240 USD.

En el pago:

- `Paid from`: la cuenta bancaria en USD.
- Línea: `Accounts payable` → el proveedor → la factura.
- Importe: 2,240.00.
- Importe en la otra moneda (EUR): 2,000.00.

### Ejemplo: un cliente en moneda local paga en una cuenta en moneda extranjera

Un cliente en dólares paga 500 USD de su factura en la cuenta en euros de usted, en la que se abonan 455 EUR.

- `Received in`: la cuenta bancaria en EUR. Importe: 455.00.
- Importe en la otra moneda (USD): 500.00.

### Si deja vacío el importe en la otra moneda

Manager convierte con la tabla `Exchange Rates` a la fecha del documento. El resultado rara vez coincidirá exactamente con la factura, y dejará en ella un pequeño saldo. Introduzca el importe en la otra moneda siempre que lo conozca.

## Transferencias entre sus propias cuentas

En una [transferencia entre cuentas](/banking/transfers/) entre cuentas en monedas distintas, aparece un segundo campo `Amount` junto a `Received in`. Introduzca lo que salió de una cuenta y lo que llegó a la otra.

| Cuentas | Usted introduce |
|---|---|
| Moneda local ↔ moneda extranjera | Los dos importes. El tipo de cambio se desprende de ellos |
| Moneda extranjera ↔ otra moneda extranjera distinta | Los dos importes, más un `Exchange rate` para la moneda de la cuenta de origen, para que la transferencia se pueda valorar en moneda local |

## Comisiones bancarias y el margen del banco

El tipo de cambio de su banco suele ser peor que el del mercado, y además el banco puede cobrar una comisión. Registre lo que ocurrió en realidad: el importe que de verdad llegó a su cuenta o salió de ella. El margen del banco acaba en `Foreign exchange gains (losses)` sin ningún trabajo adicional. Una comisión que figura por separado en el extracto es un pago aparte, o una segunda línea en el mismo pago, a una cuenta de gastos bancarios.

## Asientos de diario y reclamaciones de gastos

Estos dos tienen su propio campo `Currency`. Elija una moneda extranjera y todos los importes del documento estarán en ella, convertidos con el `Exchange rate` del documento.

## Inventario y activos fijos comprados en moneda extranjera

El inventario y los activos fijos se llevan siempre en moneda local. Una factura de compra en moneda extranjera se convierte a su propio tipo de cambio, y ese valor en moneda local pasa a ser el costo del artículo. No se revalúa después. Asegúrese de que el tipo de cambio de una factura así sea correcto, porque determina su costo.

## Imprimir una factura en moneda extranjera con el total en moneda local

En una factura de venta a un cliente extranjero, marque `Total amount in base currency` para imprimir también el total en su propia moneda. Algunas autoridades fiscales lo exigen.
