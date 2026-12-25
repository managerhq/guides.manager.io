---
title: "Sus primeras transacciones"
description: "Un recorrido de media hora. Añada una cuenta bancaria, registre un pago y un recibo, facture a un cliente, cobre y lea el resultado en la pestaña Resumen."
sourceHash: "a1d2e2c4a81c"
---
Este recorrido lleva una empresa nueva y vacía por lo que la mayoría de las empresas hace cada semana. Si lo prefiere, use una empresa de prueba: cree una llamada «Práctica» desde la pantalla `Businesses` y elimínela después. Consulte [Practique en una empresa de prueba](/start/practice-business/).

## 1. Active las pestañas

Haga clic en `Customize` y marque `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` y `Sales Invoices`. Haga clic en `Update`.

## 2. Añada una cuenta bancaria

1. Abra `Bank and Cash Accounts` y haga clic en `New Bank or Cash Account`.
2. En `Name`, escriba el nombre que usted le da a la cuenta, por ejemplo «Cuenta corriente de la empresa».
3. Haga clic en `Create`.

La cuenta empieza en cero. Si su cuenta real ya tiene dinero, se lo indica a Manager en `Settings` → `Starting Balances`. Consulte [Saldos iniciales](/accountants/starting-balances/). Para este recorrido, déjela en cero.

Mire ahora la pestaña `Summary`. Ha aparecido una línea nueva bajo `Assets`: `Cash & cash equivalents`. Manager añadió esa cuenta por usted.

## 3. Registre el dinero que aportó el propietario

No se puede gastar de una cuenta vacía, así que primero registre el dinero del propietario.

1. Active la pestaña `Capital Accounts` con `Customize`, ábrala, haga clic en `New Capital Account`, introduzca el nombre del propietario y haga clic en `Create`.
2. Abra `Receipts` y haga clic en `New Receipt`.
3. Indique la fecha en `Date`. Elija su cuenta bancaria en `Received in`.
4. En la primera línea, elija `Capital Accounts` en `Account` y luego elija al propietario.
5. Introduzca 5,000 como importe. Haga clic en `Create`.

En `Summary`, `Cash & cash equivalents` es 5,000.00, y lo mismo `Capital Accounts` bajo `Equity`. La ganancia sigue en cero: el dinero del propietario no es un ingreso.

## 4. Cree una cuenta de gastos y pague una factura

Manager no trae una lista de cuentas de ingresos y gastos. Usted crea las que su empresa necesita.

1. Vaya a `Settings` → `Chart of Accounts`.
2. En el lado de `Profit and Loss Statement`, haga clic en `New Account`.
3. Llámela «Alquiler» y haga clic en `Create`. Haga lo mismo con «Ventas» y «Suministros de oficina».

Ahora pague el alquiler:

1. Abra `Payments` y haga clic en `New Payment`.
2. Indique la fecha en `Date` y elija la cuenta bancaria en `Paid from`.
3. En `Payee`, elija `Other` y escriba el nombre del arrendador.
4. En la línea, elija `Rent` en `Account` e introduzca 800.
5. Haga clic en `Create`.

`Summary` muestra ahora `Rent` 800.00 en los gastos, una pérdida neta de 800.00 y 4,200.00 en el banco.

## 5. Facture a un cliente

1. Abra `Customers`, haga clic en `New Customer`, introduzca un nombre y haga clic en `Create`.
2. Abra `Sales Invoices` y haga clic en `New Sales Invoice`.
3. Indique la fecha en `Issue date` y elija el cliente en `Customer`.
4. En la línea, escriba un texto en `Description`, elija `Sales` en `Account`, introduzca 1 en `Qty` y 1,500 en `Unit price`.
5. Haga clic en `Create`.

Ahora está viendo la factura tal como la verá el cliente. Use `Print`, `PDF` o `Email` para enviarla.

Revise `Summary`: `Accounts receivable` es 1,500.00 y `Sales` es 1,500.00. Tiene una ganancia de 700.00 y el saldo del banco no ha cambiado. La venta cuenta desde la fecha de la factura, haya cobrado o no.

En la lista de `Sales Invoices`, la factura muestra 1,500.00 en `Balance due`.

## 6. Cobre

1. Abra la factura con `View`.
2. Haga clic en `Copy to` y luego en `New Receipt`.
3. Manager rellena el cliente, la cuenta `Accounts receivable`, la factura y el importe que aún se debe. Elija la cuenta bancaria en `Received in` e indique la fecha en `Date`.
4. Haga clic en `Create`.

El estado de la factura es ahora `Paid in full`. En `Summary`, `Accounts receivable` vuelve a cero y el banco tiene 5,700.00. La ganancia sigue siendo 700.00, porque el cobro solo convirtió un activo (una deuda a su favor) en otro (efectivo).

## 7. Lea el resultado

Su pestaña `Summary` debería mostrar:

| Estado de situación financiera | | Estado de resultados | |
|---|--:|---|--:|
| Efectivo y equivalentes de Efectivo | 5,700.00 | Ventas | 1,500.00 |
| Cuentas de capital | 5,000.00 | Alquiler | 800.00 |
| Ganancias retenidas | 700.00 | Utilidad o (pérdida) neta | 700.00 |

`Retained earnings` es el nombre que Manager da a la ganancia que la empresa ha conservado. Siempre es igual a toda la ganancia obtenida hasta ahora, de modo que el estado de situación financiera cuadra: 5,700 de activos, 5,000 del propietario más 700 ganados.

Haga clic en cualquiera de las cifras. Cada una abre las transacciones que hay detrás.

## Lo que ha aprendido

- El dinero que entra es un **recibo**. El dinero que sale es un **pago**. Cada uno necesita una cuenta bancaria o de efectivo y una cuenta que diga a qué correspondió.
- Una **factura de venta** registra el ingreso el día en que usted factura, y una deuda del cliente. Un **recibo** aplicado a `Accounts receivable` cancela la deuda.
- Algunas cuentas las crea Manager. Las cuentas de ingresos y gastos las crea usted.
- `Summary` muestra siempre la situación actual. No hay nada que contabilizar ni que cerrar.

## Por dónde seguir

- [Configuración definitiva](/start/setup-checklist/)
- [Cuentas bancarias y de efectivo](/banking/bank-accounts/)
- [Facturas de venta](/sales/sales-invoices/)
- [La contabilidad en diez minutos](/concepts/the-big-picture/), si las palabras anteriores le resultaron nuevas
