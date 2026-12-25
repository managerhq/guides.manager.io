---
title: "Kits i ordres de producció"
description: "Veneu diversos articles com un sol lot i convertiu materials en productes acabats."
sourceHash: "874ed90b192b"
---
Hi ha dues funcions per als articles fets d'altres articles. Es diferencien en una cosa: un **kit** no és mai en existències per si mateix, mentre que una **ordre de producció** crea un article nou que sí que ho és.

| | Kit d'inventari | Ordre de producció |
|---|---|---|
| Què és | Un lot que es ven en una sola línia | Un registre d'haver fabricat alguna cosa |
| Té quantitat pròpia en existències | No | Sí: l'article acabat |
| Quan surten de les existències els components | En el moment de la venda | En el moment de la producció |
| Va bé per a | Lots de regal, paquets d'iniciació, lots que es munten quan es venen | Fabricació, muntatge per tenir en existències, reenvasament |

## Kits d'inventari

### Creeu un kit

Aneu a `Settings` → `Inventory Kits` i feu clic a `New Inventory Kit`.

| Camp | Què s'hi posa |
|---|---|
| `Item code`, `Item name` | Com apareix el kit als documents |
| `Unit Name` | Opcional |
| `Bill of materials` | La llista de materials: els articles d'inventari d'un kit i la quantitat de cadascun |
| Camps de `Autofill` | Descripció, preu de venda i codi d'impost per defecte |
| `Custom income account` | Si les vendes del kit han d'anar a un compte diferent de `Inventory - sales` |

### Veneu un kit

Trieu el kit al camp `Item` d'una factura de venda, una comanda de venda o un pressupost. El client veu una sola línia amb un sol preu.

Per darrere, la quantitat de cada component baixa en la seva quantitat per kit multiplicada pel nombre de kits venuts, i el cost de cada component passa al cost de vendes.

::: example
Un «Kit d'iniciació al cafè» conté 1 molinet i 2 bosses de cafè en gra, i es ven per 90. Veneu 3 kits.

- Ingressos: 270.
- Existències: 3 molinets menys i 6 bosses de cafè menys.
- Cost de vendes: 3 × el cost unitari del molinet + 6 × el cost unitari del cafè.
:::

No hi ha cap pas de muntatge ni res a comptar pel que fa al kit mateix.

## Ordres de producció

Una ordre de producció diu: «en aquesta data hem fet servir aquests materials i hem fabricat tantes unitats d'aquell article».

### Configuració

1. Creeu articles d'inventari per als materials i per al producte acabat.
2. Activeu `Production Orders` amb `Customize`.

### Registreu la producció

Feu clic a `New Production Order`.

| Camp | Què s'hi posa |
|---|---|
| `Date` | Quan es va acabar la producció |
| `Reference` | Opcional |
| `Inventory Location` | On es va fer. Els materials surten d'aquesta ubicació i els productes acabats hi entren |
| `Description` | Opcional |
| `Finished item`, `Qty` | Què heu fabricat i quantes unitats |
| `Bill of materials` | Cada material i la quantitat **total** utilitzada per a tot el lot, no per unitat |
| `Add non-inventory cost into production` | Marqueu la casella per afegir costos que no són materials. Cada línia té un camp `Account` i un camp `Amount` |

### Què fa

- La quantitat de cada material baixa.
- La quantitat de l'article acabat puja.
- El cost dels materials, als seus costos unitaris en aquella data, més els costos que hi hàgiu afegit, es converteix en el cost dels productes acabats.

::: example
Feu 100 pots de melmelada amb 40 kg de fruita (cost unitari 2.00), 30 kg de sucre (cost unitari 1.00) i 100 pots (cost unitari 0.50). Hi afegiu 60 de mà d'obra.

| | Qnt | Cost unitari | Cost |
|---|--:|--:|--:|
| Fruita | 40 | 2.00 | 80.00 |
| Sucre | 30 | 1.00 | 30.00 |
| Podeu | 100 | 0.50 | 50.00 |
| Mà d'obra (cost afegit) | | | 60.00 |
| **100 pots de melmelada** | | | **220.00** |

Cada pot de melmelada costa 2.20.
:::

### Com s'hi afegeixen la mà d'obra i les despeses generals

`Add non-inventory cost into production` treu un import d'un altre compte i el posa dins del cost dels productes acabats. A l'exemple, s'abonen 60 al compte que trieu, normalment el vostre compte de despesa de salaris, i passen a formar part de `Inventory on hand`. Aquest cost salarial arriba llavors al compte de pèrdues i guanys com a cost de vendes quan es ven la melmelada, i no com a salaris quan es va pagar.

### Després, executeu la Correcció del cost d'inventari

El cost d'un article acabat depèn dels costos unitaris dels seus materials, i el cost unitari de l'article acabat mateix el fixa `Inventory Cost Correction`. Executeu-la després d'introduir ordres de producció. Resol també les cadenes, en què el producte d'una ordre de producció és el material d'una altra. Consulteu [Càlcul del cost de l'inventari](/inventory/costing/).

### Reparacions i millores d'un article en existències

Una ordre de producció també pot afegir cost a un article que ja teniu, sense fabricar-ne cap més. Introduïu l'article al camp `Finished item` amb un valor de 0 al camp `Qty`. Poseu les peces utilitzades a `Bill of materials` i afegiu la mà d'obra amb `Add non-inventory cost into production`.

Les peces surten de les existències. El seu cost, i el de la mà d'obra, s'afegeixen al valor de l'article acabat. La seva quantitat no canvia, de manera que el seu cost mitjà puja.

::: example
Un concessionari té cada cotxe en venda com un article d'inventari, i els recanvis també com a articles d'inventari. Abans de vendre un cotxe d'ocasió, el taller hi munta dos pneumàtics nous de les existències i hi dedica 80 de mà d'obra. L'ordre de producció té el cotxe com a article acabat amb una quantitat de 0, dos pneumàtics a la llista de materials i 80 de cost afegit. Els pneumàtics surten de les existències i el cost del cotxe puja en el cost dels pneumàtics més 80. Quan es ven el cotxe, tot aquest cost es converteix en cost de vendes.
:::

### Coses que cal saber

- La producció es registra en un sol pas. No hi ha cap fase separada de «producció en curs»: introduïu l'ordre de producció quan els productes estiguin acabats.
- Si els materials realment utilitzats són diferents dels de la recepta, introduïu el que s'ha utilitzat realment.
- Per reenvasar, per exemple per repartir un sac de 25 kg en bosses d'1 kg, feu servir una ordre de producció: el material és 1 sac i l'article acabat són 25 bosses.

## Quina he de fer servir?

- Teniu els productes acabats al prestatge i voleu saber quants n'hi ha: ordre de producció.
- Munteu el lot només quan us el demanen: kit.
