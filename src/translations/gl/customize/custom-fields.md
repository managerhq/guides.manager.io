---
title: "Campos personalizados"
description: "Engade os teus propios campos aos formularios: un número de pedido nas facturas, un NIF nos clientes, un número de serie nas liñas."
sourceHash: "5227818c96b7"
---
Os formularios de Manager teñen os campos que precisa calquera empresa. Os campos personalizados permítenche engadir os que só precisa a túa.

Exemplos:

- Un «Número de pedido» nas facturas de venda
- Un «NIF» nos clientes e provedores
- Unha lista despregable «Vendedor» nas facturas de venda, para obter as vendas por persoa
- Un «Número de serie» en cada liña dunha factura
- Unha data de «Fin da garantía» nos activos fixos
- Unha foto do produto nos artigos de inventario

## Crear un campo personalizado

Vai a `Settings` → `Custom Fields`. Os campos están organizados por clase:

| Clase | Contén | Exemplo |
|---|---|---|
| `Text Custom Fields` | Unha soa liña, un parágrafo ou unha opción dunha lista despregable | Número de pedido, notas, vendedor |
| `Number Custom Fields` | Un número | Peso, horas |
| `Date Custom Fields` | Unha data | Fin da garantía |
| `Checkbox Custom Fields` | Si ou non | «Contrato asinado recibido» |
| `Multiple Value Custom Fields` | Varias opcións dunha lista | Etiquetas |
| `Image Custom Fields` | Unha imaxe | Foto do produto, sinatura |

Abre a clase que queiras e fai clic en `New Custom Field`.

| Opción | Que fai |
|---|---|
| `Name` | A etiqueta que aparece no formulario |
| `Placement` | En que formularios aparece o campo. Un mesmo campo pode situarse en varios: un campo «NIF» tanto nos clientes como nos provedores |
| `Position` | Un número. Os campos cos números máis baixos van primeiro |
| `Description` | Texto de axuda que se amosa debaixo do campo |
| `Show custom field on printed documents` | Imprime o campo no documento |
| `Show at the top of printed documents` | Imprímeo preto da parte superior en vez de na inferior |
| `Exclude from copying or cloning` | O valor non se traslada cando un documento se clona ou se copia a outro tipo |
| `Inactive` | Oculta o campo sen perder os valores xa introducidos |

Os campos de texto tamén che deixan escoller o tipo (unha soa liña, parágrafo, lista despregable) e, para unha lista despregable, as opcións, unha por liña.

## Onde se poden situar os campos

Nos datos da empresa; nas contas bancarias, clientes, provedores, empregados, artigos de inventario, artigos non inventariados, activos fixos e intanxibles, contas de capital e contas especiais, códigos de imposto e cartafoles; e en case todas as clases de documento.

Nos orzamentos de venda (que Manager chama «Notas de venta»), pedidos e facturas de venda, notas de crédito, notas de entrega, notas de débito, recibos de mercadorías e transferencias de inventario podes situar un campo no documento no seu conxunto ou en **cada liña**.

## Que podes facer cun campo personalizado

| Uso | Como |
|---|---|
| Amosalo como columna nunha lista | `Edit columns` na pestana |
| Buscar por el | A caixa `Search` busca nel |
| Filtrar e totalizar por el | Unha [consulta avanzada](/reports/custom-reports/) |
| Imprimilo nos documentos | `Show custom field on printed documents`, ou poñelo nun [pé de páxina ou tema](/customize/themes-and-footers/) |
| Darlle un valor predeterminado | `Form Defaults` na pestana |
| Obter as vendas por el | `Reports` → `Sales Invoice Totals by Custom Field` |
| Cubrilo en moitos rexistros á vez | `Batch Update`: consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/) |

## Os campos personalizados dos clientes pasan aos seus documentos

Un campo do cliente, como o seu NIF, pode imprimirse nas súas facturas mediante un pé de páxina ou un tema, de modo que só o introduces unha vez.

## Campos numéricos nas liñas

Un campo personalizado de número situado nas liñas amosa un total ao pé da columna no documento impreso. Marca `Hide total amount` no campo se un total non ten sentido, como nun campo «Largura».

## Campo personalizado, proxecto, división ou conta?

| Queres | Usa |
|---|---|
| Rexistrar información adicional e quizais filtrar por ela | Un campo personalizado |
| Ver o beneficio dun traballo | Un [proxecto](/accountants/divisions-and-projects/) |
| Ver unha conta de perdas e ganancias e un balance de situación dunha sucursal | Unha [división](/accountants/divisions-and-projects/) |
| Ver un total nos estados financeiros | Unha conta |

## Empresas máis antigas

As empresas creadas hai moito tempo poden ter os seus campos en `Settings` → `Obsolete Features` → `Classic Custom Fields`. Os campos novos deben crearse en `Custom Fields`.
