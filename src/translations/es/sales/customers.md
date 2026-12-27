---
title: "Clientes"
description: "Añada las personas y empresas a las que vende a crédito, consulte cuánto debe cada una y envíe estados de cuenta."
sourceHash: "810b109ce1fd"
---
En Manager, un cliente es alguien a quien usted envía facturas y que paga más adelante. No hace falta una ficha de cliente para quien paga en el momento: registre un [recibo](/banking/receipts-and-payments/) y escriba su nombre.

Active la pestaña `Customers` con `Customize`.

## Añadir un cliente

Abra `Customers`, haga clic en `New Customer`, complete el formulario y haga clic en `Create`.

| Campo | Para qué sirve |
|---|---|
| `Name` | El nombre del cliente, que se imprime en los documentos |
| `Code` | Opcional. Al elegir el cliente puede escribir el código en lugar del nombre |
| `Credit limit` | Lo máximo que está dispuesto a que le deban. Manager muestra cuánto crédito queda. No le impide facturar por encima del límite |
| `Currency` | Aparece si tiene monedas extranjeras. Todas las cotizaciones, órdenes, facturas y notas de crédito de este cliente estarán en esa moneda |
| `Billing address` | Se rellena automáticamente en cotizaciones, órdenes, facturas y notas de crédito |
| `Delivery address` | Se rellena en las notas de entrega. Aparece si usa la pestaña `Delivery Notes` |
| `Email` | Se usa cuando envía un documento al cliente por correo electrónico |
| `Division` | Aparece si usa divisiones |
| `Control account` | Aparece si ha creado cuentas de control personalizadas para clientes |
| `Autofill` → `Sales Invoice` → `Due date` | Sus condiciones de pago para este cliente, por ejemplo `Net` 30 `Days`. Las facturas nuevas del cliente empiezan con estas condiciones |
| `Autofill` → `Billable Time` → `Hourly rate` | Aparece si usa el tiempo facturable |
| `Inactive` | Oculta al cliente de las listas. El historial se conserva |

::: tip Para qué sirven los códigos
El campo `Code` permite distinguir a dos clientes con el mismo nombre. También le permite dar de alta cada departamento o sucursal de un cliente grande como un cliente independiente, cada uno con sus propias facturas y su propio saldo.
:::

Para cualquier otro dato que quiera guardar de un cliente, como una ruta de reparto o una zona de ventas, añada un [campo personalizado](/customize/custom-fields/).

Un cliente nuevo no debe nada. Si un cliente ya le debía dinero cuando usted empezó a usar Manager, introduzca sus facturas pendientes de pago: consulte [Saldos iniciales](/accountants/starting-balances/).

## Eliminar un cliente

Solo puede eliminar un cliente mientras nada haga referencia a él: `Edit` y luego `Delete`. Cuando un cliente ya tiene facturas u otras transacciones, Manager se niega y enumera lo que hace referencia a él. En ese caso, marque `Inactive`. Desmárquelo si el cliente vuelve.

## Leer la lista

Use `Edit columns` para elegir las columnas. Las más útiles:

| Columna | Significado |
|---|---|
| `Accounts receivable` | Lo que el cliente le debe ahora, en la moneda del cliente. Haga clic para ver las transacciones que lo componen |
| `Status` | `Paid` cuando el saldo es cero, `Unpaid` cuando el cliente le debe a usted, `Overpaid` cuando usted le debe al cliente |
| `Available credit` | `Credit limit` menos `Accounts receivable`. Vacío si no se ha fijado un límite |
| `Uninvoiced` | Tiempo facturable y gastos facturables del cliente que todavía no ha facturado. Haga clic para facturarlos |
| `Qty to deliver` | Mercancía que ha facturado al cliente pero que aún no ha entregado |
| `Qty to invoice` | Mercancía que ha entregado al cliente pero que aún no ha facturado |
| `Withholding tax receivable` | Impuesto que el cliente retuvo de los pagos y por el que usted espera un certificado |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Cuántos documentos de cada tipo tiene el cliente. Haga clic en un número para verlos |

El total de la columna `Accounts receivable` es la línea `Accounts receivable` de su estado de situación financiera.

## Un cliente con saldo a su favor

`Overpaid` y un importe negativo en `Accounts receivable` significan que usted le debe al cliente. Esto ocurre cuando:

- el cliente pagó un anticipo antes de que usted facturara,
- pagó dos veces o pagó de más, o
- usted emitió una nota de crédito después de que el cliente hubiera pagado.

El saldo a favor se consume automáticamente con su siguiente factura. Si prefiere devolver el dinero, consulte [Notas de crédito y reembolsos](/sales/credit-notes/).

## Estados de cuenta

Un estado de cuenta es un resumen que usted envía a un cliente para recordarle lo que debe. Hay dos tipos, ambos en `Reports`:

| Informe | Muestra | Úselo |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Cada factura pendiente de pago, con su fecha de vencimiento y su saldo | Para reclamar el pago |
| `Customer Statements (Transactions)` | Todas las facturas, notas de crédito y pagos de un período, con un saldo acumulado | Cuando un cliente quiere cotejar sus registros con los de usted |

Haga clic en el informe, luego en `New Report`, elija el cliente y las fechas, y haga clic en `Create`. Desde el estado de cuenta puede usar `Print`, generar un `PDF` o enviarlo con `Email`.

Un estado de cuenta no tiene ningún efecto en su contabilidad. En un estado de cuenta de transacciones, las facturas son débitos (el cliente debe más) y los pagos son créditos (el cliente debe menos).

::: note Las ventas al contado no aparecen en los estados de cuenta
Un estado de cuenta muestra lo que pasó por el saldo de `Accounts receivable` del cliente. Una venta registrada solo como un recibo a una cuenta de ingresos nunca tocó ese saldo, así que no aparece, aunque usted haya elegido al cliente en `Paid by`.
:::

## Quién le debe y con cuánto retraso

`Reports` → `Aged Receivables` enumera las facturas pendientes de pago según su retraso. Revíselo cada semana. Consulte [Todos los informes](/reports/all-reports/).

## Portal del cliente

En las ediciones de servidor y en la nube puede permitir que un cliente consulte sus propios documentos en línea.

### Crear un portal

Vaya a `Settings` → `Customer Portals`, haga clic en `New Customer Portal`, elija el cliente y marque lo que podrá ver: cotizaciones de ventas, órdenes de venta, facturas de venta, notas de crédito, notas de entrega.

### Dar acceso al cliente

No hay nombre de usuario ni contraseña. El portal es una dirección web que contiene un identificador aleatorio largo, y quien tenga la dirección puede abrirlo.

1. En `Settings` → `Customer Portals`, haga clic en `View` en el portal.
2. El campo `Customer Portal` muestra un enlace, `Go to Customer Portal`. Copie la dirección del enlace.
3. Envíe la dirección al cliente.

### Lo que ve el cliente

- Una página `Summary` con su nombre, dirección de facturación, dirección de entrega y correo electrónico, tal como usted los tiene registrados.
- Una lista por cada tipo de documento que usted marcó. La lista de facturas muestra el total de cada factura, su saldo adeudado y si está pagada.
- Cada documento se puede abrir e imprimir.

El portal es de solo lectura. El cliente no puede cambiar nada y no puede ver recibos, estados de cuenta ni informes. Lee sus datos en tiempo real, así que una factura nueva o modificada aparece la próxima vez que el cliente entre.

### Cosas que conviene saber

- El navegador del cliente debe poder conectarse a su Manager. En la edición en la nube siempre es así. En la edición de servidor, su servidor debe ser accesible desde internet. En la edición de escritorio, el enlace solo se abre en su propia computadora.
- Para cambiar lo que ve el cliente, edite el portal y marque o desmarque tipos de documento.
- Para cerrar el portal, edítelo y haga clic en `Delete`. La dirección deja de funcionar de inmediato.

::: warning Trate el enlace como una llave
Cualquiera que consiga la dirección ve los mismos documentos, con sus precios. No se puede adivinar, pero sí se puede reenviar. Marque solo los tipos de documento que el cliente necesita y elimine el portal si la dirección acaba en manos equivocadas.
:::

## Un proveedor que también es cliente

Créelo una vez en cada pestaña. Desde la pantalla `View` de un cliente, `Copy to` → `New Supplier` copia los datos. Sus dos saldos se llevan por separado. Para compensar uno con el otro, consulte [Pagar a los proveedores](/purchases/paying-suppliers/).
