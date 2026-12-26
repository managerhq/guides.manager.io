---
title: "Tempo facturable e gastos facturables"
navTitle: "Tempo e gastos facturables"
description: "Rexistra sobre a marcha as horas traballadas e os custos pagados por conta dun cliente, e factúraos máis adiante nun só paso."
sourceHash: "ae06c467bf8b"
---
Se cobras por horas, ou se pagas custos por conta dun cliente e despois llos repercutes, precisas un lugar onde ir xuntando eses importes ata que os factures. Manager ten un para cada caso.

## Tempo facturable

### Configuralo

Activa `Billable Time` con `Customize`. Se un cliente ten unha tarifa por hora habitual, indícaa na ficha do cliente, en `Autofill` → `Billable Time` → `Hourly rate`.

### Rexistrar o tempo

Abre `Billable Time` e fai clic en `New Billable Time`.

| Campo | Que indicar |
|---|---|
| `Date` | O día en que se fixo o traballo |
| `Customer` | Para quen se fixo |
| `Description` | O que se fixo. Este será o texto da liña da factura |
| `Hourly rate` | Énchese a partir da ficha do cliente |
| `Hours`, `Minutes` | O tempo dedicado |
| `Status` | Comeza como `Uninvoiced`. Non o toques: ao facturar cámbiase só |

O tempo facturable é un rexistro de traballo que hai que cobrar. Non é un reloxo de fichar: non ten hora de comezo nin de fin e non alimenta as nóminas.

Para rexistrar quen fixo o traballo ou de que tipo de traballo se trataba, engade [campos personalizados](/customize/custom-fields/) ao tempo facturable, por exemplo o nome dun empregado ou unha lista de tipos de servizo. Poden amosarse como columnas na pestana, onde podes buscar e ordenar por eles.

### Facturalo

1. Abre a pestana `Customers`. A columna `Uninvoiced` amosa, para cada cliente, o valor do tempo que aínda non se facturou.
2. Fai clic no importe. Manager amosa a lista dos rexistros.
3. Marca os que queiras facturar e fai clic en `New Sales Invoice`.

Manager crea unha factura cunha liña por cada rexistro e cambia o estado deses rexistros a `Invoiced`. Cada rexistro amosa agora a factura na que se incluíu.

A factura é unha factura normal. Usa `Edit` para engadir outras liñas, cambiar un prezo ou facer un desconto antes de enviala. Comeza pola lista `Uninvoiced` e engade as demais liñas despois: nunha factura non hai ningún botón para traer o tempo rexistrado.

### Cobrar menos do que rexistraches

| Cando | Que facer |
|---|---|
| Antes de facturar, se nunca o vas facturar | Edita o rexistro e pon `Status` en `Written-off` |
| Antes de facturar, se vas facturar só unha parte | Edita o rexistro e reduce o tempo ou a tarifa |
| Ao facturar | Edita a nova factura e baixa o prezo ou indica un valor en `Discount` na liña |
| Despois de facturar | Unha [nota de crédito](/sales/credit-notes/) cunha liña á conta `Billable time - invoiced`, coa factura escollida. Se o cliente simplemente non pode pagar, dá de baixa a débeda: consulta [Asentos de diario](/accountants/journal-entries/) |

### Estados

| Estado | Significado |
|---|---|
| `Uninvoiced` | Rexistrado e á espera de ser facturado |
| `Invoiced` | Incluído nunha factura de venda |
| `Written-off` | Non se vai facturar. Edita o rexistro e indica o estado e a data na que renunciaches a cobralo |

### Que efecto ten nas túas contas

::: accountant
O tempo facturable recoñécese como ingreso cando se fai o traballo, non cando se factura.

Cando se rexistra un traballo de 300:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Tempo facturable (activo) | 300.00 | |
| Tempo Facturable - movemento (ingreso) | | 300.00 |

Cando se factura, ese asento revértese na data da factura e a liña da factura abóase en `Billable time - invoiced`:

| Conta | Cargo | Crédito |
|---|--:|--:|
| Contas a cobrar | 300.00 | |
| Tempo facturable - facturado (ingreso) | | 300.00 |
| Tempo Facturable - movemento (ingreso) | 300.00 | |
| Tempo facturable (activo) | | 300.00 |

O ingreso neto dos dous pasos é de 300, recoñecido cando se fixo o traballo. A conta `Billable time` do balance de situación é o teu traballo en curso pendente de facturar. Unha baixa reverte o primeiro asento na data da baixa.

Se cambias o prezo na factura, só cambia a liña de `Billable time - invoiced`. A reversión faise sempre polos 300 rexistrados. Se facturas o tempo por 250, o ingreso queda en 250: os 300 recoñecidos antes, menos os 300 revertidos, máis os 250 facturados.
:::

Dito de xeito sinxelo: o tempo sen facturar aparece como un activo na pestana `Summary` e xa conta como ingreso.

`Reports` → `Billable Time Summary` dá os totais por cliente.

## Gastos facturables

Un gasto facturable é un custo que pagas por conta dun cliente e que despois lle vas cobrar: un servizo de mensaxaría, unha taxa de rexistro, materiais para o seu encargo.

### Configuralo

Vai a `Settings` → `Billable Expenses` e marca `Enabled`. Manager engade a conta `Billable expenses`.

### Rexistrar un gasto

Cando rexistres o pagamento, a factura de compra ou a reclamación de gastos correspondente ao custo, escolle `Billable expenses` como conta na liña e despois escolle o cliente no campo `Customer`.

Neste momento o custo non é un gasto teu. Queda no balance de situación como un importe por recuperar.

Podes facer o mesmo nunha liña dun asento de diario. Unha [nota de débito](/purchases/debit-notes/) do provedor por un custo que fixeras facturable vai tamén a `Billable expenses` e ao mesmo cliente. Aparece como un importe negativo por repercutir.

::: note Os impostos do custo
- **Impostos que podes recuperar** (o IVE ou o GST das túas compras): usa o código de imposto na liña da compra como sempre. O imposto vai á túa conta de impostos e só o custo neto pasa a ser facturable.
- **Impostos que non podes recuperar**: non uses ningún código de imposto e indica o prezo completo. O imposto forma parte do custo que repercutes.
:::

### Facturalo

Aparece na mesma columna `Uninvoiced` da pestana `Customers`, xunto co tempo facturable. Fai clic no importe, marca os gastos e fai clic en `New Sales Invoice`.

::: accountant
Ao facturar, a liña da factura abóase en `Billable expenses - invoiced` (ingreso) e o custo orixinal pasa do activo `Billable expenses` a `Billable expenses - cost` (gasto). A conta de perdas e ganancias amosa así en liñas separadas o importe refacturado e o seu custo.
:::

Se a lista inclúe un importe negativo procedente dunha nota de débito, márcao xunto co custo ao que corresponde. Se non, facturaraslle ao cliente o custo completo e quedarás co aboamento do provedor.

### Marxe e rebaixa

A liña da factura parte do custo. Cambia o prezo na factura se engades unha marxe ou se decides asumir parte do custo. Só cambia o importe que vai a `Billable expenses - invoiced`. O importe que pasa a `Billable expenses - cost` é sempre o que pagaches, de xeito que a diferenza entre as dúas contas é o teu beneficio ou a túa perda nos gastos refacturados.

::: example
Pagaches 350 por materiais para un cliente e factúrasllos por 400. `Billable expenses - invoiced` amosa 400, `Billable expenses - cost` amosa 350 e o beneficio é de 50.
:::

### Un custo que non vas recuperar

| Cando | Que facer |
|---|---|
| Antes de facturar | Edita o pagamento ou a factura de compra e cambia a conta da liña de `Billable expenses` a unha conta de gastos normal. Pasa a ser un gasto teu |
| Ao facturar | Baixa o prezo ou indica un valor en `Discount` na liña da factura. Cun desconto do 100% regalas o custo |
| Despois de facturar | Unha [nota de crédito](/sales/credit-notes/) cunha liña á conta `Billable expenses - invoiced`. Isto reduce o que debe o cliente e deixa o custo como estaba. Nunha nota de crédito non podes escoller a propia conta `Billable expenses` |

### Poñer un custo nunha factura á man

A lista `Uninvoiced` é o camiño seguro. Se escribes ti mesmo o importe refacturado nunha factura, escolle `Billable expenses - invoiced` como conta na liña. Despois indícalle a Manager a que custo corresponde:

- **O custo xa estaba rexistrado.** Edita o pagamento ou a factura de compra. Na liña de `Billable expenses`, cambia `Invoice` de `Uninvoiced` a esa factura de venda.
- **O custo chega máis tarde.** Cando o rexistres, escolle `Billable expenses`, o cliente e, en `Invoice`, esa factura de venda.

::: warning
Se saltas este paso, o custo queda en `Billable expenses` coma se aínda estivese pendente de facturar. Os teus activos e o teu beneficio quedan sobrevalorados ata que o vincules.
:::
