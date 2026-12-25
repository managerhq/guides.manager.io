---
title: "Cuentas de control"
description: "Las líneas del estado de situación financiera que totalizan sus clientes, proveedores, cuentas bancarias y demás auxiliares, y cómo dividirlas."
sourceHash: "9ddcd3f29660"
---
Una cuenta de control es una sola línea del estado de situación financiera que representa muchos saldos individuales.

::: owner
`Accounts receivable` en su estado de situación financiera dice que los clientes le deben 12,400 en total. No dice quiénes. La pestaña `Customers` sí: cada cliente tiene su propio saldo, y los saldos suman 12,400. La línea del estado de situación financiera es la cuenta de control. La lista de clientes que hay detrás se llama auxiliar.
:::

## Las cuentas de control que crea Manager

| Auxiliar (pestaña) | Cuenta de control predeterminada | Dónde está |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Activos |
| `Customers` | `Accounts receivable` | Activos |
| `Suppliers` | `Accounts payable` | Pasivos |
| `Inventory Items` | `Inventory on hand` | Activos |
| `Fixed Assets` | `Fixed assets, at cost` y `Fixed assets, accumulated depreciation` | Activos |
| `Intangible Assets` | `Intangible assets, at cost` y `Intangible assets, accumulated amortization` | Activos |
| `Investments` | `Investments` | Activos |
| `Employees` | `Employee clearing account` | Pasivos |
| `Capital Accounts` | `Capital Accounts` | Patrimonio |
| `Special Accounts` | `Special Accounts` | Activos |

Cada una aparece cuando usted añade el primer registro en su pestaña.

## Usar una cuenta de control en una transacción

Cuando elige una cuenta de control en una línea, Manager le pregunta a qué subcuenta se refiere:

- `Accounts receivable` pide el campo `Customer` y, opcionalmente, `Invoice`.
- `Accounts payable` pide el campo `Supplier` y, opcionalmente, `Invoice`.
- `Fixed assets, at cost` pide el campo `Fixed asset`.
- `Capital Accounts` pide la cuenta de capital.
- `Employee clearing account` pide el campo `Employee`.

Si deja vacía la subcuenta, Manager no puede saber qué saldo cambiar y lleva el importe a `Suspense`.

## Por qué podría querer más de una

De forma predeterminada tiene una línea por auxiliar. A veces eso no basta:

| Situación | Cuentas de control personalizadas que crear |
|---|---|
| Una tarjeta de crédito es una deuda, no un activo | Una cuenta de control de pasivo «Tarjetas de crédito» para cuentas bancarias |
| Quiere que cada banco se muestre en su propia línea | Una cuenta de control por banco |
| Préstamos a partes relacionadas y de partes relacionadas, llevados como cuentas especiales | «Préstamos por cobrar» en los activos y «Préstamos por pagar» en los pasivos |
| Vehículos y maquinaria por separado | «Vehículos, al costo», «Maquinaria, al costo» y las cuentas de depreciación acumulada correspondientes |
| Materias primas y productos terminados por separado | Dos cuentas de control de inventario |
| Cuentas por cobrar comerciales y no comerciales | Dos cuentas de control de clientes |
| Sueldos por pagar y préstamos al personal | Dos cuentas de control de empleados |

## Crear una cuenta de control personalizada

1. Vaya a `Settings` → `Control Accounts`.
2. Elija la clase de auxiliar para la que es.
3. Haga clic en `New Control Account`.
4. Introduzca un valor en `Name`, opcionalmente en `Code`, y elija en `Group` el grupo del estado de situación financiera al que pertenece. Haga clic en `Create`.

## Asignarle registros

En cuanto existe al menos una cuenta de control personalizada para un auxiliar, todos los registros de ese auxiliar tienen un campo `Control account` en su formulario.

1. Abra el registro con `Edit`: la cuenta bancaria, el cliente, el activo fijo, etc.
2. Elija la cuenta de control en `Control account`.
3. Haga clic en `Update`.

Si deja el campo vacío, el registro se queda en la cuenta de control predeterminada. Los activos fijos tienen dos campos, uno para el costo y otro para la depreciación acumulada.

Todas las transacciones del registro, pasadas y futuras, pasan de inmediato a la nueva cuenta de control. Si ya ningún registro usa la cuenta de control predeterminada, esta desaparece del catálogo de cuentas. Sigue siendo la predeterminada: un registro nuevo con el campo `Control account` vacío la hace reaparecer.

::: example Activos fijos por categoría
Una empresa quiere los terrenos y edificios, los vehículos y el mobiliario en líneas separadas, cada una con su propia depreciación acumulada.

1. En `Settings` → `Control Accounts`, cree tres cuentas de control para activos fijos al costo: «Terrenos y edificios», «Vehículos» y «Mobiliario».
2. Cree otras tres para la depreciación acumulada: «Terrenos y edificios, depreciación acumulada» y lo mismo para las otras dos.
3. Ponga las seis en el mismo grupo del estado de situación financiera, de modo que cada línea de costo quede junto a su línea de depreciación.
4. Edite cada activo en la pestaña `Fixed Assets` y elija sus dos cuentas de control.
:::

::: example Una tarjeta de crédito
1. `Settings` → `Control Accounts`, clase cuentas bancarias, `New Control Account`, nombre «Tarjetas de crédito», grupo `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nombre «Visa de la empresa», `Control account` «Tarjetas de crédito».
3. Registre las compras con la tarjeta como pagos desde «Visa de la empresa». Registre el pago de la tarjeta como una transferencia entre cuentas desde su cuenta bancaria a «Visa de la empresa».

El saldo de la tarjeta aparece ahora en los pasivos.
:::

## Cuando ya no necesite una

Abra la cuenta de control con `Edit` y marque `Inactive`. Queda oculta en las listas de selección y conserva su historial. Solo se pueden desactivar las cuentas de control que usted creó, no las integradas.
