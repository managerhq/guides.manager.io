---
title: "A API e os tokens de acceso"
navTitle: "A API"
description: "Permite que outros programas lean e escriban os teus datos de Manager. Que pode facer a API, como conseguir un token de acceso e onde está a referencia."
sourceHash: "c3dd9efe36f1"
---
Manager ten unha interface de programación, unha API, que permite que outros programas traballen cos teus datos: unha tenda en liña que crea facturas, un script que importa transaccións, unha ferramenta de informes que le saldos.

Só necesitas a API se ti, ou un desenvolvedor que traballe para ti, queredes conectar Manager con outra cousa. Onde máis útil resulta é nas edicións de servidor e na nube, ás que outros programas poden chegar a través da rede.

## Que pode facer

Case todo o que poden facer os formularios:

- **Ler** listas e rexistros soltos: clientes, facturas, recibos, artigos de inventario, configuracións.
- **Crealos, actualizalos e borralos.**
- **Ler informes** e vistas.
- **Subir anexos.**

Segue as mesmas regras que as pantallas. Respecta a data de bloqueo e os permisos de usuario, e un rexistro que sería rexeitado na pantalla tamén é rexeitado a través da API.

## Tokens de acceso

Un programa identifícase cun token de acceso: un segredo que fai as veces de nome de usuario e contrasinal.

1. Abre a empresa e vai a `Settings` → `Access Tokens`.
2. Fai clic en `New Access Token` e ponlle un nome que diga para que serve, como «Tenda web».
3. Abre o token. A pantalla mostra o enderezo ao que hai que enviar as peticións e o segredo. O segredo só se mostra unha vez: cópiao agora e gárdao nun lugar seguro.

Dálle a cada programa o seu propio token, para poderes retirar un sen afectar os demais. Para retirar o acceso, borra o token.

::: warning Trata un token coma un contrasinal
Calquera que teña o segredo pode ler e cambiar a túa contabilidade. Non o envíes por correo electrónico, non o poñas nunha páxina web e non o subas a un repositorio de código.
:::

## A referencia

Na pantalla `Access Tokens`, o botón `API` abre a referencia da túa propia instalación. Enumera todas as operacións, cos campos que ten cada rexistro, no formato OpenAPI, que a maioría das ferramentas para desenvolvedores saben ler.

As especificacións tamén están publicadas en [www.manager.io](https://www.manager.io/extend/).

## Como son as peticións

As peticións son peticións HTTPS correntes que envían e reciben JSON. O segredo do token de acceso envíase con cada petición na cabeceira `X-API-KEY`. Os rexistros identifícanse cunha clave, e os campos que fan referencia a outros rexistros, como o cliente dunha factura, conteñen a clave dese rexistro.

En esquema:

```
GET https://your-server/api2/<path from the reference>
X-API-KEY: <your access token secret>
```

Usa a referencia para saber as rutas e os nomes de campo exactos da túa versión: xéranse a partir do propio programa e están sempre ao día.

Se envías peticións máis rápido do que o servidor acepta, este responde co estado 429 e pídeche que o intentes de novo despois dun segundo.

## Consellos para desenvolvedores

- **Desenvolve contra unha copia.** Importa unha copia de seguridade como segunda empresa e fai que o teu programa apunte a ela mentres desenvolves.
- **Mira primeiro un rexistro real.** Crea un na pantalla, leo a través da API e usa o resultado como modelo do que envías.
- **Nomes e códigos.** Ponlles un `Code` aos clientes, artigos e contas se necesitas un identificador estable propio para buscalos.
- **Non envíes asentos ao libro maior.** Crea documentos: unha factura de venda, un recibo. Manager deriva deles a contabilidade, exactamente igual que cos documentos introducidos á man. Consulta [Que contabiliza cada transacción](/reference/postings/).
- **Importacións en lote sen código.** Se o traballo é unha importación puntual, pode que che abonde con `Batch Create` a partir dunha folla de cálculo: consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

## As extensións usan a mesma API

Unha [extensión](/customize/extensions/) é unha páxina web que se mostra dentro de Manager e que chama a esta API como o usuario que iniciou a sesión. Se o que queres é unha ferramenta para a xente que usa Manager, e non unha conexión con outro sistema, escribe unha extensión.

## Estas guías están dispoñibles para os axentes de IA

Todas as guías deste sitio están publicadas tamén en Markdown simple, cun índice en [/llms.txt](/llms.txt) e todo nun único ficheiro en [/llms-full.txt](/llms-full.txt). Un asistente de IA que te estea axudando con Manager, ou que estea escribindo unha integración, pode lelos.
