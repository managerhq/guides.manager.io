---
title: "Correo electrónico"
description: "Envíe facturas, estados de cuenta y recibos de nómina directamente desde Manager. Cómo configurar el servidor de correo y redactar plantillas."
sourceHash: "ade6c2793dca"
---
Una vez configurado el correo electrónico, aparece un botón `Email` en los documentos e informes. Al hacer clic en él se abre un mensaje con el documento adjunto en PDF, listo para enviar.

## Configuración

Vaya a `Settings` → `Email Settings` → `SMTP server`.

Elija una opción en `Protocol`:

### SMTP

Use el servidor de correo saliente de su propio proveedor de correo electrónico. Los mensajes salen de su propia dirección.

| Campo | Qué introducir |
|---|---|
| Servidor | El servidor de correo saliente de su proveedor, por ejemplo `smtp.gmail.com` |
| `Port` | 465, 587 o 25, según indique su proveedor |
| `Username` | Normalmente, su dirección de correo electrónico completa |
| `Password` | La contraseña de su correo electrónico, o una contraseña de aplicación |
| `Email address` | Solo si su nombre de usuario no es una dirección de correo electrónico |

Las páginas de ayuda de su proveedor de correo indican estos datos en «Configuración SMTP».

Opciones:

- `Send a copy of every email to this address`: le deja constancia en su propio buzón.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: solo para un servidor de correo propio con un certificado autofirmado. Déjela sin marcar para Gmail, Outlook y otros proveedores.

Su proveedor puede limitar la cantidad de mensajes que usted puede enviar al día. Si envía muchos, o quiere mantener las facturas separadas de su correo personal, use para Manager un buzón aparte o un servicio de retransmisión de correo.

::: warning Gmail, Yahoo, Outlook y el inicio de sesión en dos pasos
Los proveedores que usan la verificación en dos pasos no aceptarán aquí su contraseña normal. Cree una **contraseña de aplicación** en la configuración de seguridad de su cuenta de correo y use esa.
:::

### HTTP

Envía a través de un servicio de retransmisión por la web en lugar de su propio servidor de correo. Introduzca la dirección del servicio y una dirección `Reply-to` para que las respuestas le lleguen a usted. Manager mantiene un servicio público gratuito en `email.manager.io`. Es útil cuando su red bloquea SMTP o cuando no quiere configurar un buzón.

### Pruébelo

Use el botón `Test email settings` antes de hacer clic en `Update`. Si la prueba falla, el mensaje suele indicar el motivo: contraseña incorrecta, puerto incorrecto o que el proveedor rechaza el inicio de sesión.

## Enviar un documento

1. Abra el documento o informe con `View`.
2. Haga clic en `Email`.
3. El campo `To` se rellena con el campo `Email` del cliente, proveedor o empleado. Para enviar a varias personas, separe las direcciones con comas o punto y coma.
4. Revise el campo `Subject` y el mensaje. Puede cambiar ambos solo para este correo.
5. Haga clic en `Send`.

El documento se adjunta en PDF. Junto al mensaje se muestra una vista previa del PDF, así que usted ve exactamente lo que recibe el destinatario.

El mensaje se envía como texto con formato. Los saltos de línea se conservan y funciona el Markdown sencillo: `**bold**` se envía en negrita.

### Enviar archivos de respaldo junto con el documento

Los archivos adjuntos al registro pueden ir en el mismo correo. Adjúntelos primero, en la pantalla de visualización del documento: consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/). La pantalla del correo muestra entonces cada archivo con una casilla, junto al PDF. Marque los que quiera incluir.

::: example
Usted envía por correo una cotización de ventas de una instalación de iluminación. El plano y las condiciones del contrato están adjuntos a la cotización, así que marca ambos, y el cliente recibe tres archivos: la cotización, el plano y las condiciones.
:::

## Plantillas

Para no tener que escribir el mismo mensaje cada vez, defina un asunto y un mensaje predeterminados para cada tipo de documento.

Vaya a `Settings` → `Email Settings` → `Email Templates`. Hay una plantilla para cotizaciones, órdenes y facturas de venta, notas de crédito, notas de entrega, estados de cuenta de clientes, cotizaciones, órdenes y facturas de compra, notas de débito, recibos, pagos y recibos de nómina. Cada una aparece en la lista cuando su pestaña está activada.

Cada plantilla tiene un campo `Subject` y un campo `Message body`. Aun así, puede cambiar ambos en cada correo antes de enviarlo.

Al crear el correo se sustituye un marcador: `{{reference}}`, el número de referencia del documento. Escríbalo exactamente así, sin espacios dentro de las llaves. Funciona en el asunto y en el mensaje.

::: example Una plantilla de factura de venta
**Asunto:** Factura {{reference}} de Northwind Traders

**Mensaje:**
Estimado cliente:

Le enviamos adjunta su factura. Los datos de pago figuran al pie de la factura.

Gracias por su preferencia.
:::

No hay marcadores para el nombre del cliente ni para el importe. Use una redacción general, o añada el nombre a mano antes de enviar.

Todo lo que no tiene plantilla, como un informe financiero, empieza con su título como asunto y un mensaje vacío.

## El registro de correos enviados

Cada mensaje enviado queda registrado. Abra `Emails`, en la parte superior derecha de la empresa, para ver qué se envió, a quién y cuándo. Si varios usuarios envían correos, una lista desplegable filtra la lista por usuario. `View` muestra el mensaje tal como se envió. Los correos enviados no se pueden editar.

El registro muestra que Manager entregó el mensaje al servidor de correo. No le indica si el destinatario lo abrió.

## Enviar muchos a la vez

No hay un botón para «enviar todas» las facturas por correo de una vez. Para enviar estados de cuenta a todos los clientes, abra cada estado de cuenta y envíelo. Para imprimir en lote, `Batch View` muestra muchos documentos en una sola página: consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

## Si los correos no llegan

| Síntoma | Compruebe |
|---|---|
| La prueba falla con un error de inicio de sesión | Nombre de usuario, contraseña, contraseña de aplicación |
| La prueba falla con un error de conexión | Nombre del servidor y puerto. Su red o su proveedor de internet puede bloquear el puerto: pruebe con el 587 |
| Se envió, pero los clientes no lo reciben | Su carpeta de correo no deseado. Enviar desde una dirección de su propio dominio a través de su propio proveedor ofrece la mejor entrega |
| No aparece el botón `Email` | La configuración del correo electrónico aún no se ha guardado |
