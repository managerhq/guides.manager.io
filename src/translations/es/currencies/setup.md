---
title: "Configurar las monedas"
description: "Establezca la moneda local, añada monedas extranjeras e introduzca tipos de cambio."
sourceHash: "679d68fe80f9"
---
La configuración de las monedas está en `Settings` → `Currencies`. Tiene tres partes: `Base Currency`, `Foreign Currencies` y `Exchange Rates`.

## Moneda local

Es la moneda en la que están sus libros y sus informes. Normalmente es la moneda del país en el que usted opera y paga impuestos.

Abra `Base Currency` y rellene:

| Campo | Ejemplo |
|---|---|
| `Code` | USD |
| `Name` | Dólar estadounidense |
| Símbolo antes del importe | $ |
| Símbolo después del importe | (vacío) |
| Lugares decimales | 2 |

::: warning Establézcala una sola vez
Elija la moneda local antes de introducir transacciones y no la cambie después. Cambiar más adelante el código o los lugares decimales no convierte ningún importe.
:::

## Monedas extranjeras

Abra `Foreign Currencies` y haga clic en `New Foreign Currency` para cada moneda con la que opere. Los campos son los mismos que los de la moneda local.

Marque una moneda como `Inactive` cuando deje de usarla.

Al añadir la primera moneda extranjera se crea la cuenta `Foreign exchange gains (losses)` y aparecen campos de moneda en las cuentas bancarias, los clientes, los proveedores, los empleados y las cuentas especiales.

## Tipos de cambio

Abra `Exchange Rates` y haga clic en `New Exchange Rate`.

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha a partir de la cual se aplica el tipo de cambio |
| `Currency` | La moneda extranjera |
| `Exchange rate` | Cuántas unidades de moneda local vale una unidad de la moneda extranjera |

El formulario dice, por ejemplo, `1 EUR = [ ] USD`. Si tiene el tipo de cambio expresado al revés, use el botón que hay junto al campo para invertirlo, de modo que diga `1 USD = [ ] EUR`.

### Cómo se usan los tipos de cambio

- Un tipo de cambio se aplica **desde su fecha hasta el siguiente tipo de cambio** que usted introduzca para esa moneda. No necesita un tipo de cambio para cada día.
- Cuando un documento necesita un tipo de cambio, Manager toma el más reciente en la fecha del documento o antes.
- Cuando un informe valora un saldo en moneda extranjera, toma el más reciente en la fecha del informe o antes.

### Con qué frecuencia introducir tipos de cambio

| Su situación | Introduzca tipos de cambio |
|---|---|
| Unas pocas transacciones en moneda extranjera al año | En la fecha de cada transacción y al cierre del ejercicio |
| Comercio exterior habitual | Como mínimo cada mes, a fin de mes |
| Saldos bancarios en moneda extranjera que pesan en sus resultados | Cada vez que genere informes |

Introduzca siempre un tipo de cambio para la **fecha de cierre de su ejercicio**, para que el estado de situación financiera valore los saldos en moneda extranjera al tipo de cambio de cierre.

::: warning Si falta el tipo de cambio, se usa 1
Si Manager no encuentra ningún tipo de cambio para una moneda, usa 1: un euro se cuenta como un dólar. Nada le avisa de ello. Si un saldo en moneda extranjera parece completamente erróneo, compruebe que la moneda tiene tipos de cambio.
:::

### Obtener los tipos de cambio

Vaya a `Settings` → `Web Services` y active el servicio de tipos de cambio. Junto a los campos de tipo de cambio aparece entonces un botón de actualización, que obtiene el tipo de cambio de esa fecha.

### Comprobar los tipos de cambio de los documentos

Cada documento conserva el tipo de cambio con el que se guardó. La lista `Exchange Rates` tiene una columna `Transactions` que muestra cuántas transacciones caen en el período de cada tipo de cambio. Haga clic en ella para comparar el tipo de cambio propio de cada transacción con el de la tabla, y para actualizarlos en bloque si introdujo los tipos de cambio con retraso.

## Indique quién y qué está en moneda extranjera

En cada uno de los siguientes, elija la moneda en el campo `Currency`:

- [Cuentas bancarias y de efectivo](/banking/bank-accounts/)
- [Clientes](/sales/customers/)
- [Proveedores](/purchases/suppliers/)
- [Empleados](/payroll/employees/)
- [Cuentas especiales](/assets/special-accounts/)

Déjelo vacío para la moneda local.

::: warning Elija la moneda antes de la primera transacción
Establezca la moneda de un cliente, de un proveedor o de una cuenta bancaria en el momento de crearlos. Si la cambia después, todos los importes existentes de ese registro se reinterpretan como si estuvieran en la nueva moneda.
:::

Un cliente al que se factura en dos monedas necesita dos fichas de cliente, una por moneda.

## Saldos iniciales

Si empieza con saldos en moneda extranjera, introduzca el tipo de cambio de cada moneda en `Settings` → `Starting Balances` → `Exchange Rates`. Ese tipo de cambio convierte los saldos iniciales en moneda extranjera y es el que se usa hasta que usted introduzca uno con fecha. Consulte [Saldos iniciales](/accountants/starting-balances/).
