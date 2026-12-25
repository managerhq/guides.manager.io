---
title: "Configurar las monedas"
description: "Establece la moneda base, añade monedas extranjeras e introduce tipos de cambio."
sourceHash: "679d68fe80f9"
---
La configuración de las monedas está en `Settings` → `Currencies`. Tiene tres partes: `Base Currency`, `Foreign Currencies` y `Exchange Rates`.

## Moneda base

La moneda en la que están tu contabilidad y tus informes. Normalmente, la moneda del país en el que operas y pagas impuestos.

Abre `Base Currency` y rellena:

| Campo | Ejemplo |
|---|---|
| `Code` | USD |
| `Name` | Dólar estadounidense |
| Símbolo antes del importe | $ |
| Símbolo después del importe | (vacío) |
| Decimales | 2 |

::: warning Establécela una sola vez
Elige la moneda base antes de introducir transacciones y no la cambies después. Cambiar más tarde el código o los decimales no convierte ningún importe.
:::

## Monedas extranjeras

Abre `Foreign Currencies` y haz clic en `New Foreign Currency` por cada moneda con la que trabajes. Los campos son los mismos que los de la moneda base.

Marca una moneda como `Inactive` cuando dejes de usarla.

Al añadir la primera moneda extranjera se crea la cuenta `Foreign exchange gains (losses)` y aparecen los campos de moneda en las cuentas bancarias, los clientes, los proveedores, los trabajadores y las cuentas especiales.

## Tipos de cambio

Abre `Exchange Rates` y haz clic en `New Exchange Rate`.

| Campo | Qué introducir |
|---|---|
| `Date` | La fecha a partir de la cual se aplica el tipo de cambio |
| `Currency` | La moneda extranjera |
| `Exchange rate` | Cuántas unidades de la moneda base vale una unidad de la moneda extranjera |

El formulario dice, por ejemplo, `1 EUR = [ ] USD`. Si tienes el tipo de cambio al revés, usa el botón que hay junto al campo para invertirlo, de modo que diga `1 USD = [ ] EUR`.

### Cómo se usan los tipos de cambio

- Un tipo de cambio se aplica **desde su fecha hasta el siguiente tipo de cambio** que introduzcas para esa moneda. No necesitas un tipo de cambio para cada día.
- Cuando un documento necesita un tipo de cambio, Manager toma el más reciente de la fecha del documento o anterior.
- Cuando un informe valora un saldo en moneda extranjera, toma el más reciente de la fecha del informe o anterior.

### Con qué frecuencia introducir tipos de cambio

| Tu situación | Introduce tipos de cambio |
|---|---|
| Unas pocas transacciones en moneda extranjera al año | En la fecha de cada transacción y al cierre del ejercicio |
| Comercio exterior habitual | Como mínimo una vez al mes, a fin de mes |
| Saldos bancarios en moneda extranjera que influyen en tus resultados | Cada vez que elabores informes |

Introduce siempre un tipo de cambio para la **fecha de cierre del ejercicio**, para que el balance de situación valore los saldos en moneda extranjera al tipo de cambio de cierre.

::: warning Si falta el tipo de cambio, se usa 1
Si Manager no encuentra ningún tipo de cambio para una moneda, usa 1: un euro se cuenta como un dólar. Nada te avisa. Si un saldo en moneda extranjera parece completamente disparatado, comprueba que la moneda tiene tipos de cambio.
:::

### Obtener los tipos de cambio

Ve a `Settings` → `Web Services` y activa el servicio de tipos de cambio. Aparece entonces junto a los campos de tipo de cambio un botón de actualización, que obtiene el tipo de cambio de esa fecha.

### Comprobar los tipos de cambio de los documentos

Cada documento conserva el tipo de cambio con el que se guardó. La lista `Exchange Rates` tiene una columna `Transactions` que muestra cuántas transacciones caen en el periodo de cada tipo de cambio. Haz clic en ella para comparar el tipo de cambio propio de cada transacción con el de la tabla, y para actualizarlos en bloque si introdujiste los tipos de cambio tarde.

## Indica quién y qué está en moneda extranjera

En cada uno de estos, elige la moneda en el campo `Currency`:

- [Cuentas bancarias y de efectivo](/banking/bank-accounts/)
- [Clientes](/sales/customers/)
- [Proveedores](/purchases/suppliers/)
- [Trabajadores](/payroll/employees/)
- [Cuentas especiales](/assets/special-accounts/)

Déjalo vacío para la moneda base.

::: warning Elige la moneda antes de la primera transacción
Establece la moneda de un cliente, un proveedor o una cuenta bancaria al crearlos. Si la cambias más tarde, todos los importes existentes de ese registro se reinterpretan como si estuvieran en la nueva moneda.
:::

Un cliente al que se factura en dos monedas necesita dos fichas de cliente, una por moneda.

## Saldos de apertura

Si empiezas con saldos en moneda extranjera, introduce el tipo de cambio de cada moneda en `Settings` → `Starting Balances` → `Exchange Rates`. Convierte los saldos de apertura en moneda extranjera y es el tipo de cambio que se usa hasta que introduzcas uno con fecha. Consulta [Saldos de apertura](/accountants/starting-balances/).
