---
title: "A API e os tokens de acceso"
navTitle: "A API"
description: "Permite que outros programas lean e escriban os teus datos de Manager. Que pode facer a API, como inicia sesión un programa e onde está a referencia."
sourceHash: "71ce3c43e84a"
---
Manager ten unha interface de programación, unha API, que permite que outros programas traballen cos teus datos: unha tenda en liña que crea facturas, un script que importa transaccións, unha ferramenta de informes que le saldos.

Só necesitas a API se ti, ou un desenvolvedor que traballe para ti, queredes conectar Manager con outra cousa. Onde máis útil resulta é nas edicións de servidor e na nube, ás que outros programas poden chegar a través da rede.

## Que pode facer

Case todo o que poden facer os formularios:

- **Ler** listas e rexistros soltos: clientes, facturas, recibos, artigos de inventario, configuracións.
- **Crealos, actualizalos e borralos.**
- **Ler informes** e vistas.
- **Subir anexos.**

Un programa que iniciou a sesión como usuario pode facer o que ese usuario ten permitido: un usuario que non pode eliminar recibos na pantalla tampouco os pode eliminar a través da API.

A data de bloqueo é diferente. Compróbana os formularios da pantalla, non a API, así que un programa aínda pode escribir nun período bloqueado. Se iso che importa, incorpora esa comprobación ao teu programa.

## Como son as peticións

As peticións son peticións HTTPS correntes que envían e reciben JSON. Os rexistros identifícanse cunha clave, e os campos que fan referencia a outros rexistros, como o cliente dunha factura, conteñen a clave dese rexistro.

En esquema:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Inicio de sesión.** Nas edicións de servidor e na nube, envía con cada petición o nome de usuario e o contrasinal dun usuario de Manager, mediante a autenticación HTTP Basic. Crea un usuario para o programa e dálle só o acceso que necesita. A edición de escritorio non ten usuarios e non require inicio de sesión.
- **Elección da empresa.** Indica o nome da empresa no parámetro de consulta ``business`` ou na cabeceira ``Manager-Business``. ``GET /api4/businesses`` enumera as empresas e non necesita que se indique ningunha.

Se envías peticións máis rápido do que o servidor acepta, este responde co estado 429 e pídeche que o intentes de novo despois dun segundo.

## A referencia

Cada operación ten a súa propia especificación, que enumera os campos que ten cada rexistro, no formato OpenAPI, que a maioría das ferramentas para desenvolvedores saben ler. As especificacións están publicadas en [www.manager.io](https://www.manager.io/extend/).

A túa propia instalación ofrece as mesmas especificacións para a versión que estás a usar, en ``/openapi/<operation>.json``. Úsaas para saber as rutas e os nomes de campo exactos: xéranse a partir do propio programa e están sempre ao día.

## Tokens de acceso

Un token de acceso é unha forma máis antiga de que un programa inicie sesión: un segredo que pertence a unha soa empresa e que fai as veces de nome de usuario e contrasinal. A API actual, en ``/api4``, non acepta tokens de acceso. Para traballos novos, usa un nome de usuario e un contrasinal.

Se tes un programa que xa usa un token:

1. Abre a empresa e vai a `Settings` → `Access Tokens`.
2. Fai clic en `New Access Token` e ponlle un nome que diga para que serve, como «Tenda web».
3. Abre o token. A pantalla mostra o enderezo ao que hai que enviar as peticións e o segredo. O segredo só se mostra unha vez: cópiao agora e gárdao nun lugar seguro.

Dálle a cada programa o seu propio token, para poderes retirar un sen afectar os demais. Para retirar o acceso, borra o token.

::: warning Trata un token coma un contrasinal
Calquera que teña o segredo pode ler e cambiar a túa contabilidade. Non o envíes por correo electrónico, non o poñas nunha páxina web e non o subas a un repositorio de código. O mesmo vale para o contrasinal dun usuario que creases para un programa.
:::

## Consellos para desenvolvedores

- **Desenvolve contra unha copia.** Importa unha copia de seguridade como segunda empresa e fai que o teu programa apunte a ela mentres desenvolves.
- **Mira primeiro un rexistro real.** Crea un na pantalla, leo a través da API e usa o resultado como modelo do que envías.
- **Nomes e códigos.** Ponlles un `Code` aos clientes, artigos e contas se necesitas un identificador estable propio para buscalos.
- **Non envíes asentos ao libro maior.** Crea documentos: unha factura de venda, un recibo. Manager deriva deles a contabilidade, exactamente igual que cos documentos introducidos á man. Consulta [Que contabiliza cada transacción](/reference/postings/).
- **Importacións en lote sen código.** Se o traballo é unha importación puntual, pode que che abonde con `Batch Create` a partir dunha folla de cálculo: consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

## As extensións usan a mesma API

Unha [extensión](/customize/extensions/) é unha páxina web que se mostra dentro de Manager e que chama á API ``/api4`` como o usuario que iniciou a sesión. Se o que queres é unha ferramenta para a xente que usa Manager, e non unha conexión con outro sistema, escribe unha extensión.

## Estas guías están dispoñibles para os axentes de IA

Todas as guías deste sitio están publicadas tamén en Markdown simple, cun índice en [/llms.txt](/llms.txt) e todo nun único ficheiro en [/llms-full.txt](/llms-full.txt). Un asistente de IA que te estea axudando con Manager, ou que estea escribindo unha integración, pode lelos.
