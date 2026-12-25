---
title: "Càlcul del cost de l'inventari"
description: "Com calcula Manager què us han costat les mercaderies que heu venut. El cost mitjà, els costos unitaris i la Correcció del cost d'inventari que heu d'executar."
sourceHash: "88594c6d35e8"
---
Quan veneu un article, Manager ha de saber què us va costar aquell article per poder mostrar el benefici. Si heu comprat el mateix article a preus diferents al llarg del temps, quin preu s'aplica?

## Cost mitjà

Manager fa servir una **mitjana ponderada mòbil**. Totes les unitats d'un article es tracten com un sol conjunt. Cada compra afegeix la seva quantitat i el seu cost al conjunt. El cost d'una unitat és el cost total del conjunt dividit per la seva quantitat. Cada venda en treu unitats a aquesta mitjana.

::: example
En compreu 10 a 5.00 i després 10 a 7.00. Teniu 20 unitats que han costat 120.00, de manera que la mitjana és 6.00. En veneu 8: el seu cost és 48.00. Encara teniu 12 unitats a 6.00, que valen 72.00.
:::

Proveu-ho. Compreu a preus diferents, veneu i observeu la mitjana.

<div data-widget="average-cost"></div>

Coses en què val la pena fixar-se:

- Una compra a un preu nou mou la mitjana de tot el que hi ha en existències.
- Una venda no mou la mitjana.
- El preu de venda no té res a veure amb el cost.

## On guarda Manager el cost: els costos unitaris

Manager desa el cost per unitat de cada article com una llista amb dates, a `Settings` → `Inventory Unit Costs`. Cada entrada té els camps `Date`, `Inventory Item` i `Unit cost`, aquest últim en la vostra moneda base.

Quan veneu un article, el doneu de baixa o el feu servir en producció, Manager busca el cost unitari de l'article **a la data de la transacció o abans** i fa servir el més recent. Una entrada continua vigent fins que una altra amb una data posterior la substitueix.

| Si | Llavors |
|---|---|
| L'article té un cost unitari a la data de la venda o abans | Cost de la venda = quantitat × aquest cost unitari |
| L'article no té cap cost unitari | Cost de la venda = zero. Les quantitats es mouen igualment. El vostre benefici queda sobrevalorat fins que ho arregleu |

## Correcció del cost d'inventari

Els costos unitaris **no** s'actualitzen automàticament cada vegada que compreu. Els actualitzeu vosaltres quan executeu `Inventory Cost Correction`.

Aquesta funció repassa totes les compres, vendes, baixes i ordres de producció de cada article per ordre de data, calcula la mitjana mòbil en cada punt i compara el resultat amb els costos unitaris que teniu. Després us mostra els canvis que proposa.

### Executeu-la

1. Aneu a `Settings` → `Inventory Unit Costs` i feu clic a `Inventory Cost Correction`. O bé, a la pestanya `Inventory Items`, feu clic a `Recalculate` damunt de la columna `Total cost`.
2. Manager fa una llista, article per article, dels costos unitaris que crearia, actualitzaria o suprimiria.
3. Deixeu marcats els que accepteu i feu clic a `Apply Changes`.

Els vostres informes canvien a l'instant: el cost de vendes, el benefici i el valor de les existències fan servir els nous costos unitaris.

### Quan cal executar-la

- Abans de mirar el benefici d'un període: com a mínim cada mes.
- Després d'introduir o corregir compres amb data passada.
- Després d'introduir ordres de producció.
- Al tancament de l'exercici, abans de bloquejar el període.

### Per què no és automàtica

Un canvi en una compra pot canviar el cost de totes les vendes posteriors d'aquell article, i de tot el que s'hagi fabricat amb ell. Fer-ho en silenci, cada vegada que deseu un document, faria que les xifres passades es moguessin sense avisar. Si l'executeu vosaltres, controleu quan canvien els números.

Respecta la [data de bloqueig](/accountants/lock-date/): els costos unitaris d'un període bloquejat no es toquen.

### També podeu definir els costos unitaris a mà

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. És útil per treballar amb costos estàndard, o per donar a un article el seu primer cost el dia que comenceu.

## El mateix exemple amb dates

| Data | Document | Qnt | Valor | Quantitat en propietat | Cost total | Mitjana |
|---|---|--:|--:|--:|--:|--:|
| 1 de març | Factura de compra, 10 a 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 de març | Factura de compra, 10 a 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 de març | Factura de venda, 8 a 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` crea un sol cost unitari per a l'article: 15 de març, 6.00. La venda del 15 de març genera llavors aquest assentament:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar | 96.00 | |
| Vendes d'inventari | | 96.00 |
| Cost inventari | 48.00 | |
| Inventari | | 48.00 |

Fins que no l'executeu, l'article no té cost unitari i les dues últimes línies són zero.

## Què entra en el cost

| Document | Efecte sobre el cost |
|---|---|
| Factura de compra, pagament o declaració de despeses amb l'article | Afegeix l'import de la línia, convertit a la moneda base al tipus de canvi del document, a `Inventory on hand` |
| `Freight-in` en una factura de compra | Afegeix el transport, els aranzels i costos semblants als articles d'inventari d'aquella factura, repartits en proporció al valor de cada línia |
| Una línia de compra amb l'article i el camp `Qty` buit | Afegeix l'import al valor de l'article sense canviar-ne la quantitat. Consulteu [Transport facturat per algú altre](#freight-billed-by-someone-else) |
| Nota de dèbit | Treu l'import tornat |
| Ordre de producció | El cost de l'article acabat és el dels materials utilitzats més qualsevol altre cost que hi afegiu. Consulteu [Kits i ordres de producció](/inventory/kits-and-production/) |
| Saldo inicial | Quantitat en propietat × el cost mitjà que introduïu |

L'impost que podeu recuperar no forma part del cost.

### Exemple de despeses d'enviament

Una factura de compra té dues línies: l'article A per 600 i l'article B per 400. El transport costa 100. Marqueu `Freight-in` i afegiu una línia de 100.

- El cost de l'article A passa a ser 600 + 60 = 660.
- El cost de l'article B passa a ser 400 + 40 = 440.

### Transport facturat per algú altre

`Freight-in` només funciona quan el transport és a la mateixa factura de compra que les mercaderies. Sovint no és així: una empresa de transport, un agent de duanes o la mateixa duana us facturen a part, o els pagueu al moment.

Afegiu vosaltres mateixos aquests costos als articles. A la factura de compra o al pagament del transport:

1. Afegiu una línia i trieu l'article d'inventari a què correspon el cost.
2. Esborreu el camp `Qty` perquè quedi buit.
3. Introduïu el cost com a import i expliqueu a la descripció de què es tracta.

L'import s'afegeix al valor de l'article a `Inventory on hand`. La quantitat no canvia, de manera que el cost mitjà de l'article puja. Afegiu una línia per a cada article que comparteix el cost.

::: example
Compreu 100 unitats a 4.00 a un proveïdor. Una empresa de missatgeria us factura 20.00 per portar-vos-les. A la factura de la missatgeria, afegiu una línia amb l'article, sense quantitat i amb 20.00. L'article té ara 100 unitats que han costat 420.00: una mitjana de 4.20.
:::

El mateix tipus de línia serveix a la factura del mateix proveïdor, en lloc de `Freight-in`, quan el cost no s'ha de repartir en proporció al valor. Un article pesant i barat pot merèixer una part més gran del transport que un de lleuger i car. El repartiment el decidiu vosaltres.

Els dos documents poden tenir dates diferents. El cost addicional compta des de la data del document del transport. Després, executeu `Inventory Cost Correction`.

## Quan es reconeix el cost

El cost de vendes es registra a la **data de la factura** (o a la data del rebut, si és una venda al comptat), no a la data de lliurament. L'ingrés i el seu cost cauen en el mateix període.

## Un saldo inicial també necessita un cost unitari

Un saldo inicial fixa la quantitat i el valor amb què comenceu. No crea cap cost unitari. Després d'introduir els saldos inicials, o bé executeu `Inventory Cost Correction` quan ja tingueu algunes transaccions, o bé afegiu per a cada article un cost unitari amb la vostra data d'inici, igual al seu cost mitjà inicial.

## El camp Mètode de valoració

Cada article té un camp `Valuation method` amb les opcions `First in, first out`, `Weighted average cost` i `Manual`. Registra quin mètode feu servir per a l'article i es pot mostrar com a columna. `Inventory Cost Correction` calcula una mitjana ponderada mòbil.

L'informe `Inventory Costing Calculation Worksheet` pot valorar les vostres existències finals en una data tant pel mètode «primer a entrar, primer a sortir» com pel del cost mitjà ponderat. És una ajuda de càlcul i no canvia els vostres comptes.

## Per a comptables

::: accountant
- El sistema és d'inventari permanent. Les compres s'activen al compte de control de l'inventari; el cost de vendes s'imputa a la data de la venda, al cost unitari vigent en aquella data.
- El cost unitari és una sèrie temporal de dades mestres, no una capa a nivell de transacció. Si canvieu o suprimiu un registre de cost unitari, es torna a calcular el cost de totes les sortides del seu interval.
- La correcció recorre cada article cronològicament, manté la quantitat i el valor acumulats, fixa el cost unitari de cada dia amb sortides en valor ÷ quantitat i fusiona els costos consecutius iguals. Itera perquè les cadenes d'ordres de producció convergeixin.
- Les sortides que deixarien la quantitat per sota de zero es valoren quan entrades posteriors restableixen una quantitat no negativa.
- En el moment de generar els informes, si un article té una quantitat en propietat zero o negativa i un valor residual, aquest valor es trasllada a `Negative inventory clearing`. Consulteu [Problemes amb l'inventari](/inventory/troubleshooting/).
- `Inventory Value Summary` ha de coincidir amb els comptes de control de l'inventari del balanç general.
:::
