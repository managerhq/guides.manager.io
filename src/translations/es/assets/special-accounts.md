---
title: "Cuentas especiales"
description: "Un lugar flexible para préstamos, depósitos, retenciones de garantía y cualquier otra cosa para la que necesite muchos saldos separados."
sourceHash: "d98f10bb54f2"
---
A veces usted necesita muchas cuentas del mismo tipo, cada una con su propio saldo, que no son clientes, proveedores, empleados ni cuentas bancarias. Crear una cuenta separada en el catálogo de cuentas para cada una recargaría su estado de situación financiera. Las cuentas especiales resuelven este problema.

Una cuenta especial funciona como un cliente o un proveedor: tiene su propio saldo, y todas las cuentas especiales de un mismo tipo se suman en una sola línea del estado de situación financiera.

## Para qué sirven

| Uso | Cada cuenta especial es | Cuenta de control dentro de |
|---|---|---|
| Préstamos que usted ha recibido | Un préstamo | Pasivos |
| Préstamos que usted ha concedido | Un prestatario | Activos |
| Depósitos de garantía que usted retiene de clientes o inquilinos | Un cliente o inquilino | Pasivos |
| Depósitos que usted ha pagado | Un arrendador o proveedor | Activos |
| Retenciones de garantía en contratos | Un contrato | Activos o pasivos |
| Dinero mantenido en fideicomiso para clientes | Un cliente | Pasivos |
| Cuentas de préstamo de directores o accionistas | Una persona | Pasivos o activos |
| Tarjetas de regalo y crédito de tienda | Una tarjeta o un cliente | Pasivos |

Las cuentas especiales son solo cuentas del estado de situación financiera. No se pueden usar para ingresos ni para gastos.

## Configuración

1. Active `Special Accounts` con `Customize`.
2. Decida dónde deben figurar en el estado de situación financiera. De forma predeterminada, todas las cuentas especiales se agrupan en una línea llamada `Special Accounts`, dentro de los activos. Para los pasivos, o para separar distintos tipos, cree cuentas de control personalizadas: `Settings` → `Control Accounts`, para cuentas especiales, `New Control Account`, con un nombre como «Préstamos por pagar» y el grupo correcto del estado de situación financiera. Consulte [Cuentas de control](/accountants/control-accounts/).
3. Haga clic en `New Special Account`.

| Campo | Qué introducir |
|---|---|
| `Name` | Por ejemplo, «Préstamo para equipos, First Bank» |
| `Code` | Opcional |
| `Currency` | Si el saldo se lleva en una moneda extranjera |
| `Tax Code` | Un código de impuesto predeterminado para las transacciones de la cuenta, si lo hay |
| `Division` | Si usa divisiones |
| `Control account` | La cuenta de control en la que se agrupa |

## Cómo usarla

En cualquier línea de un recibo, un pago, una factura o un asiento de diario, elija la cuenta de control (por ejemplo, «Préstamos por pagar») y después la cuenta especial.

::: example Un préstamo
1. Cuenta de control «Préstamos por pagar» dentro de los pasivos. En ella, la cuenta especial «Préstamo para equipos, First Bank».
2. Llega el préstamo: recibo de 30,000 a «Préstamos por pagar» → «Préstamo para equipos, First Bank».
3. Cada mes usted devuelve 900, de los cuales 200 son intereses: pago con dos líneas, 700 a la cuenta especial y 200 a una cuenta «Gastos por intereses».

La pestaña `Special Accounts` muestra el saldo que aún se debe.
:::

::: example El depósito de garantía de un cliente
1. Cuenta de control «Depósitos de clientes retenidos» dentro de los pasivos. Una cuenta especial por cliente.
2. Depósito recibido: recibo a la cuenta especial.
3. Depósito devuelto: pago a la cuenta especial.
:::

::: example Dinero mantenido en fideicomiso
Una administradora de propiedades cobra el alquiler en nombre de los propietarios de los edificios que tiene a su cargo. Crea una cuenta de control «Fondos en fideicomiso por pagar» dentro de los pasivos y una cuenta especial por cada propiedad. El alquiler recibido va a la cuenta especial de la propiedad. El dinero que se entrega al propietario, o que se gasta en la propiedad, sale de ella. El estado de situación financiera muestra una sola línea por muchas propiedades que administre, y la pestaña `Special Accounts` muestra lo que se mantiene para cada una.
:::

::: example Crédito de tienda
1. Cuenta de control «Crédito de tienda» dentro de los pasivos. Una cuenta especial por cada tarjeta de regalo o cliente.
2. Se vende una tarjeta de regalo por 400: recibo a la cuenta especial.
3. El cliente compra algo por 500 y usa la tarjeta: un recibo con dos líneas, 500 a su cuenta de ventas y −400 a la cuenta especial. El cliente paga los 100 restantes.

La cuenta especial vuelve a cero, de modo que el mismo crédito no se puede usar dos veces. Usted puede consultar el saldo de un cliente en la pestaña `Special Accounts` aunque este olvide la tarjeta.
:::

Cuando una cuenta especial ya no se necesite, como la de un préstamo que se ha devuelto, edítela y marque `Inactive`. No se puede eliminar mientras haya transacciones que hagan referencia a ella.

## ¿Cuenta especial u otra cosa?

| Usted necesita | Use |
|---|---|
| Uno o dos préstamos | Basta con una cuenta de pasivo simple en el catálogo de cuentas |
| Muchos saldos del mismo tipo | Cuentas especiales |
| Un saldo por propietario | [Cuentas de capital](/assets/capital-accounts/) |
| Un saldo por cliente por bienes y servicios | [Clientes](/sales/customers/) |
| Un pago anticipado de un cliente a cuenta de una factura | La propia cuenta del cliente: consulte [Cobrar](/sales/getting-paid/) |
