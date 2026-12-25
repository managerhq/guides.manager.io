---
title: "Cuentas especiales"
description: "Un lugar flexible para préstamos, fianzas, retenciones de garantía y cualquier otra cosa para la que necesites muchos saldos separados."
sourceHash: "d98f10bb54f2"
---
A veces necesitas muchas cuentas del mismo tipo, cada una con su propio saldo, que no son clientes, ni proveedores, ni trabajadores, ni cuentas bancarias. Crear en el cuadro de cuentas una cuenta distinta para cada una llenaría de líneas tu balance de situación. Las cuentas especiales resuelven este problema.

Una cuenta especial funciona como un cliente o un proveedor: tiene su propio saldo, y todas las cuentas especiales de un mismo tipo se suman en una sola línea del balance de situación.

## Para qué sirven

| Uso | Cada cuenta especial es | Cuenta de control dentro de |
|---|---|---|
| Préstamos que has recibido | Un préstamo | Pasivo |
| Préstamos que has concedido | Un prestatario | Activo |
| Fianzas que has recibido de clientes o inquilinos | Un cliente o inquilino | Pasivo |
| Fianzas y depósitos que has pagado | Un arrendador o proveedor | Activo |
| Retenciones de garantía en contratos | Un contrato | Activo o pasivo |
| Dinero que custodias por cuenta de clientes | Un cliente | Pasivo |
| Cuentas de préstamo de administradores o socios | Una persona | Pasivo o activo |
| Tarjetas regalo y saldo a favor de clientes | Una tarjeta o un cliente | Pasivo |

Las cuentas especiales son solo cuentas de balance. No se pueden usar para ingresos ni para gastos.

## Configuración

1. Activa `Special Accounts` desde `Customize`.
2. Decide en qué parte del balance de situación deben ir. De forma predeterminada, todas las cuentas especiales se agrupan en una línea llamada `Special Accounts` dentro del activo. Para el pasivo, o para separar tipos distintos, crea cuentas de control personalizadas: `Settings` → `Control Accounts`, en el apartado de cuentas especiales, `New Control Account`, con un nombre como «Préstamos a pagar» y el grupo correcto del balance. Consulta [Cuentas de control](/accountants/control-accounts/).
3. Haz clic en `New Special Account`.

| Campo | Qué introducir |
|---|---|
| `Name` | Por ejemplo «Préstamo de equipos, First Bank» |
| `Code` | Opcional |
| `Currency` | Si el saldo se lleva en una moneda extranjera |
| `Tax Code` | Un código de impuesto predeterminado para las transacciones de la cuenta, si lo hay |
| `Division` | Si usas divisiones |
| `Control account` | La cuenta de control en la que se agrupa |

## Cómo usarla

En cualquier línea de un cobro, un pago, una factura o un asiento del diario, elige la cuenta de control (por ejemplo «Préstamos a pagar») y después la cuenta especial.

::: example Un préstamo
1. Cuenta de control «Préstamos a pagar» dentro del pasivo. En ella, la cuenta especial «Préstamo de equipos, First Bank».
2. Llega el préstamo: cobro de 30,000 en «Préstamos a pagar» → «Préstamo de equipos, First Bank».
3. Cada mes devuelves 900, de los que 200 son intereses: pago con dos líneas, 700 a la cuenta especial y 200 a una cuenta «Gastos por intereses».

La pestaña `Special Accounts` muestra el saldo que todavía se debe.
:::

::: example La fianza de un cliente
1. Cuenta de control «Fianzas recibidas de clientes» dentro del pasivo. Una cuenta especial por cliente.
2. Fianza recibida: cobro en la cuenta especial.
3. Fianza devuelta: pago en la cuenta especial.
:::

::: example Dinero custodiado por cuenta de terceros
Una administradora de fincas cobra los alquileres por cuenta de los propietarios de los edificios que gestiona. Crea una cuenta de control «Fondos de terceros a pagar» dentro del pasivo y una cuenta especial por cada inmueble. El alquiler cobrado va a la cuenta especial del inmueble. El dinero que se entrega al propietario, o que se gasta en el inmueble, sale de ella. El balance de situación muestra una sola línea por muchos inmuebles que gestione, y la pestaña `Special Accounts` muestra lo que se custodia por cada uno.
:::

::: example Saldo a favor de clientes
1. Cuenta de control «Anticipos de clientes» dentro del pasivo. Una cuenta especial por cada tarjeta regalo o cliente.
2. Se vende una tarjeta regalo por 400: cobro en la cuenta especial.
3. El cliente compra algo por 500 y usa la tarjeta: un cobro con dos líneas, 500 a tu cuenta de ventas y −400 a la cuenta especial. El cliente paga los 100 restantes.

La cuenta especial vuelve a cero, de modo que el mismo saldo no se puede usar dos veces. Puedes consultar el saldo de un cliente en la pestaña `Special Accounts` aunque se le olvide la tarjeta.
:::

Cuando una cuenta especial ya no se vaya a usar, como un préstamo que se ha devuelto, edítala y marca `Inactive`. No se puede eliminar mientras haya transacciones que hagan referencia a ella.

## ¿Cuenta especial u otra cosa?

| Necesitas | Usa |
|---|---|
| Uno o dos préstamos | Basta con una cuenta de pasivo normal en el cuadro de cuentas |
| Muchos saldos del mismo tipo | Cuentas especiales |
| Un saldo por propietario | [Cuentas de capital](/assets/capital-accounts/) |
| Un saldo por cliente por bienes y servicios | [Clientes](/sales/customers/) |
| Un anticipo de un cliente a cuenta de una factura | La propia cuenta del cliente: consulta [Cobrar](/sales/getting-paid/) |
