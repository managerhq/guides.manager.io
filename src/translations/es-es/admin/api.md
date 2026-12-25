---
title: "La API y los tokens de acceso"
navTitle: "La API"
description: "Permite que otros programas lean y escriban tus datos de Manager. Qué puede hacer la API, cómo obtener un token de acceso y dónde está la referencia."
sourceHash: "c3dd9efe36f1"
---
Manager tiene una interfaz de programación, una API, que permite que otros programas trabajen con tus datos: una tienda en línea que crea facturas, un script que importa transacciones, una herramienta de informes que lee saldos.

Solo necesitas la API si tú, o un desarrollador que trabaje para ti, vais a conectar Manager con otra cosa. Resulta más útil en las ediciones de servidor y en la nube, a las que otros programas pueden acceder a través de la red.

## Qué puede hacer

Casi todo lo que pueden hacer los formularios:

- **Leer** listas y registros individuales: clientes, facturas, cobros, artículos de existencias, ajustes de configuración.
- **Crearlos, actualizarlos y eliminarlos.**
- **Leer informes** y vistas.
- **Subir adjuntos.**

Sigue las mismas reglas que las pantallas. Respeta la fecha de bloqueo y los permisos de usuario, y un registro que se rechazaría en pantalla se rechaza también a través de la API.

## Tokens de acceso

Un programa se identifica con un token de acceso: un secreto que hace las veces de nombre de usuario y contraseña.

1. Abre la empresa y ve a `Settings` → `Access Tokens`.
2. Haz clic en `New Access Token` y ponle un nombre que indique para qué sirve, por ejemplo «Tienda web».
3. Abre el token. La pantalla muestra la dirección a la que hay que enviar las peticiones y el secreto. El secreto se muestra una sola vez: cópialo en ese momento y guárdalo en un lugar seguro.

Da a cada programa su propio token, para poder retirar uno sin afectar a los demás. Para retirar el acceso, elimina el token.

::: warning Trata un token como una contraseña
Cualquiera que tenga el secreto puede leer y modificar tu contabilidad. No lo envíes por correo electrónico, no lo pongas en una página web y no lo subas a un repositorio de código.
:::

## La referencia

En la pantalla `Access Tokens`, el botón `API` abre la referencia de tu propia instalación. Enumera todas las operaciones, con los campos que tiene cada registro, en el formato OpenAPI, que la mayoría de las herramientas de desarrollo saben leer.

Las especificaciones también están publicadas en [www.manager.io](https://www.manager.io/extend/).

## Qué aspecto tienen las peticiones

Las peticiones son peticiones HTTPS corrientes que envían y reciben JSON. El secreto del token de acceso se envía con cada petición en la cabecera `X-API-KEY`. Los registros se identifican mediante una clave, y los campos que hacen referencia a otros registros, como el cliente de una factura, contienen la clave de ese registro.

En esquema:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Consulta en la referencia las rutas y los nombres de campo exactos de tu versión: se generan a partir del propio programa y están siempre al día.

Si envías peticiones más rápido de lo que el servidor acepta, este responde con el estado 429 y te pide que lo vuelvas a intentar al cabo de un segundo.

## Consejos para desarrolladores

- **Desarrolla contra una copia.** Importa una copia de seguridad como una segunda empresa y haz que tu programa apunte a ella mientras lo desarrollas.
- **Mira primero un registro real.** Crea uno en pantalla, léelo a través de la API y usa el resultado como plantilla de lo que vas a enviar.
- **Nombres y códigos.** Asigna a los clientes, artículos y cuentas un valor en `Code` si necesitas un identificador estable propio con el que buscarlos.
- **No contabilices asientos en el libro mayor.** Crea documentos: una factura de venta, un cobro. Manager deduce de ellos la contabilidad, exactamente igual que con los documentos introducidos a mano. Consulta [Qué contabiliza cada transacción](/reference/postings/).
- **Importaciones en lote sin programar.** Si se trata de una importación puntual, quizá te baste con `Batch Create` a partir de una hoja de cálculo: consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

## Las extensiones usan la misma API

Una [extensión](/customize/extensions/) es una página web que se muestra dentro de Manager y que llama a esta API como el usuario que ha iniciado sesión. Si lo que quieres es una herramienta para las personas que usan Manager, y no una conexión con otro sistema, escribe una extensión.

## Estas guías están disponibles para agentes de IA

Todas las guías de este sitio se publican también en Markdown sin formato, con un índice en [/llms.txt](/llms.txt) y todo en un solo archivo en [/llms-full.txt](/llms-full.txt). Un asistente de IA que te esté ayudando con Manager, o que esté escribiendo una integración, puede leerlos.
