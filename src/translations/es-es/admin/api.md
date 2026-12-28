---
title: "La API y los tokens de acceso"
navTitle: "La API"
description: "Permite que otros programas lean y escriban tus datos de Manager. Qué puede hacer la API, cómo inicia sesión un programa y dónde está la referencia."
sourceHash: "71ce3c43e84a"
---
Manager tiene una interfaz de programación, una API, que permite que otros programas trabajen con tus datos: una tienda en línea que crea facturas, un script que importa transacciones, una herramienta de informes que lee saldos.

Solo necesitas la API si tú, o un desarrollador que trabaje para ti, vais a conectar Manager con otra cosa. Resulta más útil en las ediciones de servidor y en la nube, a las que otros programas pueden acceder a través de la red.

## Qué puede hacer

Casi todo lo que pueden hacer los formularios:

- **Leer** listas y registros individuales: clientes, facturas, cobros, artículos de existencias, ajustes de configuración.
- **Crearlos, actualizarlos y eliminarlos.**
- **Leer informes** y vistas.
- **Subir adjuntos.**

Un programa que ha iniciado sesión como usuario puede hacer lo que ese usuario tiene permitido: un usuario que no puede eliminar cobros en pantalla tampoco puede eliminarlos a través de la API.

La fecha de bloqueo es distinta. La comprueban los formularios en pantalla, no la API, así que un programa sí puede escribir en un periodo bloqueado. Si eso te importa, incorpora esa comprobación a tu programa.

## Qué aspecto tienen las peticiones

Las peticiones son peticiones HTTPS corrientes que envían y reciben JSON. Los registros se identifican mediante una clave, y los campos que hacen referencia a otros registros, como el cliente de una factura, contienen la clave de ese registro.

En esquema:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Inicio de sesión.** En las ediciones de servidor y en la nube, envía con cada petición el nombre de usuario y la contraseña de un usuario de Manager, mediante la autenticación HTTP Basic. Crea un usuario para el programa y dale solo el acceso que necesita. La edición de escritorio no tiene usuarios y no requiere inicio de sesión.
- **Elección de la empresa.** Indica el nombre de la empresa en el parámetro de consulta ``business`` o en la cabecera ``Manager-Business``. ``GET /api4/businesses`` enumera las empresas y no necesita que se indique ninguna.

Si envías peticiones más rápido de lo que el servidor acepta, este responde con el estado 429 y te pide que lo vuelvas a intentar al cabo de un segundo.

## La referencia

Cada operación tiene su propia especificación, que enumera los campos que tiene cada registro, en el formato OpenAPI, que la mayoría de las herramientas de desarrollo saben leer. Las especificaciones están publicadas en [www.manager.io](https://www.manager.io/extend/).

Tu propia instalación ofrece las mismas especificaciones para la versión que estás usando, en ``/openapi/<operation>.json``. Consulta en ellas las rutas y los nombres de campo exactos: se generan a partir del propio programa y están siempre al día.

## Tokens de acceso

Un token de acceso es una forma más antigua de que un programa inicie sesión: un secreto que pertenece a una sola empresa y hace las veces de nombre de usuario y contraseña. La API actual, en ``/api4``, no acepta tokens de acceso. Para desarrollos nuevos, usa un nombre de usuario y una contraseña.

Si tienes un programa que ya usa un token:

1. Abre la empresa y ve a `Settings` → `Access Tokens`.
2. Haz clic en `New Access Token` y ponle un nombre que indique para qué sirve, por ejemplo «Tienda web».
3. Abre el token. La pantalla muestra la dirección a la que hay que enviar las peticiones y el secreto. El secreto se muestra una sola vez: cópialo en ese momento y guárdalo en un lugar seguro.

Da a cada programa su propio token, para poder retirar uno sin afectar a los demás. Para retirar el acceso, elimina el token.

::: warning Trata un token como una contraseña
Cualquiera que tenga el secreto puede leer y modificar tu contabilidad. No lo envíes por correo electrónico, no lo pongas en una página web y no lo subas a un repositorio de código. Lo mismo vale para la contraseña de un usuario que hayas creado para un programa.
:::

## Consejos para desarrolladores

- **Desarrolla contra una copia.** Importa una copia de seguridad como una segunda empresa y haz que tu programa apunte a ella mientras lo desarrollas.
- **Mira primero un registro real.** Crea uno en pantalla, léelo a través de la API y usa el resultado como plantilla de lo que vas a enviar.
- **Nombres y códigos.** Asigna a los clientes, artículos y cuentas un valor en `Code` si necesitas un identificador estable propio con el que buscarlos.
- **No contabilices asientos en el libro mayor.** Crea documentos: una factura de venta, un cobro. Manager deduce de ellos la contabilidad, exactamente igual que con los documentos introducidos a mano. Consulta [Qué contabiliza cada transacción](/reference/postings/).
- **Importaciones en lote sin programar.** Si se trata de una importación puntual, quizá te baste con `Batch Create` a partir de una hoja de cálculo: consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

## Las extensiones usan la misma API

Una [extensión](/customize/extensions/) es una página web que se muestra dentro de Manager y que llama a la API ``/api4`` como el usuario que ha iniciado sesión. Si lo que quieres es una herramienta para las personas que usan Manager, y no una conexión con otro sistema, escribe una extensión.

## Estas guías están disponibles para agentes de IA

Todas las guías de este sitio se publican también en Markdown sin formato, con un índice en [/llms.txt](/llms.txt) y todo en un solo archivo en [/llms-full.txt](/llms-full.txt). Un asistente de IA que te esté ayudando con Manager, o que esté escribiendo una integración, puede leerlos.
