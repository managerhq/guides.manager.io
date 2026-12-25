---
title: "Cuentas de capital"
description: "Lleva el control de lo que cada propietario ha aportado a la empresa, ha retirado y ha ganado."
sourceHash: "7187821dab87"
---
Una cuenta de capital registra la participación de un propietario en la empresa. Úsala para empresarios individuales, socios y miembros de otras empresas similares gestionadas por sus propietarios.

::: owner
La empresa y su propietario van separados en la contabilidad, aunque la ley los trate como uno solo. Cuando pasas dinero tuyo a la cuenta bancaria de la empresa, la empresa no lo ha ganado: te lo debe. Cuando sacas dinero para ti, la empresa no lo ha gastado: te ha devuelto parte de tu participación. Las dos cosas se registran en una cuenta de capital.
:::

## Configuración

1. Activa `Capital Accounts` desde `Customize`.
2. Haz clic en `New Capital Account` e introduce el nombre del propietario. Añade una por cada propietario.

Todas las cuentas de capital se suman en la línea `Capital Accounts`, dentro del patrimonio neto del balance de situación. El saldo de cada una está en la pestaña `Capital Accounts`.

Cuántas necesitas depende de la empresa: una para un empresario individual, una por cada socio en una sociedad de personas, una por cada beneficiario de un fideicomiso, una por cada partícipe de un fondo.

Puedes cambiar el nombre de la línea del balance, por ejemplo a «Capital del propietario» para un empresario individual. Edita la cuenta en `Settings` → `Chart of Accounts`.

Cuando un propietario se marcha, su cuenta de capital no se puede eliminar, porque hay transacciones que hacen referencia a ella. Edítala y marca `Inactive`.

## Registrar las transacciones del propietario

| Qué ha pasado | Registra | Línea |
|---|---|---|
| El propietario aporta dinero a la empresa | Cobro | `Capital Accounts` → el propietario |
| El propietario retira dinero | Pago | `Capital Accounts` → el propietario |
| La empresa paga una factura particular del propietario | Pago | `Capital Accounts` → el propietario |
| El propietario paga un gasto de la empresa de su bolsillo | [Reclamación de gastos](/purchases/expense-claims/) con el propietario en `Paid by` | La cuenta de gasto |
| El propietario se lleva existencias para sí mismo | [Baja de existencias](/inventory/locations-and-write-offs/) | Cuenta: `Capital Accounts` → el propietario |
| Un pago es en parte particular, como una factura de teléfono | Pago con dos líneas | La cuenta de gasto por la parte de la empresa, y `Capital Accounts` → el propietario por el resto |

Ninguna de estas operaciones es un ingreso ni un gasto, así que ninguna cambia el beneficio.

## Subcuentas: ver de qué se compone el saldo

El saldo de una cuenta de capital es una sola cifra. Para ver cómo se compone, usa subcuentas. Ve a `Settings` → `Capital subaccounts` y crea, por ejemplo:

- Aportaciones
- Retiros
- Distribución de beneficios

Las mismas subcuentas valen para todas las cuentas de capital. A partir de entonces, cuando hagas un apunte en `Capital Accounts` elegirás el propietario y la subcuenta.

`Reports` → `Capital Accounts Summary` muestra el saldo inicial de cada propietario, los movimientos por subcuenta y el saldo final.

## El beneficio

El beneficio no se añade automáticamente a las cuentas de capital. Se acumula en `Retained earnings`.

- **Empresario individual:** puedes dejarlo ahí. El patrimonio neto es `Capital Accounts` más `Retained earnings`, y las dos cosas son tuyas.
- **Sociedad de personas:** al cierre del ejercicio, reparte el beneficio entre los socios con un asiento del diario. Así el beneficio no se va amontonando en `Retained earnings` año tras año, y se ve cuánto le corresponde ahora a cada socio.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Reservas | 60,000.00 | |
| Cuentas de capital → Socio A → Distribución de beneficios | | 36,000.00 |
| Cuentas de capital → Socio B → Distribución de beneficios | | 24,000.00 |

Consulta [Cierre del ejercicio](/accountants/year-end/).

## El sueldo del propietario

En muchos países un empresario individual o un socio no puede ser trabajador de su propia empresa, y el dinero que se lleva son retiros, no un sueldo. Regístralo en su cuenta de capital. El administrador de una sociedad que está en nómina es un [trabajador](/payroll/employees/). Pregunta a tu asesor contable cuál es tu caso.

## Sociedades

El patrimonio neto de una sociedad suele estar formado por el capital social y los beneficios acumulados, no por cuentas de capital. Crea una cuenta «Capital social» bajo `Equity` en el cuadro de cuentas. Para la cuenta de préstamo de un administrador o de un socio, usa una [cuenta especial](/assets/special-accounts/) o una cuenta de pasivo.
