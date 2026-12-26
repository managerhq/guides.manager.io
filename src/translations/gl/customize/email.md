---
title: "Correo electrónico"
description: "Envía facturas, extractos e nóminas directamente desde Manager. Como configurar o servidor de correo e redactar os modelos."
sourceHash: "ade6c2793dca"
---
Unha vez configurado o correo electrónico, nos documentos e informes aparece un botón `Email`. Ao facer clic nel ábrese unha mensaxe co documento anexado en PDF, lista para enviar.

## Configuración

Vai a `Settings` → `Email Settings` → `SMTP server`.

Escolle un `Protocol`:

### SMTP

Usa o servidor de correo saínte do teu propio provedor de correo. As mensaxes saen do teu propio enderezo.

| Campo | Que introducir |
|---|---|
| Servidor | O servidor de correo saínte do teu provedor, por exemplo `smtp.gmail.com` |
| `Port` | 465, 587 ou 25, segundo indique o teu provedor |
| `Username` | Normalmente, o teu enderezo de correo completo |
| `Password` | O contrasinal do teu correo, ou un contrasinal de aplicación |
| `Email address` | Só se o teu nome de usuario non é un enderezo de correo |

As páxinas de axuda do teu provedor de correo recollen estes datos como «configuración SMTP».

Opcións:

- `Send a copy of every email to this address`: déixache constancia na túa propia caixa de correo.
- `Receive email replies at a different address than you send from`.
- `Do not verify TLS certificate`: só para un servidor de correo propio cun certificado autoasinado. Déixaa sen marcar con Gmail, Outlook e outros provedores.

O teu provedor pode limitar cantas mensaxes podes enviar ao día. Se envías moitas, ou queres manter as facturas separadas do teu correo persoal, usa para Manager unha caixa de correo á parte ou un servizo de retransmisión de correo.

::: warning Gmail, Yahoo, Outlook e o inicio de sesión en dous pasos
Os provedores que usan a verificación en dous pasos non aceptan aquí o teu contrasinal habitual. Crea un **contrasinal de aplicación** na configuración de seguridade da túa conta de correo e usa ese.
:::

### HTTP

Envía a través dun servizo de retransmisión pola web en vez de polo teu propio servidor de correo. Introduce o enderezo do servizo e un enderezo en `Reply-to` para que che cheguen as respostas. Manager mantén un servizo público e gratuíto en `email.manager.io`. É útil cando a túa rede bloquea o SMTP ou cando non queres configurar unha caixa de correo.

### Próbao

Usa `Test email settings` antes de facer clic en `Update`. Se a proba falla, a mensaxe adoita dicir por que: contrasinal incorrecto, porto incorrecto ou o provedor rexeita o inicio de sesión.

## Enviar un documento

1. Abre o documento ou informe con `View`.
2. Fai clic en `Email`.
3. O campo `To` énchese co que figura no campo `Email` do cliente, provedor ou empregado. Para enviar a varias persoas, separa os enderezos con comas ou con puntos e comas.
4. Revisa o campo `Subject` e a mensaxe. Podes cambiar os dous só para este correo.
5. Fai clic en `Send`.

O documento vai anexado en PDF. Ao lado da mensaxe amósase unha vista previa do PDF, de modo que ves exactamente o que recibe o destinatario.

A mensaxe envíase como texto con formato. Os saltos de liña consérvanse e funciona o Markdown sinxelo: `**bold**` envíase en letra grosa.

### Enviar con el ficheiros de apoio

Os ficheiros anexados ao rexistro poden ir no mesmo correo. Anéxaos primeiro, na pantalla de visualización do documento: consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/). A pantalla do correo amosa entón cada ficheiro cunha caixa de verificación, xunto ao PDF. Marca os que queiras incluír.

::: example
Envías por correo un orzamento de venda (que Manager chama «Nota de venta») dunha instalación de iluminación. O plano e as condicións do contrato están anexados ao orzamento, así que marcas os dous, e o cliente recibe tres ficheiros: o orzamento, o plano e as condicións.
:::

## Modelos

Para non teres que escribir a mesma mensaxe cada vez, define un asunto e unha mensaxe predeterminados para cada clase de documento.

Vai a `Settings` → `Email Settings` → `Email Templates`. Hai un modelo para os orzamentos, pedidos e facturas de venda, notas de crédito, notas de entrega, extractos de clientes, orzamentos, pedidos e facturas de compra, notas de débito, recibos, pagamentos e nóminas. Cada un aparece na lista cando a súa pestana está activada.

Cada modelo ten un `Subject` e un `Message body`. Aínda podes cambiar os dous en cada correo antes de envialo.

Ao crear o correo substitúese un marcador: `{{reference}}`, o número de referencia do documento. Escríbeo exactamente así, sen espazos dentro das chaves. Funciona no asunto e na mensaxe.

::: example Un modelo para facturas de venda
**Asunto:** Factura {{reference}} de Northwind Traders

**Mensaxe:**
Estimado cliente:

Achegámosche a túa factura. Os datos para o pagamento figuran ao pé da factura.

Grazas pola túa confianza.
:::

Non hai marcadores para o nome do cliente nin para o importe. Mantén unha redacción xeral, ou engade o nome á man antes de enviar.

Todo o que non ten modelo, como un informe financeiro, empeza co seu título como asunto e cunha mensaxe baleira.

## O rexistro de correos enviados

Cada mensaxe enviada queda rexistrada. Abre `Emails`, na parte superior dereita da empresa, para ver que se enviou, a quen e cando. Se varios usuarios envían correos, unha lista despregable filtra a lista por usuario. `View` amosa a mensaxe tal como se enviou. Os correos enviados non se poden editar.

O rexistro indica que Manager entregou a mensaxe ao servidor de correo. Non che di se o destinatario a abriu.

## Enviar moitos á vez

Non hai un botón para enviar por correo todas as facturas dunha vez. Para enviar extractos a todos os clientes, abre cada extracto e envíao. Para imprimir en lote, `Batch View` amosa moitos documentos nunha soa páxina: consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

## Se os correos non chegan

| Síntoma | Comproba |
|---|---|
| A proba falla cun erro de inicio de sesión | Nome de usuario, contrasinal, contrasinal de aplicación |
| A proba falla cun erro de conexión | Nome do servidor e porto. A túa rede ou o teu provedor de Internet poden bloquear o porto: proba o 587 |
| Envíase, pero os clientes non o reciben | O seu cartafol de correo non desexado. Enviar desde un enderezo do teu propio dominio a través do teu propio provedor dá a mellor entrega |
| Non hai botón `Email` | A configuración do correo aínda non se gardou |
