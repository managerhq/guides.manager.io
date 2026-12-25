---
title: "Tus primeras transacciones"
description: "Un recorrido de media hora. Añade una cuenta bancaria, registra un pago y un cobro, factura a un cliente, cobra la factura y lee el resultado en la pestaña Informe."
sourceHash: "a1d2e2c4a81c"
---
Este recorrido lleva una empresa nueva y vacía por las cosas que la mayoría de las empresas hacen cada semana. Si quieres, usa una empresa de prueba: crea una llamada «Prácticas» desde la pantalla `Businesses` y elimínala después. Consulta [Practica en una empresa de prueba](/start/practice-business/).

## 1. Activa las pestañas

Haz clic en `Customize` y marca `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` y `Sales Invoices`. Haz clic en `Update`.

## 2. Añade una cuenta bancaria

1. Abre `Bank and Cash Accounts` y haz clic en `New Bank or Cash Account`.
2. En `Name`, escribe cómo llamas a la cuenta, por ejemplo «Cuenta corriente de la empresa».
3. Haz clic en `Create`.

La cuenta empieza en cero. Si tu cuenta real ya tiene dinero, se lo indicas a Manager en `Settings` → `Starting Balances`. Consulta [Saldos de apertura](/accountants/starting-balances/). Para este recorrido, déjala en cero.

Mira ahora la pestaña `Summary` (el resumen). Ha aparecido una línea nueva debajo de `Assets`: `Cash & cash equivalents`. Manager ha añadido esa cuenta por ti.

## 3. Registra el dinero que aportó el propietario

No puedes gastar de una cuenta vacía, así que primero registra el dinero del propietario.

1. Activa la pestaña `Capital Accounts` con `Customize`, ábrela, haz clic en `New Capital Account`, introduce el nombre del propietario y haz clic en `Create`.
2. Abre `Receipts` y haz clic en `New Receipt`.
3. Indica la fecha en `Date`. Elige tu cuenta bancaria en `Received in`.
4. En la primera línea, elige `Capital Accounts` en `Account` y después elige al propietario.
5. Introduce 5,000 como importe. Haz clic en `Create`.

En `Summary`, `Cash & cash equivalents` es 5,000.00, y lo mismo `Capital Accounts`, debajo de `Equity`. El beneficio sigue en cero: el dinero del propietario no es un ingreso.

## 4. Crea una cuenta de gastos y paga una factura

Manager no viene con una lista de cuentas de ingresos y gastos. Tú creas las que tu empresa necesita.

1. Ve a `Settings` → `Chart of Accounts`.
2. En el lado de `Profit and Loss Statement`, haz clic en `New Account`.
3. Llámala «Alquileres» y haz clic en `Create`. Haz lo mismo con «Ventas» y «Material de oficina».

Ahora paga el alquiler:

1. Abre `Payments` y haz clic en `New Payment`.
2. Indica la fecha en `Date` y elige la cuenta bancaria en `Paid from`.
3. En `Payee`, elige `Other` y escribe el nombre del arrendador.
4. En la línea, elige `Rent` en `Account` e introduce 800.
5. Haz clic en `Create`.

`Summary` muestra ahora `Rent` 800.00 entre los gastos, una pérdida neta de 800.00 y 4,200.00 en el banco.

## 5. Factura a un cliente

1. Abre `Customers`, haz clic en `New Customer`, introduce un nombre y haz clic en `Create`.
2. Abre `Sales Invoices` y haz clic en `New Sales Invoice`.
3. Indica la fecha en `Issue date` y elige el cliente en `Customer`.
4. En la línea, escribe un texto en `Description`, elige `Sales` en `Account`, e introduce 1 en `Qty` y 1,500 en `Unit price`.
5. Haz clic en `Create`.

Ahora estás viendo la factura tal como la verá el cliente. Usa `Print`, `PDF` o `Email` para enviarla.

Comprueba `Summary`: `Accounts receivable` es 1,500.00 y `Sales` es 1,500.00. Tienes un beneficio de 700.00 y el saldo del banco no ha cambiado. La venta cuenta desde la fecha de la factura, hayas cobrado o no.

En la lista de `Sales Invoices`, la factura muestra 1,500.00 en `Balance due`.

## 6. Cobra la factura

1. Abre la factura con `View`.
2. Haz clic en `Copy to` y luego en `New Receipt`.
3. Manager rellena el cliente, la cuenta `Accounts receivable`, la factura y el importe que queda por cobrar. Elige la cuenta bancaria en `Received in` e indica la fecha en `Date`.
4. Haz clic en `Create`.

El estado de la factura es ahora `Paid in full`. En `Summary`, `Accounts receivable` vuelve a estar en cero y en el banco hay 5,700.00. El beneficio sigue siendo 700.00, porque el cobro solo ha convertido un activo (una deuda a tu favor) en otro (efectivo).

## 7. Lee el resultado

Tu pestaña `Summary` debería mostrar:

| Balance de situación | | Cuenta de pérdidas y ganancias | |
|---|--:|---|--:|
| Efectivo y equivalentes de efectivo | 5,700.00 | Ventas | 1,500.00 |
| Cuentas de capital | 5,000.00 | Alquileres | 800.00 |
| Reservas | 700.00 | Beneficio (pérdida) neto | 700.00 |

`Retained earnings` es el nombre que Manager da al beneficio que la empresa ha conservado. Siempre es igual a todo el beneficio obtenido hasta la fecha, y por eso el balance cuadra: 5,700 de activo, 5,000 del propietario más 700 ganados.

Haz clic en cualquiera de las cifras. Cada una abre las transacciones que hay detrás.

## Lo que has aprendido

- El dinero que entra es un **cobro**. El dinero que sale es un **pago**. Cada uno necesita una cuenta de banco o de efectivo y una cuenta que diga a qué correspondía.
- Una **factura de venta** registra un ingreso el día en que facturas, y una deuda del cliente contigo. Un **cobro** registrado en `Accounts receivable` cancela la deuda.
- Algunas cuentas las crea Manager. Las cuentas de ingresos y gastos las creas tú.
- `Summary` muestra siempre la situación actual. No hay nada que contabilizar ni que cerrar.

## Por dónde seguir

- [Configura tu empresa real](/start/setup-checklist/)
- [Cuentas bancarias y de efectivo](/banking/bank-accounts/)
- [Facturas de venta](/sales/sales-invoices/)
- [La contabilidad en diez minutos](/concepts/the-big-picture/), si las palabras de arriba eran nuevas para ti
