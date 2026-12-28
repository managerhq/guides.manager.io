---
title: "La API y los tokens de acceso"
navTitle: "La API"
description: "Permita que otros programas lean y escriban sus datos de Manager. Qué puede hacer la API, cómo inicia sesión un programa y dónde está la referencia."
sourceHash: "71ce3c43e84a"
---
Manager tiene una interfaz de programación, una API, que permite a otros programas trabajar con sus datos: una tienda en línea que crea facturas, un script que importa transacciones, una herramienta de informes que lee saldos.

Solo necesita la API si usted, o un desarrollador que trabaje para usted, va a conectar Manager con otro sistema. Resulta más útil en las ediciones de servidor y en la nube, a las que otros programas pueden acceder a través de la red.

## Qué puede hacer

Casi todo lo que pueden hacer los formularios:

- **Leer** listas y registros individuales: clientes, facturas, recibos, artículos de inventario, configuración.
- **Crearlos, actualizarlos y eliminarlos.**
- **Leer informes** y vistas.
- **Subir archivos adjuntos.**

Un programa que ha iniciado sesión como usuario puede hacer lo que ese usuario tiene permitido: un usuario que no puede eliminar recibos en pantalla tampoco puede eliminarlos a través de la API.

La fecha de bloqueo es distinta. La comprueban los formularios en pantalla, no la API, por lo que un programa sí puede escribir en un período bloqueado. Si eso es importante para usted, incorpore esa comprobación en su programa.

## Cómo son las solicitudes

Las solicitudes son solicitudes HTTPS corrientes que envían y reciben JSON. Los registros se identifican con una clave, y los campos que hacen referencia a otros registros, como el cliente de una factura, contienen la clave de ese registro.

En esquema:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Inicio de sesión.** En las ediciones de servidor y en la nube, envíe con cada solicitud el nombre de usuario y la contraseña de un usuario de Manager, mediante la autenticación HTTP Basic. Cree un usuario para el programa y dele solo el acceso que necesita. La edición de escritorio no tiene usuarios y no requiere inicio de sesión.
- **Elección de la empresa.** Indique el nombre de la empresa en el parámetro de consulta ``business`` o en la cabecera ``Manager-Business``. ``GET /api4/businesses`` enumera las empresas y no necesita que se indique ninguna.

Si envía solicitudes más rápido de lo que el servidor acepta, este responde con el estado 429 y le pide que vuelva a intentarlo al cabo de un segundo.

## La referencia

Cada operación tiene su propia especificación, que enumera los campos de cada registro, en el formato OpenAPI, que la mayoría de las herramientas para desarrolladores puede leer. Las especificaciones están publicadas en [www.manager.io](https://www.manager.io/extend/).

Su propia instalación ofrece las mismas especificaciones para la versión que está usando, en ``/openapi/<operation>.json``. Consulte en ellas las rutas y los nombres de campo exactos: se generan a partir del propio programa y siempre están al día.

## Tokens de acceso

Un token de acceso es una forma más antigua de que un programa inicie sesión: un secreto que pertenece a una sola empresa y hace las veces de nombre de usuario y contraseña. La API actual, en ``/api4``, no acepta tokens de acceso. Para desarrollos nuevos, use un nombre de usuario y una contraseña.

Si tiene un programa que ya usa un token:

1. Abra la empresa y vaya a `Settings` → `Access Tokens`.
2. Haga clic en `New Access Token` y póngale un nombre que indique para qué sirve, por ejemplo «Tienda web».
3. Abra el token. La pantalla muestra la dirección a la que se envían las solicitudes y el secreto. El secreto se muestra una sola vez: cópielo en ese momento y guárdelo en un lugar seguro.

Dé a cada programa su propio token, para poder retirar uno sin afectar a los demás. Para retirar el acceso, elimine el token.

::: warning Trate un token como una contraseña
Cualquiera que tenga el secreto puede leer y modificar su contabilidad. No lo envíe por correo electrónico, no lo ponga en una página web y no lo suba a un repositorio de código. Lo mismo vale para la contraseña de un usuario que haya creado para un programa.
:::

## Consejos para desarrolladores

- **Desarrolle sobre una copia.** Importe una copia de seguridad como una segunda empresa y haga que su programa trabaje con ella mientras lo desarrolla.
- **Mire primero un registro real.** Cree uno en pantalla, léalo a través de la API y use el resultado como plantilla de lo que va a enviar.
- **Nombres y códigos.** Asigne un `Code` a los clientes, los artículos y las cuentas si necesita un identificador propio y estable para buscarlos.
- **No registre asientos en el libro mayor.** Cree documentos: una factura de venta, un recibo. Manager deduce de ellos la contabilidad, exactamente igual que con los documentos introducidos a mano. Consulte [Qué contabiliza cada transacción](/reference/postings/).
- **Importaciones en lote sin código.** Si se trata de una importación única, puede que le baste con `Batch Create` a partir de una hoja de cálculo: consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

## Las extensiones usan la misma API

Una [extensión](/customize/extensions/) es una página web que se muestra dentro de Manager y que llama a la API ``/api4`` como el usuario que ha iniciado sesión. Si lo que quiere es una herramienta para las personas que usan Manager, y no una conexión con otro sistema, escriba una extensión.

## Estas guías están disponibles para agentes de IA

Todas las guías de este sitio se publican también como Markdown sin formato, con un índice en [/llms.txt](/llms.txt) y todo el contenido en un solo archivo en [/llms-full.txt](/llms-full.txt). Un asistente de IA que le esté ayudando con Manager, o que esté escribiendo una integración, puede leerlos.
