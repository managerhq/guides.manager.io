---
title: "Cuentas de control"
description: "Las líneas del balance que totalizan tus clientes, proveedores, cuentas bancarias y demás libros auxiliares, y cómo desglosarlas."
sourceHash: "9ddcd3f29660"
---
Una cuenta de control es una línea del balance de situación que representa muchos saldos individuales.

::: owner
`Accounts receivable` en tu balance dice que los clientes te deben 12,400 en total. No dice quién. Eso lo dice la pestaña `Customers`: cada cliente tiene su propio saldo, y los saldos suman 12,400. La línea del balance es la cuenta de control. La lista de clientes que hay detrás se llama libro auxiliar.
:::

## Las cuentas de control que crea Manager

| Libro auxiliar (pestaña) | Cuenta de control por defecto | Dónde está |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Activo |
| `Customers` | `Accounts receivable` | Activo |
| `Suppliers` | `Accounts payable` | Pasivo |
| `Inventory Items` | `Inventory on hand` | Activo |
| `Fixed Assets` | `Fixed assets, at cost` y `Fixed assets, accumulated depreciation` | Activo |
| `Intangible Assets` | `Intangible assets, at cost` y `Intangible assets, accumulated amortization` | Activo |
| `Investments` | `Investments` | Activo |
| `Employees` | `Employee clearing account` | Pasivo |
| `Capital Accounts` | `Capital Accounts` | Patrimonio neto |
| `Special Accounts` | `Special Accounts` | Activo |

Cada una aparece cuando añades el primer registro en su pestaña.

## Usar una cuenta de control en una transacción

Cuando eliges una cuenta de control en una línea, Manager te pregunta a qué subcuenta te refieres:

- `Accounts receivable` pide el campo `Customer` y, opcionalmente, `Invoice`.
- `Accounts payable` pide el campo `Supplier` y, opcionalmente, `Invoice`.
- `Fixed assets, at cost` pide el campo `Fixed asset`.
- `Capital Accounts` pide la cuenta de capital.
- `Employee clearing account` pide el campo `Employee`.

Si dejas la subcuenta vacía, Manager no puede saber de quién es el saldo que debe cambiar y lleva el importe a `Suspense`.

## Por qué puedes querer más de una

Por defecto tienes una línea por libro auxiliar. A veces no basta:

| Situación | Cuentas de control personalizadas que crear |
|---|---|
| Una tarjeta de crédito es una deuda, no un activo | Una cuenta de control de pasivo «Tarjetas de crédito» para cuentas bancarias |
| Quieres cada banco en su propia línea | Una cuenta de control por banco |
| Préstamos a partes vinculadas y de partes vinculadas, llevados como cuentas especiales | «Préstamos a cobrar» en el activo y «Préstamos a pagar» en el pasivo |
| Vehículos y maquinaria por separado | «Vehículos, a coste», «Maquinaria, a coste» y las cuentas de amortización acumulada correspondientes |
| Materias primas y productos terminados por separado | Dos cuentas de control de existencias |
| Deudores comerciales y no comerciales | Dos cuentas de control de clientes |
| Sueldos pendientes de pago y préstamos al personal | Dos cuentas de control de trabajadores |

## Crear una cuenta de control personalizada

1. Ve a `Settings` → `Control Accounts`.
2. Elige la clase de libro auxiliar a la que corresponde.
3. Haz clic en `New Control Account`.
4. Introduce un nombre en `Name`, opcionalmente un código en `Code`, y elige en `Group` el grupo del balance al que pertenece. Haz clic en `Create`.

## Asignarle registros

En cuanto existe al menos una cuenta de control personalizada para un libro auxiliar, todos los registros de ese libro auxiliar tienen en su formulario un campo `Control account`.

1. Abre el registro con `Edit`: la cuenta bancaria, el cliente, el inmovilizado material, etcétera.
2. Elige la cuenta de control en `Control account`.
3. Haz clic en `Update`.

Si dejas el campo vacío, el registro sigue en la cuenta de control por defecto. El inmovilizado material tiene dos campos, uno para el coste y otro para la amortización acumulada.

Todas las transacciones del registro, pasadas y futuras, pasan de golpe a la nueva cuenta de control. Si ya ningún registro usa la cuenta de control por defecto, esta desaparece del cuadro de cuentas. Sigue siendo la cuenta por defecto: un registro nuevo con el campo `Control account` vacío la hace volver.

::: example Inmovilizado material por categorías
Una empresa quiere los terrenos y construcciones, los vehículos y el mobiliario en líneas separadas, cada una con su propia amortización acumulada.

1. En `Settings` → `Control Accounts`, crea tres cuentas de control para el inmovilizado material a coste: «Terrenos y construcciones», «Vehículos» y «Mobiliario».
2. Crea otras tres para la amortización acumulada: «Terrenos y construcciones, amortización acumulada» y lo mismo para las otras dos.
3. Pon las seis en el mismo grupo del balance, de modo que cada línea de coste quede junto a su línea de amortización.
4. Edita cada activo en la pestaña `Fixed Assets` y elige sus dos cuentas de control.
:::

::: example Una tarjeta de crédito
1. `Settings` → `Control Accounts`, clase cuentas bancarias, `New Control Account`, nombre «Tarjetas de crédito», grupo `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nombre «Visa de empresa», `Control account` «Tarjetas de crédito».
3. Registra las compras con la tarjeta como pagos desde «Visa de empresa». Registra la liquidación de la tarjeta como una transferencia desde tu cuenta bancaria a «Visa de empresa».

El saldo de la tarjeta aparece ahora en el pasivo.
:::

## Cuando ya no necesitas una

Abre la cuenta de control con `Edit` y marca `Inactive`. Queda oculta en las listas de selección y conserva su historial. Solo se pueden desactivar las cuentas de control que has creado tú, no las integradas.
