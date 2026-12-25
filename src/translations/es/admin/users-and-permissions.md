---
title: "Usuarios y permisos"
description: "En las ediciones de servidor y en la nube, dé a cada persona su propio inicio de sesión y decida qué puede ver y hacer."
sourceHash: "51271923cc98"
---
La edición de escritorio tiene un solo usuario, que puede hacerlo todo, y no tiene inicio de sesión. Allí, la pestaña `Users` solo le informa de que el acceso multiusuario requiere la edición de servidor o la edición en la nube.

En las **ediciones de servidor y en la nube**, cada persona tiene su propio nombre de usuario y su contraseña, y usted decide qué puede ver cada una.

## Dos roles

| Rol | Puede |
|---|---|
| `Administrator` | Ver todas las empresas. Añadir y eliminar empresas. Añadir, modificar y eliminar usuarios |
| `Restricted user` | Ver solo las empresas que usted le asigne y, dentro de cada una, solo lo que usted permita |

Mantenga reducido el número de administradores.

El usuario con el nombre de usuario «administrator» viene incorporado. Existe siempre y siempre es administrador. Los demás administradores, que añade usted mismo, tienen las mismas facultades.

::: warning Los administradores ven todas las empresas
Si lleva la contabilidad de varios clientes sin relación entre sí en un mismo servidor o en una misma cuenta en la nube, no haga administradores a los empleados de un cliente: verían a sus otros clientes. Dé a la persona responsable de una empresa el rol `Restricted user`, asígnele solo esa empresa y concédale `Full access` a ella.
:::

## Añadir un usuario

1. Haga clic en `Users` en la barra superior.
2. Haga clic en `New User`.

| Campo | Qué introducir |
|---|---|
| `Name` | El nombre de la persona |
| `Email address` | Necesaria para restablecer la contraseña por correo electrónico |
| `Username` | Lo que la persona escribe para iniciar sesión. Se guarda en minúsculas |
| `Password` | Su primera contraseña. Puede cambiarla |
| `Role` | `Administrator` o `Restricted user` |
| `Businesses` | Para un usuario restringido: qué empresas puede abrir |
| `Enforce multi-factor authentication` | Exige un código de una aplicación de autenticación al iniciar sesión |

3. Haga clic en `Create`.

Un usuario restringido al que se le ha asignado una empresa puede abrirla, pero no ve nada dentro hasta que usted establezca sus permisos.

Un usuario no tiene por qué ser una sola persona. Un equipo que comparte tareas puede compartir un inicio de sesión, pero entonces `History` no puede decirle cuál de sus miembros hizo un cambio.

## Establecer los permisos

En la pantalla `Users`, haga clic en una empresa debajo del nombre del usuario. O bien, dentro de la empresa, vaya a `Settings` → `User Permissions`.

Elija una opción en `Access type`:

| Tipo de acceso | Concede |
|---|---|
| `Full access` | Todo lo que hay en esa empresa, incluidos `Backup`, `History`, `Rename` y `Customize` |
| `Custom access` | Solo lo que usted marque |

Con `Custom access` se marcan una a una las **pestañas**, los **informes** y las opciones de **configuración**. Para cada pestaña se elige un nivel:

| Nivel | El usuario puede |
|---|---|
| `View` | Mirar |
| `View, Create` | Mirar y añadir |
| `View, Create, Update` | Mirar, añadir y modificar |
| `View, Create, Update, Delete` | Todo en esa pestaña |

Si da acceso a `Bank and Cash Accounts`, también puede limitar al usuario a determinadas cuentas.

### Quién puede establecer los permisos

Los administradores y cualquier usuario restringido que tenga `Full access` a la empresa. Ese usuario gestiona la empresa por completo, incluidos los permisos de sus demás usuarios, en `Settings` → `User Permissions`: hace clic en `New User Permissions` y escribe exactamente el `Username` de la persona. Lo que no puede hacer es crear usuarios ni asignarles empresas. Eso solo puede hacerlo un administrador.

Los permisos se guardan dentro de la empresa, asociados al nombre de usuario. Puede prepararlos antes de que al usuario se le haya dado la empresa. Surten efecto cuando un administrador se la asigna.

Un usuario con `Custom access` no puede abrir `User Permissions`. Si un usuario con acceso total cambia su propio acceso a `Custom access`, no puede volver a cambiarlo. Tiene que hacerlo un administrador.

### Ejemplos

| Persona | Permisos |
|---|---|
| Un auxiliar de ventas que emite facturas | `Customers`: Ver, Crear, Actualizar. `Sales Invoices` y `Sales Quotes`: Ver, Crear, Actualizar. Nada más |
| Un empleado de almacén | `Inventory Items`: Ver. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Ver, Crear |
| Un jefe de producción | `Inventory Items`: Ver. `Production Orders`: Ver, Crear |
| Un gestor de cobros que reclama los pagos | `Customers` y `Sales Invoices`: Ver. `Receipts`: Ver, Crear. `Credit Notes` y `Late Payment Fees`: Ver, Crear, Actualizar. El informe de antigüedad de cuentas por cobrar. Sin `Summary` |
| Alguien que se ocupa de los expedientes del personal | Solo `Employees` |
| Un tenedor de libros | La mayoría de las pestañas con Ver, Crear, Actualizar, Eliminar. Informes. Sin `Settings` → `Lock Date` |
| Su contador | `Full access` |
| Un propietario que solo quiere mirar | `Summary` e informes: Ver |

`View, Create` sin `Update` es adecuado para los registros que no deben alterarse una vez introducidos, como los recibos: la persona puede añadir uno, pero tiene que pedir a otra que lo corrija. Las pestañas delicadas, como `Capital Accounts` y `Payslips`, pueden reservarse a los propietarios.

Una persona que no tiene acceso a una pestaña no ve la pestaña. Una persona sin acceso a `Summary` ni a los informes no puede ver su ganancia.

## Comprobar lo que ve un usuario

En la pantalla `Users`, `Impersonate` inicia sesión como ese usuario, para que usted vea exactamente lo que él ve. Cierre la sesión para volver a su propia cuenta.

## Iniciar sesión

Los usuarios van a la dirección de su servidor o de su cuenta en la nube, introducen su nombre de usuario, hacen clic en `Next`, después introducen su contraseña y hacen clic en `Login`.

### Autenticación de múltiples factores

Con `Enforce multi-factor authentication` marcada, al usuario se le muestra un código QR en su siguiente inicio de sesión. Lo escanea con una aplicación de autenticación en su teléfono. A partir de entonces, para iniciar sesión también hace falta el código de seis dígitos de la aplicación.

Actívela al menos para los administradores.

### Contraseñas

- Los usuarios cambian su propia contraseña haciendo clic en su nombre en la barra superior.
- Un administrador puede establecer una contraseña nueva para cualquier usuario en la pantalla `Users`.
- En la edición de servidor aparece un enlace `Forgot password?` en la pantalla de inicio de sesión si el servidor se ha configurado para enviar correo electrónico. Consulte [Edición de servidor](/admin/server-edition/).

## Cuando alguien se va

Elimine su usuario en la pantalla `Users` o cambie su contraseña. Lo que introdujo se conserva, y `History` sigue mostrando su nombre junto a ello.

## Quién hizo qué

`History`, arriba a la derecha de cada empresa, registra cada creación, modificación y eliminación con el nombre del usuario y la hora. Consulte [Historial, actualizaciones y mantenimiento](/admin/history-and-updates/).

## Su logotipo en la pantalla de inicio de sesión

En la pantalla `Users`, el botón con una imagen situado junto a `New User` le permite subir un logotipo que se muestra en la página de inicio de sesión. El archivo debe ser un PNG de menos de 1 MB.

Hay un solo logotipo de inicio de sesión para toda la instalación. Lo ven todos los usuarios de todas las empresas, de modo que un despacho contable que aloja a sus clientes puede mostrar allí su propio logotipo. No tiene nada que ver con el logotipo impreso en los documentos de una empresa, que se establece en `Settings` → `Business Details`.

## Clientes que consultan sus propias facturas

Esa es otra función: un portal del cliente. Consulte [Clientes](/sales/customers/).
