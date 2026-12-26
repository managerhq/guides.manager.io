---
title: "Localizacións, transferencias e baixas"
description: "Controla as existencias en máis dun lugar, móveas entre eles e rexistra as que se perden, se danan ou se consomen."
sourceHash: "83c1ffe0bb75"
---
## Localizacións de inventario

Se gardas existencias en máis dun lugar, como un almacén e unha tenda, ou dous almacéns, ou unha furgoneta, Manager pode controlar a cantidade que hai fisicamente en cada un.

### Configura as localizacións

Vai a `Settings` → `Inventory Locations`. Sempre hai unha localización incorporada, a predeterminada, á que lle podes cambiar o nome. Fai clic en `New Inventory Location` para engadir outras. Cada unha ten un `Name` e un `Code` opcional.

Cando engades as túas primeiras localizacións, todo o que xa tes está na localización predeterminada. Conta que hai en cada sitio e despois móveo con [transferencias de inventario](#inventory-transfers).

Cando deixes de usar unha localización, edítaa e marca `Inactive`. Desaparece das listas e o seu historial consérvase.

### Úsaas

En canto tes máis dunha localización, os documentos que moven fisicamente mercadorías preguntan onde:

| Documento | Campo |
|---|---|
| Recibo de mercadorías | `To` |
| Nota de entrega | `From` |
| Factura de venda con `Also acts as delivery note` | `Inventory Location` |
| Factura de compra con `Also acts as goods receipt` | `Inventory Location` |
| Recibo, pagamento ou reclamación de gastos cun artigo de inventario | `Inventory Location` |
| Baixa de inventario, orde de produción | `Inventory Location` |

Se o deixas baleiro, úsase a localización predeterminada.

### Consulta as cantidades por localización

- Fai clic na `Qty on hand` dun artigo na pestana `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

As localizacións só se aplican á `Qty on hand`. A propiedade e o custo contrólanse para o artigo no seu conxunto: o custo medio é o mesmo estea onde estea o artigo.

## Transferencias de inventario

Unha transferencia move existencias dunha localización a outra. Non cambia canto é teu nin canto vale, e non toca as túas contas.

Activa `Inventory Transfers` con `Customize`. Fai clic en `New Inventory Transfer`.

| Campo | Que introducir |
|---|---|
| `Date` | Cando se moveron as mercadorías |
| `Reference` | Opcional |
| `From` | A localización da que saíron |
| `To` | A localización á que foron |
| Liñas | `Item`, `Qty` |

A `Qty on hand` baixa nunha localización e sobe na outra. O total non cambia.

Unha transferencia move o que hai alí fisicamente, tanto se aínda é teu coma se xa llo facturaches a un cliente.

## Baixas de inventario

Unha baixa retira existencias que desapareceron por un motivo distinto dunha venda:

- mercadorías danadas, caducadas ou roubadas,
- unha falta detectada nun reconto de existencias,
- mercadorías que consumiu a propia empresa ou que se regalaron como mostras.

Activa `Inventory Write-offs`. Fai clic en `New Write-off`.

| Campo | Que introducir |
|---|---|
| `Date` | Cando se produciu ou se detectou a perda |
| `Reference` | Opcional |
| `Inventory Location` | Onde estaban as existencias |
| `Description` | O motivo |
| Liñas | `Inventory Item`, `Qty` |
| `Account` | A conta de gasto que asume o custo. Deixa a predeterminada para as perdas ordinarias |
| `Tax Code` | Se as túas normas fiscais esixen aplicar imposto ás mercadorías retiradas para uso propio |
| `Project`, `Division` | Se os usas |

### Que fai

A `Qty on hand` e a `Qty owned` baixan. O custo dos artigos, ao seu custo unitario nesa data, sae de `Inventory on hand`.

Dar de baixa 3 unidades cun custo unitario de 6.00:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Baixas de inventario | 18.00 | |
| Inventario | | 18.00 |

### Escoller unha conta distinta

| Situación | Conta |
|---|---|
| Mostras que se regalaron | Unha conta de gasto de márketing |
| Mercadorías consumidas na oficina | A conta de gasto que corresponda |
| Existencias convertidas en equipamento da empresa | `Fixed assets, at cost` e despois o activo |
| Mercadorías que retirou o propietario | `Capital Accounts` → o propietario, como retiradas |

## Existencias que aparecen: dar de alta

Ás veces tes máis do que din os teus rexistros: un reconto atopa unidades de máis, un provedor entregou máis do que facturou, ou aparecen de novo mercadorías que deras de baixa. Non hai ningunha pestana para dar de alta. Usa un asento de diario.

1. `Journal Entries` → `New Journal Entry` (un asento de diario).
2. Marca `Column` → `Item` e `Column` → `Qty`.
3. Na primeira liña escolle o artigo de inventario. A conta pasa a ser `Inventory on hand`. Introduce a `Qty` atopada e, como `Debit`, o valor desas unidades.
4. Na segunda liña, abona o mesmo importe na conta que usas para os axustes de existencias. O habitual é escoller a conta á que van as túas baixas, para que as ganancias e as perdas dos recontos se compensen nun só lugar.

Manager non calcula o valor por ti. Escólleo ti:

| Situación | Valor que usar |
|---|---|
| Unidades de máis atopadas nun reconto | Cantidade × o `Average cost` actual do artigo. A media non cambia |
| Mercadorías dadas de baixa antes que apareceron de novo | O importe da baixa orixinal, para anulala exactamente |
| Un artigo que non se compra desde hai moito tempo | Cantidade × un prezo actual de provedor, se as túas normas contables o permiten |

Dar de alta 2 lámpadas a un custo medio de 196.06:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Inventario (Lámpada de mesa, Cantidade 2) | 392.12 | |
| Baixas de inventario | | 392.12 |

Un só asento de diario pode dar de alta varios artigos: engade unha liña no debe para cada un e unha liña no haber polo total.

## Recontos de existencias

Conta as túas existencias con regularidade: como mínimo, ao peche do exercicio.

1. Engade a columna `Qty on hand` á lista de `Inventory Items` e fai clic en `Copy to clipboard` para pegala nunha folla de cálculo como folla de reconto.
2. Conta.
3. Para cada artigo no que o reconto sexa **inferior** á cifra de Manager, introduce unha baixa pola diferenza.
4. Para cada artigo no que o reconto sexa **superior**, descubre primeiro o motivo. O normal é que non se introducise unha compra ou un recibo de mercadorías, ou que unha venda se introducise dúas veces. Corríxeo. Se non atopas ningunha causa, dá de alta o sobrante. Consulta [Existencias que aparecen: dar de alta](#stock-you-find-writing-on).
5. Executa `Inventory Cost Correction`.

Para introducir moitas liñas de baixa dunha vez, usa `Batch Create`. Consulta [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/).
