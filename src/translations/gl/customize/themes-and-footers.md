---
title: "Temas e pés de páxina"
description: "Cambia o aspecto das facturas e doutros documentos, e engade ao pé textos como os datos bancarios e as condicións."
sourceHash: "6bffc3093548"
---
Tres cousas determinan o aspecto dun documento impreso:

| Que | Determina | Esforzo |
|---|---|---|
| Datos da empresa | O teu nome, enderezo e logotipo na parte superior | Un minuto |
| Pés de páxina | Texto na parte inferior: datos de pagamento, condicións, notas | Uns minutos |
| Temas | Todo o deseño | Máis. Require HTML, ou axuda |

A maioría das empresas só precisan as dúas primeiras.

## Datos da empresa

`Settings` → `Business Details`. Introduce o teu nome e enderezo, e engade o teu logotipo en `Image`. Aparecen en todos os documentos.

## Pés de páxina

Un pé de páxina é un bloque de texto que se imprime na parte inferior dun documento. Pés de páxina típicos:

- Datos da conta bancaria para o pagamento
- Condicións de pagamento e política de recargas por demora
- Unha nota de agradecemento
- Texto legal que o teu país esixe nas facturas

### Crear un pé de páxina

1. Vai a `Settings` → `Footers`.
2. Escolle a clase de documento: facturas de venda, orzamentos de venda, ordes de compra, nóminas, etc. Cada clase ten a súa propia lista.
3. Fai clic en `New Footer`.
4. Introduce un `Name` para a túa propia referencia e o `Content`.

`Content` pode ser texto simple ou HTML. O formulario amosa as etiquetas de combinación que podes inserir: marcadores que se substitúen por valores do documento cando se imprime.

O texto simple conserva os saltos de liña. O HTML dáche control sobre o aspecto:

| Queres | Contido |
|---|---|
| As condicións en letra pequena e gris | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Un cadro baleiro para unha sinatura | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Usa un pé de páxina para o texto que é igual en todos os documentos, como os datos bancarios e as condicións. Usa un [campo personalizado](/customize/custom-fields/) para algo que cambia dun documento a outro. Pon o texto con formato nun pé de páxina, non nunha descrición nin nun campo personalizado de texto: estes imprímense tal como se escribiron, así que alí o HTML aparece como código.

### Usar un pé de páxina

Nun documento, escólleo no campo `Footers`. Podes escoller máis dun: imprímense un tras outro.


Para ter un pé de páxina en todos os documentos novos desa clase, defíneo en `Form Defaults` na pestana: abre `Sales Invoices`, fai clic en `Form Defaults`, escolle o pé de páxina e fai clic en `Update`.

### Imaxes nos pés de páxina

Para incluír unha imaxe, como unha sinatura ou un código QR de pagamento, ten que ir incrustada no HTML do pé de páxina como unha etiqueta `<img>` en Base64.

## Títulos

Cada tipo de documento ten unha caixa de verificación `Custom title`. Márcaa para substituír o título predeterminado: «Factura fiscal» en vez de «Factura», «Pro forma» para un orzamento.

## Temas

Un tema substitúe o deseño estándar dos documentos polo teu propio deseño.

### Conseguir un tema xa feito

Abre `Extensions` na barra superior e busca a extensión de temas. Ofrece deseños que podes instalar sen escribir nada. Consulta [Extensións](/customize/extensions/).

### Crear o teu propio

1. Vai a `Settings` → `Themes` e fai clic en `New Theme`.
2. Ponlle un `Name`.
3. `Template` contén o deseño. Un tema novo empeza cun esqueleto que xa funciona.

Un tema é unha páxina HTML completa cos seus propios estilos e o seu propio script. Cando se amosa un documento, a páxina carga os datos do documento e disponos. Os comentarios do esqueleto describen os datos e suxiren pasarlle o esqueleto a un asistente de IA xunto cunha descrición do deseño que queres, que é unha maneira práctica de conseguir un tema sen aprender HTML.

Os temas de versións anteriores, escritos na linguaxe de modelos Liquid (recoñecibles por etiquetas como `{{ business.name }}`), seguen funcionando, pero os temas novos deben usar o formato actual.

### Aplicar un tema

- Nun documento: marca `Custom theme` e escólleo.
- En todos os documentos novos dunha clase: defíneo en `Form Defaults` nesa pestana.

Un tema non ten vista previa propia. Mantén aberto nunha segunda pestana do navegador un documento que use o tema e actualízao despois de cada cambio.

## Que aparece no documento

Moitas cousas dun documento impreso contrólanse con caixas de verificación do propio documento, non co tema:

| Caixa de verificación | Efecto |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Amosa esas columnas |
| `Show tax amount column` | Amosa o imposto por liña |
| `Show item images` | Amosa a imaxe do artigo en cada liña |
| `Hide` → `Due date`, `Balance due` | Deixa fóra eses datos |
| `Total amount in base currency` | Engade un total na túa propia moeda nas facturas en moeda estranxeira |
| `Hide item name on printed documents` (no artigo) | Imprime só o código do artigo |

Define en `Form Defaults` as que queiras sempre.

Os formatos de data e de número veñen de `Settings` → `Date & Number Format`.
