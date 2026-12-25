---
title: "Correo electrónico"
description: "Envía facturas, extractos y recibos de nómina directamente desde Manager. Cómo configurar el servidor de correo y redactar plantillas."
sourceHash: "ade6c2793dca"
---
Una vez configurado el correo electrónico, aparece un botón `Email` en los documentos y los informes. Al hacer clic en él se abre un mensaje con el documento adjunto en PDF, listo para enviar.

## Configuración

Ve a `Settings` → `Email Settings` → `SMTP server`.

Elige un `Protocol`:

### SMTP

Usa el servidor de correo saliente de tu propio proveedor de correo. Los mensajes salen de tu propia dirección.

| Campo | Qué introducir |
|---|---|
| Servidor | El servidor de correo saliente de tu proveedor, por ejemplo `smtp.gmail.com` |
| `Port` | 465, 587 o 25, según indique tu proveedor |
| `Username` | Normalmente, tu dirección de correo completa |
| `Password` | La contraseña de tu correo, o una contraseña de aplicación |
| `Email address` | Solo si tu nombre de usuario no es una dirección de correo |

Las páginas de ayuda de tu proveedor de correo recogen estos datos en «Configuración SMTP».

Opciones:

- `Send a copy of every email to this address`: te deja constancia en tu propio buzón.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: solo para un servidor de correo propio con un certificado autofirmado. Déjala sin marcar con Gmail, Outlook y otros proveedores.

Tu proveedor puede limitar el número de mensajes que envías al día. Si envías muchos, o quieres mantener las facturas separadas de tu correo personal, usa para Manager un buzón aparte o un servicio de retransmisión de correo.

::: warning Gmail, Yahoo, Outlook y el inicio de sesión en dos pasos
Los proveedores que usan la verificación en dos pasos no aceptan aquí tu contraseña normal. Crea una **contraseña de aplicación** en los ajustes de seguridad de tu cuenta de correo y usa esa.
:::

### HTTP

Envía a través de un servicio de retransmisión por la web en lugar de tu propio servidor de correo. Introduce la dirección del servicio y una dirección de respuesta en `Reply-to`, para que las respuestas te lleguen a ti. Manager mantiene un servicio público gratuito en `email.manager.io`. Es útil cuando tu red bloquea el SMTP o cuando no quieres configurar un buzón.

### Pruébalo

Usa `Test email settings` antes de hacer clic en `Update`. Si la prueba falla, el mensaje suele decir por qué: contraseña incorrecta, puerto incorrecto o el proveedor rechaza el inicio de sesión.

## Enviar un documento

1. Abre el documento o el informe con `View`.
2. Haz clic en `Email`.
3. El campo `To` se rellena con el campo `Email` del cliente, proveedor o trabajador. Para enviar a varias personas, separa las direcciones con comas o con punto y coma.
4. Revisa el `Subject` y el mensaje. Puedes cambiar ambos solo para este correo.
5. Haz clic en `Send`.

El documento se adjunta en PDF. Junto al mensaje se muestra una vista previa del PDF, así ves exactamente lo que recibe el destinatario.

El mensaje se envía como texto con formato. Los saltos de línea se conservan y funciona el Markdown sencillo: `**bold**` se envía en negrita.

### Enviar archivos justificativos con el documento

Los archivos adjuntos al registro pueden ir en el mismo correo. Adjúntalos antes, en la pantalla de vista del documento: consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/). La pantalla del correo muestra entonces cada archivo con una casilla, junto al PDF. Marca los que quieras incluir.

::: example
Envías por correo un presupuesto para una instalación de iluminación. El plano y las condiciones del contrato están adjuntos al presupuesto, así que marcas los dos, y el cliente recibe tres archivos: el presupuesto, el plano y las condiciones.
:::

## Plantillas

Para no escribir el mismo mensaje cada vez, define un asunto y un mensaje predeterminados para cada clase de documento.

Ve a `Settings` → `Email Settings` → `Email Templates`. Hay una plantilla para presupuestos, pedidos y facturas de venta, notas de crédito, albaranes de entrega, extractos de clientes, presupuestos, pedidos y facturas de compra, notas de débito, cobros, pagos y recibos de nómina. Cada una aparece en la lista una vez activada su pestaña.

Cada plantilla tiene un `Subject` y un `Message body`. Aun así, puedes cambiar ambos en cada correo antes de enviarlo.

Hay un marcador que se sustituye al crear el correo: `{{reference}}`, el número de referencia del documento. Escríbelo exactamente así, sin espacios dentro de las llaves. Funciona en el asunto y en el mensaje.

::: example Una plantilla de factura de venta
**Asunto:** Factura {{reference}} de Northwind Traders

**Mensaje:**
Estimado cliente:

Le adjuntamos su factura. Los datos para el pago figuran al pie de la factura.

Gracias por su confianza.
:::

No hay marcadores para el nombre del cliente ni para el importe. Usa una redacción general, o añade el nombre a mano antes de enviar.

Todo lo que no tiene plantilla, como un informe financiero, empieza con su título como asunto y un mensaje vacío.

## El registro de correos enviados

Cada mensaje enviado queda registrado. Abre `Emails`, arriba a la derecha de la empresa, para ver qué se envió, a quién y cuándo. Si varios usuarios envían correos, un desplegable filtra la lista por usuario. `View` muestra el mensaje tal como se envió. Los correos enviados no se pueden editar.

El registro indica que Manager entregó el mensaje al servidor de correo. No te dice si el destinatario lo ha abierto.

## Enviar muchos a la vez

No hay un botón para enviar por correo todas las facturas de una vez. Para enviar extractos a todos los clientes, abre cada extracto y envíalo. Para imprimir en lote, `Batch View` muestra muchos documentos en una sola página: consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

## Si los correos no llegan

| Síntoma | Comprueba |
|---|---|
| La prueba falla con un error de inicio de sesión | Nombre de usuario, contraseña, contraseña de aplicación |
| La prueba falla con un error de conexión | El nombre del servidor y el puerto. Tu red o tu proveedor de internet pueden estar bloqueando el puerto: prueba con el 587 |
| Se envía, pero los clientes no lo reciben | Su carpeta de correo no deseado. Enviar desde una dirección de tu propio dominio a través de tu propio proveedor ofrece la mejor entrega |
| No aparece el botón `Email` | Aún no se ha guardado la configuración del correo electrónico |
