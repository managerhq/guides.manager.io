---
title: "Kits e ordes de produción"
description: "Vende varios artigos como un só lote e converte materiais en produtos rematados."
sourceHash: "874ed90b192b"
---
Hai dúas funcións para os artigos feitos doutros artigos. Diferéncianse nunha cousa: un **kit** nunca está en existencias como tal, e unha **orde de produción** fabrica un artigo novo que si o está.

| | Kit de inventario | Orde de produción |
|---|---|---|
| Que é | Un lote que se vende nunha soa liña | Un rexistro de que se fabricou algo |
| Ten a súa propia cantidade en existencias | Non | Si: o artigo rematado |
| Cando saen das existencias os compoñentes | No momento da venda | No momento da produción |
| Vale para | Estoxos de agasallo, paquetes de iniciación, lotes que se montan ao vendelos | Fabricación, montaxe para almacén, reenvasado |

## Kits de inventario

### Crea un kit

Vai a `Settings` → `Inventory Kits` e fai clic en `New Inventory Kit`.

| Campo | Que introducir |
|---|---|
| `Item code`, `Item name` | Como aparece o kit nos documentos |
| `Unit Name` | Opcional |
| `Bill of materials` | Os artigos de inventario que leva un kit e a cantidade de cada un |
| Campos de `Autofill` | A descrición, o prezo de venda e o código de imposto predeterminados |
| `Custom income account` | Se as vendas do kit deben ir a unha conta distinta de `Inventory - sales` |

### Vende un kit

Escolle o kit en `Item` nunha factura de venda, nun pedido de venda ou nun orzamento. O cliente ve unha soa liña cun só prezo.

Por detrás, a cantidade de cada compoñente baixa na súa cantidade por kit multiplicada polo número de kits vendidos, e o custo de cada compoñente pasa ao custo das vendas.

::: example
Un «Kit de iniciación ao café» contén 1 muíño e 2 bolsas de gran, e véndese por 90. Vendes 3 kits.

- Ingresos: 270.
- Existencias: os muíños baixan 3 e as bolsas de gran baixan 6.
- Custo das vendas: 3 × o custo unitario do muíño + 6 × o custo unitario do gran.
:::

Non hai ningún paso de montaxe nin nada que contar do kit en si.

## Ordes de produción

Unha orde de produción di: «nesta data usamos estes materiais e fixemos tantas unidades daquel artigo».

### Preparación

1. Crea artigos de inventario para os materiais e para o produto rematado.
2. Activa `Production Orders` con `Customize`.

### Rexistra a produción

Fai clic en `New Production Order`.

| Campo | Que introducir |
|---|---|
| `Date` | Cando se completou a produción |
| `Reference` | Opcional |
| `Inventory Location` | Onde se fixo. Os materiais sácanse desta localización e os produtos rematados quedan nela |
| `Description` | Opcional |
| `Finished item`, `Qty` | Que fabricaches e cantas unidades |
| `Bill of materials` | Cada material e a cantidade **total** usada en todo o lote, non por unidade |
| `Add non-inventory cost into production` | Marca esta opción para engadir custos que non son materiais. Cada liña ten unha `Account` e unha `Amount` |

### Que fai

- A cantidade de cada material baixa.
- A cantidade do artigo rematado sobe.
- O custo dos materiais, aos seus custos unitarios nesa data, máis os custos que engadises, pasa a ser o custo dos produtos rematados.

::: example
Fas 100 botes de marmelada con 40 kg de froita (custo unitario 2.00), 30 kg de azucre (custo unitario 1.00) e 100 botes (custo unitario 0.50). Engades 60 de man de obra.

| | Cant. | Custo unitario | Custo |
|---|--:|--:|--:|
| Froita | 40 | 2.00 | 80.00 |
| Azucre | 30 | 1.00 | 30.00 |
| Botes | 100 | 0.50 | 50.00 |
| Man de obra (custo engadido) | | | 60.00 |
| **100 botes de marmelada** | | | **220.00** |

Cada bote de marmelada custa 2.20.
:::

### Engadir man de obra e gastos xerais

`Add non-inventory cost into production` saca un importe doutra conta e lévao ao custo dos produtos rematados. No exemplo, abónanse 60 na conta que escollas, normalmente a túa conta de gasto de salarios, e pasan a formar parte de `Inventory on hand`. Ese custo salarial chega despois á conta de perdas e ganancias como custo das vendas cando se vende a marmelada, non como salarios cando se pagou.

### Executa despois a «Correción do Custo do Inventario»

O custo dun artigo rematado depende dos custos unitarios dos seus materiais, e o custo unitario do propio artigo rematado fíxao `Inventory Cost Correction`. Execútaa despois de introducir ordes de produción. Resolve as cadeas, nas que o produto dunha orde de produción é o material doutra. Consulta [Cálculo do custo do inventario](/inventory/costing/).

### Reparacións e melloras dun artigo en existencias

Unha orde de produción tamén pode sumar custo a un artigo que xa tes, sen fabricar máis unidades. Introduce o artigo como `Finished item` cunha `Qty` de 0. Enumera as pezas usadas en `Bill of materials` e engade a man de obra con `Add non-inventory cost into production`.

As pezas saen das existencias. O seu custo, e o da man de obra, súmanse ao valor do artigo rematado. A súa cantidade non cambia, así que o seu custo medio sobe.

::: example
Un concesionario leva cada coche en venda como un artigo de inventario, e os recambios tamén como artigos de inventario. Antes de vender un coche usado, o taller móntalle dous pneumáticos novos das existencias e dedícalle 80 de man de obra. A orde de produción ten o coche como artigo rematado cunha cantidade de 0, dous pneumáticos na lista de materiais e 80 de custo engadido. Os pneumáticos saen das existencias e o custo do coche sobe no custo dos pneumáticos máis 80. Cando se vende o coche, todo ese custo pasa a ser custo das vendas.
:::

### Cousas que convén saber

- A produción rexístrase nun só paso. Non hai unha fase separada de «produción en curso»: introduce a orde de produción cando os produtos estean rematados.
- Se os materiais realmente usados difiren da receita, introduce o que se usou de verdade.
- Para reenvasar, por exemplo para repartir un saco de 25 kg en bolsas de 1 kg, usa unha orde de produción: o material é 1 saco e o artigo rematado son 25 bolsas.

## Cal debo usar?

- Tes os produtos rematados no andel e queres saber cantos hai: orde de produción.
- Só montas o lote cando cho piden: kit.
