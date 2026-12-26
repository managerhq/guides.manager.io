---
title: "Orientarte no programa"
description: "As partes da pantalla e os botóns que funcionan igual en todas as pestanas."
sourceHash: "026399421cb0"
---
Manager ten o mesmo aspecto en todas as pantallas. En canto sabes como funciona unha pestana, sabes como funcionan todas.

## A pantalla Empresas

É a primeira pantalla. Amosa a lista das túas empresas. Fai clic nun nome para abrir unha.

Na parte superior:

| Elemento | Para que serve |
|---|---|
| `Businesses` | Volver á lista de empresas |
| `Users` | As persoas que poden iniciar sesión (edicións de servidor e na nube) |
| `Extensions` | Complementos, entre eles configuracións de impostos específicas de cada país |
| `Support` | Onde conseguir axuda |

A barra superior ten tamén un selector de idioma e un interruptor de modo escuro. Nas edicións de servidor e na nube amosa o teu nome e `Logout`.

## Dentro dunha empresa

| Parte da pantalla | O que contén |
|---|---|
| Arriba á esquerda | O nome da empresa, con `Rename` |
| Arriba á dereita | `Backup`, `History`, `Emails` e, cando teñas algún, `Attachments` |
| Lado esquerdo | As pestanas. O número que hai á beira dunha pestana indica cantos rexistros contén |
| Debaixo das pestanas | `Customize`, que activa e desactiva pestanas |
| Lado dereito | A pestana na que estás a traballar |
| Parte inferior de cada pantalla | A versión de Manager que estás a usar, en gris |

Na liña que hai enriba da pestana na que estás a traballar hai dúas iconas pequenas:

| Icona | O que fai |
|---|---|
| Tres barras | Reduce as pestanas da esquerda a iconas, para deixar máis espazo nunha pantalla pequena. Sitúa o punteiro sobre unha icona para ver o nome da pestana. Fai clic outra vez nas barras para recuperar os nomes |
| Máscara | Difumina as cifras de `Summary` e das listas, para cando alguén pode ver a túa pantalla: un cliente no mostrador, unha visita na túa mesa. Un aviso di `Obscure mode is on. Financial figures are concealed.` Sitúa o punteiro sobre unha cifra para ler só esa. Os formularios, as vistas e os informes non se difuminan |

As dúas opcións lémbraas o teu navegador, non se gardan na empresa.

## Unha pestana é unha lista

Fai clic nunha pestana como `Customers` e aparece unha lista. Todas as listas funcionan igual.

| Control | Onde | O que fai |
|---|---|---|
| `New Customer`, `New Receipt`, … | Arriba á dereita, en azul | Abre un formulario baleiro para engadir un rexistro |
| `Search` | Arriba á dereita | Oculta as filas que non conteñen o que escribes |
| `Edit` | Ao comezo de cada fila | Abre o formulario para modificar o rexistro |
| `View` | Ao comezo de cada fila | Amosa o documento rematado, listo para imprimir ou enviar por correo electrónico |
| Cabeceiras das columnas | Parte superior da lista | Fai clic nelas para ordenar |
| Cifras en azul | Dentro da lista | Fai clic nelas para ver de que se compoñen |
| `Edit columns` | Abaixo á dereita | Escoller que columnas amosa a lista e en que orde |
| `Form Defaults` | Abaixo á dereita | Establecer os valores cos que deben empezar os rexistros novos |
| `Batch Operations` | Abaixo á dereita | Crear, modificar ou eliminar moitos rexistros á vez |
| `Copy to clipboard` | Abaixo á dereita | Copiar a lista para pegala nunha folla de cálculo |

Os catro últimos explícanse en [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).

## Un formulario crea ou modifica un rexistro

Os formularios teñen campos de arriba abaixo e botóns na parte inferior.

| Botón | O que fai |
|---|---|
| `Create` | Garda un rexistro novo |
| `Create & add another` | Gárdao e abre un formulario baleiro para o seguinte |
| `Update` | Garda os cambios dun rexistro existente |
| `Delete` | Elimina o rexistro. Antes, Manager pregunta `Are you sure?` |

Cousas que convén saber dos formularios:

- **As caixas de verificación descobren máis campos.** Moitas funcións opcionais son unha caixa de verificación. Márcaa e aparecen os campos desa función. Se non atopas un campo descrito nunha guía, busca unha caixa de verificación con ese nome.
- **Os campos aparecen só cando se poden usar.** `Tax Code` amósase só despois de que creases un código de imposto. `Currency` amósase só despois de que engadises unha moeda estranxeira. `Division` amósase só despois de que creases unha división.
- **Liñas.** Documentos como as facturas teñen liñas. Fai clic en `Add line` para engadir outra.
- **Non podes eliminar algo que está en uso.** Se intentas eliminar un cliente que ten facturas, Manager négase e amosa a lista das facturas.

## Unha vista amosa o documento rematado

Fai clic en `View` nunha fila para ver o documento tal como o vería o teu cliente. Os botóns da parte superior:

| Botón | O que fai |
|---|---|
| `Edit` | Volve ao formulario |
| `Clone` | Inicia un documento novo do mesmo tipo e co mesmo contido |
| `Copy to` | Inicia un documento doutro tipo a partir deste. Por exemplo, un orzamento de venda pasa a ser un pedido de venda e despois unha factura de venda |
| `Print` | Imprímeo |
| `PDF` | Descárgao como ficheiro PDF |
| `Email` | Envíao por correo electrónico como PDF. Amósase despois de que configures o [correo electrónico](/customize/email/) |

Manager mantén o documento tan sinxelo como o que introduciches. Unha columna que ningunha liña usa omítese: unha factura cuxas liñas non teñen `Qty` imprímese sen as columnas de cantidade e de prezo unitario.

Podes anexar ficheiros, como a imaxe escaneada da factura dun provedor, a calquera rexistro desde a súa pantalla de vista. O pequeno botón `History` que hai na parte inferior dunha vista amosa todos os cambios feitos nese rexistro. Consulta [Historial](/admin/history-and-updates/).

## Os números azuis son ligazóns

En case todos os totais de Manager se pode facer clic. Na pestana `Summary`, fai clic nun saldo para ver as transaccións que o forman. Na pestana `Customers`, fai clic na cifra de `Accounts receivable` dun cliente para ver as súas facturas e os seus pagamentos. Isto chámase afondar no detalle, e é a maneira máis rápida de responder a «de onde sae este número?».

## Configuración

A pestana `Settings` é un conxunto de mosaicos en orde alfabética. Os que xa usas están arriba. Os que aínda non usaches aparecen atenuados, debaixo dunha liña. Algúns mosaicos aparecen só despois de activares a pestana á que pertencen: `Inventory Kits`, por exemplo, necesita a pestana `Inventory Items`. A lista completa está en [Todas as opcións de configuración](/reference/settings/).

## Obter axuda

- Busca nestas guías co cadro que hai na parte superior desta páxina.
- Pregunta no [foro](https://forum.manager.io).
