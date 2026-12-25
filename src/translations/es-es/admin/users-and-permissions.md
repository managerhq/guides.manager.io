---
title: "Usuarios y permisos"
description: "En las ediciones de servidor y en la nube, da a cada persona su propio inicio de sesión y decide qué puede ver y hacer."
sourceHash: "51271923cc98"
---
La edición de escritorio tiene un solo usuario, que puede hacerlo todo, y no hay inicio de sesión. Allí la pestaña `Users` solo te indica que el acceso multiusuario requiere la edición de servidor o la edición en la nube.

En las **ediciones de servidor y en la nube**, cada persona tiene su propio nombre de usuario y su contraseña, y tú decides lo que puede ver cada una.

## Dos roles

| Rol | Puede |
|---|---|
| `Administrator` | Ver todas las empresas. Añadir y eliminar empresas. Añadir, modificar y eliminar usuarios |
| `Restricted user` | Ver solo las empresas que le asignes y, dentro de cada una, solo lo que le permitas |

Mantén reducido el número de administradores.

El usuario con el nombre de usuario «administrator» viene integrado. Existe siempre y siempre es administrador. Los demás administradores, que añades tú, tienen las mismas facultades.

::: warning Los administradores ven todas las empresas
Si llevas la contabilidad de varios clientes sin relación entre sí en un mismo servidor o en una misma cuenta en la nube, no hagas administradores a los empleados de un cliente: verían a tus otros clientes. A la persona responsable de una empresa dale el rol `Restricted user`, asígnale solo esa empresa y concédele `Full access` a ella.
:::

## Añadir un usuario

1. Haz clic en `Users`, en la barra superior.
2. Haz clic en `New User`.

| Campo | Qué introducir |
|---|---|
| `Name` | El nombre de la persona |
| `Email address` | Necesaria para restablecer la contraseña por correo electrónico |
| `Username` | Lo que escribe para iniciar sesión. Se guarda en minúsculas |
| `Password` | Su primera contraseña. Puede cambiarla |
| `Role` | `Administrator` o `Restricted user` |
| `Businesses` | Para un usuario restringido: qué empresas puede abrir |
| `Enforce multi-factor authentication` | Exige un código de una aplicación de autenticación al iniciar sesión |

3. Haz clic en `Create`.

Un usuario restringido al que se ha asignado una empresa puede abrirla, pero no ve nada dentro hasta que establezcas sus permisos.

Un usuario no tiene por qué ser una sola persona. Un equipo que comparte tareas puede compartir un inicio de sesión, pero entonces `History` no puede decirte cuál de ellos hizo un cambio.

## Establecer los permisos

En la pantalla `Users`, haz clic en una empresa bajo el nombre del usuario. O bien, dentro de la empresa, ve a `Settings` → `User Permissions`.

Elige una opción en `Access type`:

| Tipo de acceso | Da |
|---|---|
| `Full access` | Todo lo que hay en esa empresa, incluidos `Backup`, `History`, `Rename` y `Customize` |
| `Custom access` | Solo lo que marques |

Con `Custom access` marcas **pestañas** concretas, **informes** concretos y **ajustes de configuración** concretos. Para cada pestaña eliges un nivel:

| Nivel | El usuario puede |
|---|---|
| `View` | Mirar |
| `View, Create` | Mirar y añadir |
| `View, Create, Update` | Mirar, añadir y modificar |
| `View, Create, Update, Delete` | Todo en esa pestaña |

Si das acceso a `Bank and Cash Accounts`, también puedes limitar al usuario a determinadas cuentas.

### Quién puede establecer los permisos

Los administradores y cualquier usuario restringido con `Full access` a la empresa. Ese usuario gestiona la empresa por completo, incluidos los permisos de sus demás usuarios, en `Settings` → `User Permissions`: haz clic en `New User Permissions` y escribe con exactitud el valor de `Username` de la persona. Lo que no puede hacer es crear usuarios ni asignarles empresas. Eso solo puede hacerlo un administrador.

Los permisos se guardan dentro de la empresa, asociados al nombre de usuario. Puedes prepararlos antes de que se haya asignado la empresa al usuario. Surten efecto cuando un administrador se la asigna.

Un usuario con `Custom access` no puede abrir `User Permissions`. Si un usuario con acceso total cambia su propio acceso a `Custom access`, no puede volver a cambiarlo. Tiene que hacerlo un administrador.

### Ejemplos

| Persona | Permisos |
|---|---|
| Un auxiliar de ventas que emite facturas | `Customers`: Ver, Crear, Actualizar. `Sales Invoices` y `Sales Quotes`: Ver, Crear, Actualizar. Nada más |
| Un mozo de almacén | `Inventory Items`: Ver. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Ver, Crear |
| Un jefe de producción | `Inventory Items`: Ver. `Production Orders`: Ver, Crear |
| Un gestor de cobros que reclama los pagos | `Customers` y `Sales Invoices`: Ver. `Receipts`: Ver, Crear. `Credit Notes` y `Late Payment Fees`: Ver, Crear, Actualizar. El informe «Cuentas a cobrar vencidas». Sin `Summary` (el resumen) |
| Alguien que lleva los expedientes del personal | Solo `Employees` |
| Un auxiliar contable | La mayoría de las pestañas con Ver, Crear, Actualizar, Eliminar. Los informes. Sin `Settings` → `Lock Date` |
| Tu contable | `Full access` |
| Un propietario que solo quiere mirar | `Summary` y los informes: Ver |

`View, Create` sin `Update` es adecuado para los registros que no deben alterarse una vez introducidos, como los cobros: la persona puede añadir uno, pero tiene que pedir a otra que lo corrija. Las pestañas delicadas, como `Capital Accounts` y `Payslips`, pueden reservarse a los propietarios.

Una persona que no tiene acceso a una pestaña no ve esa pestaña. Una persona sin acceso a `Summary` ni a los informes no puede ver tu beneficio.

## Comprobar lo que ve un usuario

En la pantalla `Users`, `Impersonate` inicia sesión por ti como ese usuario, para que veas exactamente lo que ve él. Cierra la sesión para volver a tu propia cuenta.

## Iniciar sesión

Los usuarios van a la dirección de tu servidor o de tu cuenta en la nube, introducen su nombre de usuario, hacen clic en `Next`, después introducen su contraseña y hacen clic en `Login`.

### Autenticación de múltiples factores

Con `Enforce multi-factor authentication` marcada, al usuario se le muestra un código QR en su siguiente inicio de sesión. Lo escanea con una aplicación de autenticación de su teléfono. A partir de entonces, para iniciar sesión hace falta además el código de seis dígitos de la aplicación.

Actívala al menos para los administradores.

### Contraseñas

- Los usuarios cambian su propia contraseña haciendo clic en su nombre en la barra superior.
- Un administrador puede establecer una contraseña nueva para cualquiera en la pantalla `Users`.
- En la edición de servidor, aparece un enlace `Forgot password?` en la pantalla de inicio de sesión si el servidor se ha configurado para enviar correo electrónico. Consulta [Edición de servidor](/admin/server-edition/).

## Cuando alguien se va

Elimina su usuario en la pantalla `Users` o cambia su contraseña. Lo que introdujo se conserva, y `History` sigue mostrando su nombre junto a ello.

## Quién hizo qué

`History`, arriba a la derecha de cada empresa, registra cada creación, modificación y eliminación con el nombre del usuario y la hora. Consulta [Historial, actualizaciones y mantenimiento](/admin/history-and-updates/).

## Tu logotipo en la pantalla de inicio de sesión

En la pantalla `Users`, el botón con una imagen que hay junto a `New User` te permite subir un logotipo que se muestra en la página de inicio de sesión. El archivo debe ser un PNG de menos de 1 MB.

Hay un único logotipo de inicio de sesión para toda la instalación. Lo ven todos los usuarios de todas las empresas, de modo que una asesoría contable que aloja a sus clientes puede mostrar allí su propio logotipo. No tiene nada que ver con el logotipo impreso en los documentos de una empresa, que se establece en `Settings` → `Business Details`.

## Clientes que consultan sus propias facturas

Esa es otra función distinta: un portal del cliente. Consulta [Clientes](/sales/customers/).
