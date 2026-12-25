---
title: "Transaccions recurrents"
description: "Configureu factures de venda i de compra, rebuts de sou i assentaments comptables que es repeteixen, i creeu-los cada període amb uns quants clics."
sourceHash: "1a0ba54e5fab"
---
Algunes transaccions són iguals cada mes: el lloguer, una factura d'iguala, un sou, la quota d'un préstec. Una transacció recurrent és una plantilla amb un calendari. Quan en venç una, Manager us ho recorda i us crea el document.

## Què pot ser recurrent

Pressupostos, comandes de venda, factures de venda, comandes de compra, factures de compra, rebuts, pagaments, transferències entre comptes, rebuts de sou i assentaments comptables. Cada tipus està disponible quan la seva pestanya està activada.

## Creeu-ne una

**A partir d'un document existent** (el més fàcil): obriu el document amb `View`, feu clic a `Copy to` i trieu `New Recurring Sales Invoice` o l'opció equivalent. Manager copia el contingut; vós hi afegiu el calendari.

**Des de zero:** aneu a `Settings` → `Recurring Transactions`, trieu el tipus i feu clic al botó `New Recurring …`.

### El calendari

| Camp | Significat |
|---|---|
| Data de la propera emissió | La data que ha de portar el proper document |
| `Every` | Amb quina freqüència: un nombre de mesos, setmanes o dies. Per a una freqüència anual, poseu 12 mesos |
| Dia del mes | Per als calendaris mensuals: el mateix dia cada mes, o l'últim dia |
| Finalitza | `Until further notice`, o en una data |

La resta del formulari és igual que la del document corrent: client o proveïdor, línies, imports, codis d'impost. Les factures de venda recurrents també tenen les condicions de pagament en dies.

## Com es creen

Les transaccions recurrents **no es creen en silenci**. Manager espera que ho confirmeu, perquè res no es comptabilitzi als vostres llibres ni s'enviï a cap client sense que ho sapigueu.

1. Quan arriba la propera data d'una plantilla, apareix un comptador al costat de la pestanya corresponent, i la pestanya mostra un avís que hi ha transaccions recurrents pendents.
2. Feu clic a l'avís per veure la llista de pendents.
3. Marqueu les que vulgueu crear i feu clic a `Batch Create`.

Cada document:

- porta la data prevista al calendari,
- rep el número de referència automàtic següent, i
- a partir d'aleshores és un document corrent. Editar-lo no canvia la plantilla.

La propera data de la plantilla avança llavors un interval.

::: tip Posar-se al dia
Si fa tres mesos que no obriu Manager, una plantilla mensual va tres períodes endarrerida. Cada `Batch Create` crea un període, de manera que repetiu-ho fins que no quedi res pendent.
:::

## Canviar-la o aturar-la

Aneu a `Settings` → `Recurring Transactions`, obriu la plantilla i editeu-la. Els canvis s'apliquen als documents que es creïn a partir d'aleshores. Per aturar-la, poseu-hi una data de finalització o esborreu la plantilla. Els documents ja creats no es veuen afectats.

Per saltar un període, per exemple quan un client atura una subscripció durant un mes, editeu la plantilla i avanceu la data de la propera emissió fins a la propera data en què sí que voleu un document.

Per canviar només un document, creeu-lo primer i després editeu el document.

## Coses que varien una mica

Si l'import canvia cada vegada, com en una factura d'electricitat, una transacció recurrent igualment estalvia feina: creeu-la des de la llista de pendents i després editeu l'import al document.

## Idees

| Recurrent | Per a |
|---|---|
| Factura de venda | Lloguer cobrat a llogaters, iguales, subscripcions, contractes de manteniment |
| Factura de compra | Lloguer, arrendaments, quotes d'assegurances, subscripcions de programari |
| Pagament | Quotes de préstecs, ordres permanents |
| Rebut de sou | Personal amb sou fix |
| Assentament comptable | Imputar mes a mes una despesa anticipada, una periodificació mensual |
| Transferència entre comptes | Una transferència periòdica a un compte d'estalvi o de reserva per a impostos |
