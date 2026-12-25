---
title: "Ubicacions, transferències i baixes"
description: "Controleu les existències en més d'un lloc, moveu-les de l'un a l'altre i registreu les que s'han perdut, s'han fet malbé o s'han consumit."
sourceHash: "83c1ffe0bb75"
---
## Ubicacions de l'inventari

Si teniu existències en més d'un lloc, com ara un magatzem i una botiga, dos magatzems o una furgoneta, Manager pot controlar la quantitat física a cadascun.

### Configureu les ubicacions

Aneu a `Settings` → `Inventory Locations`. Sempre hi ha una ubicació integrada, la predeterminada, a la qual podeu canviar el nom. Feu clic a `New Inventory Location` per afegir-ne d'altres. Cadascuna té un camp `Name` i un camp `Code` opcional.

Quan afegiu les primeres ubicacions, tot el que ja teniu és a la ubicació predeterminada. Compteu què hi ha a cada lloc i després moveu-ho amb [transferències d'inventari](#inventory-transfers).

Quan deixeu de fer servir una ubicació, editeu-la i marqueu `Inactive`. Desapareix de les llistes i el seu historial es conserva.

### Feu-les servir

Quan teniu més d'una ubicació, els documents que mouen físicament mercaderies us demanen on:

| Document | Camp |
|---|---|
| Rebut de mercaderies | `To` |
| Nota d'entrega | `From` |
| Factura de venda amb `Also acts as delivery note` | `Inventory Location` |
| Factura de compra amb `Also acts as goods receipt` | `Inventory Location` |
| Rebut, pagament o declaració de despeses amb un article d'inventari | `Inventory Location` |
| Baixa d'inventari, ordre de producció | `Inventory Location` |

Si el deixeu buit, es fa servir la ubicació predeterminada.

### Consulteu les quantitats per ubicació

- Feu clic al valor de `Qty on hand` (existències físiques) d'un article a la pestanya `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Les ubicacions només s'apliquen a `Qty on hand` (existències físiques). La propietat i el cost es controlen per a l'article en conjunt: el cost mitjà és el mateix sigui on sigui l'article.

## Transferències d'inventari

Una transferència mou existències d'una ubicació a una altra. No canvia quantes unitats són vostres ni què valen, i no toca els vostres comptes.

Activeu `Inventory Transfers` amb `Customize`. Feu clic a `New Inventory Transfer`.

| Camp | Què s'hi posa |
|---|---|
| `Date` | Quan es van moure les mercaderies |
| `Reference` | Opcional |
| `From` | La ubicació d'on van sortir |
| `To` | La ubicació on van anar |
| Línies | `Item`, `Qty` |

El valor de `Qty on hand` (existències físiques) baixa en una ubicació i puja a l'altra. El total no canvia.

Una transferència mou el que hi ha físicament, tant si encara és vostre com si ja ho heu facturat a un client.

## Baixes d'inventari

Una baixa d'inventari (a Manager, «Liquidacions d'inventari») treu les existències que han desaparegut per un motiu diferent d'una venda:

- mercaderies fetes malbé, caducades o robades,
- una falta detectada en un recompte d'existències,
- mercaderies consumides per la mateixa empresa o regalades com a mostres.

Activeu `Inventory Write-offs`. Feu clic a `New Write-off`.

| Camp | Què s'hi posa |
|---|---|
| `Date` | Quan es va produir o es va detectar la pèrdua |
| `Reference` | Opcional |
| `Inventory Location` | On eren les existències |
| `Description` | El motiu |
| Línies | `Inventory Item`, `Qty` |
| `Account` | El compte de despesa que assumeix el cost. Deixeu el predeterminat per a les pèrdues ordinàries |
| `Tax Code` | Si la vostra normativa fiscal exigeix aplicar impost a les mercaderies destinades a ús propi |
| `Project`, `Division` | Si en feu servir |

### Què fa

Els valors de `Qty on hand` (existències físiques) i de `Qty owned` baixen. El cost dels articles, al seu cost unitari en aquella data, surt de `Inventory on hand`.

Baixa de 3 unitats amb un cost unitari de 6.00:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Liquidacions d'inventari | 18.00 | |
| Inventari | | 18.00 |

### Com es tria un altre compte

| Situació | Compte |
|---|---|
| Mostres regalades | Un compte de despesa de màrqueting |
| Mercaderies consumides a l'oficina | El compte de despesa que correspongui |
| Existències convertides en equipament per a l'empresa | `Fixed assets, at cost` i, després, l'actiu |
| Mercaderies que s'emporta el propietari | `Capital Accounts` → el propietari, com a retirada |

## Existències que trobeu: donar d'alta

De vegades en teniu més del que diuen els vostres registres: en un recompte apareixen unitats de més, un proveïdor us ha lliurat més del que us ha facturat, o tornen a aparèixer mercaderies que havíeu donat de baixa. No hi ha cap pestanya per donar existències d'alta. Feu servir un assentament comptable.

1. `Journal Entries` → `New Journal Entry`.
2. Marqueu `Column` → `Item` i `Column` → `Qty`.
3. A la primera línia, trieu l'article d'inventari. El compte passa a ser `Inventory on hand`. Introduïu al camp `Qty` la quantitat trobada i, al camp `Debit`, el valor d'aquestes unitats.
4. A la segona línia, aboneu el mateix import al compte que feu servir per als ajustos d'existències. El més habitual és triar el compte on van les vostres baixes, perquè així els guanys i les pèrdues dels recomptes es compensen en un sol lloc.

Manager no us calcula el valor. El trieu vosaltres:

| Situació | Valor que cal fer servir |
|---|---|
| Unitats de més trobades en un recompte | Quantitat × el valor actual de `Average cost` de l'article. La mitjana no canvia |
| Mercaderies donades de baixa abans que han tornat a aparèixer | L'import de la baixa original, perquè s'anul·li exactament |
| Un article que fa molt de temps que no es compra | Quantitat × un preu actual de proveïdor, si les vostres normes comptables ho permeten |

Alta de 2 llums amb un cost mitjà de 196.06:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Inventari (Llum de taula, Qnt 2) | 392.12 | |
| Liquidacions d'inventari | | 392.12 |

Un sol assentament comptable pot donar d'alta diversos articles: afegiu una línia al deure per a cadascun i una línia a l'haver pel total.

## Recomptes d'existències

Feu recompte de les existències amb regularitat: com a mínim al tancament de l'exercici.

1. Afegiu la columna `Qty on hand` (existències físiques) a la llista `Inventory Items` i feu clic a `Copy to clipboard` per enganxar-la en un full de càlcul i tenir un full de recompte.
2. Compteu.
3. Per a cada article en què el recompte sigui **inferior** a la xifra de Manager, introduïu una baixa per la diferència.
4. Per a cada article en què el recompte sigui **superior**, esbrineu primer per què. Normalment és que no es va introduir una compra o un rebut de mercaderies, o que una venda es va introduir dues vegades. Corregiu-ho. Si no trobeu cap causa, doneu d'alta l'excedent. Consulteu [Existències que trobeu: donar d'alta](#stock-you-find-writing-on).
5. Executeu `Inventory Cost Correction`.

Per introduir moltes línies de baixa de cop, feu servir `Batch Create`. Consulteu [Llistes i eines massives](/customize/lists-and-bulk-tools/).
