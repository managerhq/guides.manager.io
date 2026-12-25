---
title: "Transacciones en moneda extranjera"
description: "Facturas, cobros, pagos y transferencias en los que interviene una moneda extranjera, incluido el pago de una factura extranjera desde una cuenta bancaria en moneda base."
sourceHash: "0b6732fe6993"
---
Introducir una transacción en moneda extranjera es igual que introducir cualquier otra, con uno o dos campos más. Qué campos aparecen depende de las monedas de los elementos que intervienen.

## La misma moneda en los dos lados

Un cliente en euros paga en tu cuenta bancaria en euros. A un proveedor en euros se le paga desde ella.

El documento está en euros. En la parte superior aparece un campo `Exchange rate`.

- Déjalo vacío y Manager pone el tipo de cambio más reciente de tu tabla `Exchange Rates` en la fecha del documento o anterior.
- O teclea el tipo de cambio real.

El tipo de cambio se guarda en el documento y se queda con él. Cambiar la tabla más tarde no altera los documentos guardados.

Lo mismo vale para las facturas: una factura de venta a un cliente en euros está en euros y tiene un `Exchange rate`.

## Monedas distintas: el campo del importe en divisa

A menudo los dos lados están en monedas distintas. Un cliente en euros paga, y el dinero llega en dólares a tu cuenta bancaria en dólares.

Cuando la cuenta de una línea pertenece a alguien cuya moneda es distinta de la moneda del documento, aparece en esa línea un campo adicional, cuya etiqueta es el código de la otra moneda. Llamémoslo el **importe en divisa**.

Introduces entonces los dos importes, que es exactamente la información que hay en tu extracto bancario y en la factura:

| Campo | Introduce |
|---|---|
| El importe de la línea | Lo que se movió en la cuenta bancaria, en la moneda de la cuenta bancaria |
| El importe en divisa | Lo que eso liquida, en la moneda del cliente o del proveedor |

El tipo de cambio se deduce de los dos importes. Nunca tienes que calcularlo.

Aparece en las líneas a `Accounts receivable`, `Accounts payable`, `Employee clearing account`, cuentas especiales y cuentas bancarias.

### Ejemplo: una factura en euros cobrada en una cuenta en dólares

Facturaste 1,000 EUR a un cliente en euros. Tu banco te abona 1,150 USD.

En el cobro:

- `Received in`: la cuenta bancaria en USD.
- Línea: `Accounts receivable` → el cliente → la factura.
- Importe: 1,150.00.
- Importe en divisa (EUR): 1,000.00.

La factura queda pagada por completo, en euros. Tu cuenta bancaria ha subido 1,150 dólares.

### Ejemplo: pagar a un proveedor en euros desde una cuenta en dólares

La factura del proveedor es de 2,000 EUR. Tu banco te carga 2,240 USD.

En el pago:

- `Paid from`: la cuenta bancaria en USD.
- Línea: `Accounts payable` → el proveedor → la factura.
- Importe: 2,240.00.
- Importe en divisa (EUR): 2,000.00.

### Ejemplo: un cliente en moneda base paga en una cuenta en moneda extranjera

Un cliente en dólares paga 500 USD de su factura en tu cuenta en euros, en la que se abonan 455 EUR.

- `Received in`: la cuenta bancaria en EUR. Importe: 455.00.
- Importe en divisa (USD): 500.00.

### Si dejas vacío el importe en divisa

Manager convierte con la tabla `Exchange Rates` en la fecha del documento. El resultado rara vez coincidirá exactamente con la factura, lo que deja en ella un pequeño saldo. Introduce el importe en divisa siempre que lo conozcas.

## Transferencias entre tus propias cuentas

En una [transferencia entre cuentas](/banking/transfers/) en monedas distintas, aparece un segundo `Amount` junto a `Received in`. Introduce lo que salió de una cuenta y lo que llegó a la otra.

| Cuentas | Introduces |
|---|---|
| Moneda base ↔ moneda extranjera | Los dos importes. El tipo de cambio se deduce |
| Moneda extranjera ↔ otra moneda extranjera distinta | Los dos importes, más un `Exchange rate` para la moneda de la cuenta de origen, para que la transferencia se pueda valorar en moneda base |

## Las comisiones bancarias y el margen del banco

El tipo de cambio de tu banco suele ser peor que el de mercado, y además puede cobrarte una comisión. Registra lo que ocurrió de verdad: el importe que realmente llegó a tu cuenta o salió de ella. El margen del banco acaba en `Foreign exchange gains (losses)` sin ningún trabajo adicional. Una comisión que aparece aparte en el extracto es un pago aparte, o una segunda línea en el mismo pago, a una cuenta de gastos bancarios.

## Asientos del diario y reclamaciones de gastos

Estos dos tienen su propio campo `Currency`. Elige una moneda extranjera y todos los importes del documento estarán en ella, convertidos al `Exchange rate` del documento.

## Existencias e inmovilizado material comprados en moneda extranjera

Las existencias y el inmovilizado material se llevan siempre en moneda base. Una factura de compra en moneda extranjera se convierte a su propio tipo de cambio, y ese valor en moneda base pasa a ser el coste del artículo. No se revaloriza después. Asegúrate de que el tipo de cambio de una factura así es correcto, porque determina tu coste.

## Imprimir una factura en moneda extranjera con el total en moneda base

En una factura de venta a un cliente extranjero, marca `Total amount in base currency` para imprimir el total también en tu propia moneda. Algunas administraciones tributarias lo exigen.
