---
title: "Estados financeiros"
description: "Crea unha conta de perdas e ganancias, un balance de situación, un estado de fluxos de efectivo e un estado de cambios no patrimonio neto, con columnas comparativas."
sourceHash: "3a6493047119"
---
Os estados financeiros son os informes que lles entregas aos propietarios, aos bancos e ás administracións tributarias. Están na pestana `Reports`, baixo `Financial Statements`.

## Como funcionan os informes en Manager

Os informes gárdanse, igual que os documentos.

1. Fai clic no nome dun informe. Verás os informes dese tipo que creaches antes.
2. Fai clic en `New Report`.
3. Enche o formulario e fai clic en `Create`.

O informe calcúlase de novo cada vez que o abres, así que sempre reflicte os teus datos actuais. Para facer a versión deste ano, abre a do ano pasado, fai clic en `Clone` e cambia as datas.

O que garda Manager é a definición do informe: as datas, o título, as columnas e as opcións. Non garda as cifras. Diso despréndense dúas cousas:

- Ao eliminar un informe gardado non se perde nada. Podes crealo de novo e obter as mesmas cifras, porque as transaccións seguen intactas.
- Podes preparar un informe para todo o ano o primeiro día do ano. Cada vez que o abras, mostrará o que vai de ano.

Podes facer clic en calquera cifra dun informe para ver as transaccións que hai detrás. Desde un informe podes usar `Print`, facer un `PDF`, envialo con `Email` ou usar `Copy to clipboard` para pegalo nunha folla de cálculo.

## Opcións que comparten a maioría dos informes

| Opción | Que fai |
|---|---|
| `Title`, `Description` | O encabezamento do informe |
| Columnas | Un ou varios períodos. Mira máis abaixo |
| `Accounting method` | `Accrual basis` (criterio de devindicación) ou `Cash basis` (criterio de caixa). Consulta [O beneficio non é efectivo](/concepts/profit-vs-cash/) |
| `Rounding` | Arredonda as cifras, por exemplo a unidades enteiras ou a miles |
| `Groups to collapse` | Mostra un grupo de contas como unha soa liña |
| `Show account codes` | Mostra os códigos ao lado dos nomes das contas |
| `Exclude zero balances` | Omite as contas baleiras |
| `Footer` | Texto na parte inferior |

## Columnas comparativas

Un informe pode ter varias columnas. Cada columna ten as súas propias datas e, nalgúns informes, a súa propia división.

Fai clic en `Add comparative column` para engadir unha. Usos:

| Queres | Columnas |
|---|---|
| Este ano fronte ao ano pasado | Dúas columnas coas datas de cada ano |
| Mes a mes | Doce columnas, unha por mes |
| Sucursal a sucursal | Unha columna por [división](/accountants/divisions-and-projects/), coas mesmas datas |
| O período e o acumulado | Unha columna para o mes e outra para o que vai de ano |

## Conta de perdas e ganancias

Os ingresos menos os gastos dun período. Cada columna ten as datas `From` e `To`, un nome opcional e unha división opcional.

A súa estrutura, incluídos subtotais como o beneficio bruto, procede da parte de perdas e ganancias do teu [plan de contas](/accountants/chart-of-accounts/).

Como lela:

| Liña | Pregunta á que responde |
|---|---|
| Vendas menos custo das vendas = beneficio bruto | Vendes por máis do que che custan as mercadorías? |
| Beneficio bruto menos gastos de explotación | Cobre esa marxe o custo de levar a empresa? |
| `Net profit (loss)` | O que queda |

O informe `Profit and Loss Statement by Group` mostra o detalle dun grupo, o que resulta útil cando o informe principal ten ese grupo contraído.

## Balance de situación

O activo, o pasivo e o patrimonio neto nunha data. Cada columna ten unha única data, no campo `Date`.

A opción `Layout` controla a disposición:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

A conta `Retained earnings` inclúe todo o beneficio ata a data do informe. Non hai unha liña separada de «resultado do exercicio actual»: para ese desagregado usa o estado de cambios no patrimonio neto.

O informe `Balance Sheet by Group` mostra o detalle dun grupo.

## Estado de fluxos de efectivo

Explica por que cambiou o saldo bancario ao longo dun período, en tres seccións:

| Sección | Contido habitual |
|---|---|
| Actividades de explotación | Diñeiro dos clientes, diñeiro para os provedores e o persoal, impostos |
| Actividades de investimento | Compra e venda de equipamento e de investimentos |
| Actividades de financiamento | Préstamos recibidos e devoltos, achegas e retiradas dos propietarios |

Preséntase en dúas formas: `Direct method`, que enumera o efectivo cobrado e pagado, e `Indirect method`, que parte do beneficio e o axusta polas partidas que non son efectivo.

A sección na que entran os movementos dunha conta establécese na propia conta, no campo `Cash Flow Statement`. Os grupos do estado créanse en `Settings` → `Cash Flow Statement Groups`.

## Estado de cambios no patrimonio neto

Para cada conta de patrimonio neto ao longo dun período: saldo ao comezo, movementos, saldo ao final. Para `Retained earnings` mostra o beneficio ou a perda do período nunha liña propia. Aquí é onde ves o beneficio do ano separado do dos anos anteriores.

## Balance de comprobación e libro maior

Baixo `General Ledger` (o libro maior):

| Informe | Mostra |
|---|---|
| `Trial Balance` | Todas as contas co seu saldo debedor ou acredor. O total do debe é igual ao total do haber |
| `General Ledger Summary` | Para cada conta: saldo inicial, cargos, aboamentos, saldo final |
| `General Ledger Transactions` | Todos os apuntamentos, de todas as contas ou dunha soa |

Isto é o que che vai pedir un contable ou un auditor.

## Estados a partir de cifras que xa tes

Ás veces necesitas un estado dun período que nunca se introduciu en Manager: un banco pídeche as perdas e ganancias do ano pasado, ou queres ter os anos anteriores como columnas comparativas. Se coñeces os totais, por exemplo por unha folla de cálculo, non tes que introducir cada transacción.

1. Crea un asento de diario con data do último día do período.
2. Aboa en cada conta de ingresos o seu total do período e carga en cada conta de gastos o seu total.
3. Cadra o asento contra `Retained earnings`: un cargo se o período deu beneficio.
4. Crea o informe `Profit and Loss Statement` para ese período. Repite o proceso para cada período anterior e engádeos como columnas comparativas.

O balance de situación non se ve afectado, porque o beneficio xa forma parte de `Retained earnings` de todos os xeitos. Consulta [Asentos de diario](/accountants/journal-entries/).

## Orzamentos e previsións

Baixo `Forecasts`, na pestana `Reports`, hai dous informes. Funcionan de xeito distinto.

### Orzamento

Un orzamento é un plan para un período que comparas co que pasou de verdade. Escríbese no propio informe.

1. Fai clic en `Profit and Loss Statement (Actual vs Budget)` e despois `New Report`.
2. Introduce `From` e `To`, escolle a opción de `Accounting method` e, se o orzamento é para unha soa división, unha `Division`.
3. Engade unha liña por cada conta de ingresos e de gastos que vaias orzar, co seu importe para o período en `Amount`. Introduce os ingresos como números positivos e os gastos como números negativos.
4. Se queres, marca `Exclude zero balances` e `Round decimals`. Fai clic en `Create`.

O informe mostra as cifras reais e as orzadas, unhas ao lado das outras, para ese período. Un informe contén un único orzamento. Para ter un orzamento por mes, crea o primeiro, despois usa `Clone` para cada mes seguinte e cambia as datas e os importes.

Constrúe primeiro o teu [plan de contas](/accountants/chart-of-accounts/): só podes orzar contas que existan.

### Previsión

Unha previsión proxecta os ingresos e os gastos cara ao futuro a partir dun importe inicial e dunha taxa de crecemento.

1. Vai a `Settings` → `Forecasts` e fai clic en `New Forecast`.
2. Introduce en `Date` a data do primeiro importe previsto e escolle en `Repeat` cada canto se repite, desde `Every day` ata `Every year`, ou `Never` para un importe único.
3. Se se repite, introduce `Growth`: a porcentaxe na que cada importe é maior que o anterior. Usa unha cifra negativa para unha baixada.
4. Engade unha liña por cada conta co seu importe inicial en `Amount`. Os ingresos son positivos e os gastos, negativos.
5. Vai a `Reports` → `Forecast Profit & Loss Statement` → `New Report` e engade unha columna por cada período que queiras ver. Este informe aparece cando xa tes unha previsión.

::: example
Unha previsión con data do 1 de abril, con `Every month`, `Growth` do 5% e unhas vendas de 10,000, dá 10,000 en abril, 10,500 en maio e 11,025 en xuño.
:::

Cousas que convén saber:

- **Todas as previsións contan en todos os informes de previsión.** Non podes escoller cales usa un informe. Marca `Inactive` nunha previsión para deixala fóra.
- Podes aproveitar isto. Fai unha previsión para os ingresos cun crecemento do 5% e outra para os gastos cun crecemento do 2%, e o informe combínaas.
- Fai que `Repeat` coincida coas columnas que pensas mostrar. Para columnas mensuais, introduce importes mensuais que se repitan con `Every month`.

Cando esteas satisfeito cunha previsión, escribe as súas cifras nun informe de orzamento para comparar con ela os resultados reais.

## Compartir os estados

Ponlles títulos claros aos informes e inclúe o período. Se envías o mesmo conxunto de informes cada mes, garda un informe de cada tipo e clónao cada mes.
