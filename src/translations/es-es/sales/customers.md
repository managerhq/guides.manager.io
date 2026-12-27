---
title: "Clientes"
description: "Da de alta a las personas y empresas a las que vendes a crédito, consulta cuánto te debe cada una y envía extractos."
sourceHash: "810b109ce1fd"
---
En Manager, un cliente es alguien a quien envías facturas y que paga más adelante. No hace falta una ficha de cliente para quien paga en el momento: registra un [cobro](/banking/receipts-and-payments/) y escribe su nombre.

Activa la pestaña `Customers` con `Customize`.

## Añadir un cliente

Abre `Customers`, haz clic en `New Customer`, rellena el formulario y haz clic en `Create`.

| Campo | Para qué sirve |
|---|---|
| `Name` | El nombre del cliente, que se imprime en los documentos |
| `Code` | Opcional. Al elegir el cliente puedes escribir el código en lugar del nombre |
| `Credit limit` | Lo máximo que estás dispuesto a que te deban. Manager muestra cuánto crédito queda. No te impide facturar por encima del límite |
| `Currency` | Aparece si tienes monedas extranjeras. Todos los presupuestos, pedidos, facturas y notas de crédito de este cliente estarán en esa moneda |
| `Billing address` | Se rellena automáticamente en presupuestos, pedidos, facturas y notas de crédito |
| `Delivery address` | Se rellena en los albaranes de entrega. Aparece si usas la pestaña `Delivery Notes` |
| `Email` | Se usa cuando envías un documento al cliente por correo electrónico |
| `Division` | Aparece si usas divisiones |
| `Control account` | Aparece si has creado cuentas de control personalizadas para clientes |
| `Autofill` → `Sales Invoice` → `Due date` | Tus condiciones de pago para este cliente, por ejemplo `Net` 30 `Days`. Las facturas nuevas del cliente empiezan con estas condiciones |
| `Autofill` → `Billable Time` → `Hourly rate` | Aparece si usas el tiempo facturable |
| `Inactive` | Oculta al cliente de las listas. El historial se conserva |

::: tip Para qué sirven los códigos
El campo `Code` permite distinguir a dos clientes con el mismo nombre. También te permite dar de alta cada departamento o sucursal de un cliente grande como un cliente independiente, cada uno con sus propias facturas y su propio saldo.
:::

Para cualquier otro dato que quieras guardar de un cliente, como una ruta de reparto o una zona de ventas, añade un [campo personalizado](/customize/custom-fields/).

Un cliente nuevo no debe nada. Si un cliente ya te debía dinero cuando empezaste a usar Manager, introduce sus facturas pendientes de cobro: consulta [Saldos de apertura](/accountants/starting-balances/).

## Eliminar un cliente

Solo puedes eliminar un cliente mientras nada haga referencia a él: `Edit` y luego `Delete`. Cuando un cliente ya tiene facturas u otras transacciones, Manager se niega y enumera lo que hace referencia a él. En ese caso, marca `Inactive`. Desmárcalo si el cliente vuelve.

## Leer la lista

Usa `Edit columns` para elegir las columnas. Las más útiles:

| Columna | Significado |
|---|---|
| `Accounts receivable` | Lo que el cliente te debe ahora, en la moneda del cliente. Haz clic para ver las transacciones que lo componen |
| `Status` | `Paid` cuando el saldo es cero, `Unpaid` cuando el cliente te debe a ti, `Overpaid` cuando eres tú quien le debe al cliente |
| `Available credit` | `Credit limit` menos `Accounts receivable`. Vacío si no se ha fijado un límite |
| `Uninvoiced` | Tiempo facturable y gastos facturables del cliente que todavía no has facturado. Haz clic para facturarlos |
| `Qty to deliver` | Mercancía que has facturado al cliente pero que aún no has entregado |
| `Qty to invoice` | Mercancía que has entregado al cliente pero que aún no has facturado |
| `Withholding tax receivable` | Impuesto que el cliente retuvo de sus pagos y por el que estás esperando un certificado |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Cuántos documentos de cada tipo tiene el cliente. Haz clic en un número para verlos |

El total de la columna `Accounts receivable` es la línea `Accounts receivable` de tu balance de situación.

## Un cliente con saldo a su favor

`Overpaid` y un importe negativo en `Accounts receivable` significan que le debes dinero al cliente. Esto ocurre cuando:

- el cliente pagó un anticipo antes de que le facturaras,
- pagó dos veces o pagó de más, o
- emitiste una nota de crédito después de que el cliente hubiera pagado.

El saldo a favor se consume automáticamente con su siguiente factura. Si prefieres devolver el dinero, consulta [Notas de crédito y reembolsos](/sales/credit-notes/).

## Extractos

Un extracto es un resumen que envías a un cliente para recordarle lo que debe. Hay dos tipos, ambos en `Reports`:

| Informe | Muestra | Úsalo |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Cada factura pendiente de cobro, con su fecha de vencimiento y su saldo | Para reclamar el pago |
| `Customer Statements (Transactions)` | Todas las facturas, notas de crédito y pagos de un periodo, con un saldo acumulado | Cuando un cliente quiere cotejar sus registros con los tuyos |

Haz clic en el informe, luego en `New Report`, elige el cliente y las fechas, y haz clic en `Create`. Desde el extracto puedes imprimirlo con `Print`, generar un `PDF` o enviarlo con `Email`.

Un extracto no tiene ningún efecto en tu contabilidad. En un extracto de transacciones, las facturas van al debe (el cliente debe más) y los pagos al haber (el cliente debe menos).

::: note Las ventas al contado no aparecen en los extractos
Un extracto muestra lo que ha pasado por el saldo de `Accounts receivable` del cliente. Una venta registrada solo como un cobro en una cuenta de ingresos nunca tocó ese saldo, así que no aparece, aunque hayas elegido al cliente en `Paid by`.
:::

## Quién te debe y con cuánto retraso

`Reports` → `Aged Receivables` enumera las facturas pendientes de cobro según el retraso que llevan. Revísalo cada semana. Consulta [Todos los informes](/reports/all-reports/).

## Portal del cliente

En las ediciones de servidor y en la nube puedes permitir que un cliente consulte sus propios documentos en línea.

### Crear un portal

Ve a `Settings` → `Customer Portals`, haz clic en `New Customer Portal`, elige el cliente y marca lo que podrá ver: presupuestos de ventas, pedidos de venta, facturas de venta, notas de crédito, albaranes de entrega.

### Dar acceso al cliente

No hay nombre de usuario ni contraseña. El portal es una dirección web que contiene un identificador aleatorio largo, y quien tenga la dirección puede abrirlo.

1. En `Settings` → `Customer Portals`, haz clic en `View` en el portal.
2. El campo `Customer Portal` muestra un enlace, `Go to Customer Portal`. Copia la dirección del enlace.
3. Envía la dirección al cliente.

### Lo que ve el cliente

- Una página `Summary` con su nombre, dirección de facturación, dirección de entrega y correo electrónico, tal como los tienes registrados.
- Una lista por cada tipo de documento que hayas marcado. La lista de facturas muestra el total de cada factura, su saldo adeudado y si está pagada.
- Cada documento se puede abrir e imprimir.

El portal es de solo lectura. El cliente no puede cambiar nada y no puede ver cobros, extractos ni informes. Lee tus datos en tiempo real, así que una factura nueva o modificada aparece la próxima vez que el cliente entre.

### Cosas que conviene saber

- El navegador del cliente debe poder conectarse a tu Manager. En la edición en la nube siempre es así. En la edición de servidor, tu servidor debe ser accesible desde internet. En la edición de escritorio, el enlace solo se abre en tu propio ordenador.
- Para cambiar lo que ve el cliente, edita el portal y marca o desmarca tipos de documento.
- Para cerrar el portal, edítalo y haz clic en `Delete`. La dirección deja de funcionar de inmediato.

::: warning Trata el enlace como una llave
Cualquiera que consiga la dirección ve los mismos documentos, con tus precios. No se puede adivinar, pero sí se puede reenviar. Marca solo los tipos de documento que el cliente necesita y elimina el portal si la dirección acaba en manos equivocadas.
:::

## Un proveedor que también es cliente

Créalo una vez en cada pestaña. Desde la pantalla `View` de un cliente, `Copy to` → `New Supplier` copia los datos. Sus dos saldos se llevan por separado. Para compensar uno con el otro, consulta [Pagar a proveedores](/purchases/paying-suppliers/).
