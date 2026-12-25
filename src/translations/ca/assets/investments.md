---
title: "Inversions"
description: "Registreu les accions i altres valors que té l'empresa i mostreu-los a valor de mercat."
sourceHash: "7a347889c95d"
---
La pestanya `Investments` és per als valors que posseeix l'empresa: accions, participacions en fons, bons. Manager controla la quantitat de cadascun i els mostra al balanç general pel seu valor de mercat.

No és per a dipòsits a termini ni comptes d'estalvi, que són [comptes bancaris](/banking/bank-accounts/), ni per als equips propis de l'empresa, que són [actius fixos](/assets/fixed-assets/).

## Configuració

1. Activeu `Investments` amb `Customize`.
2. Feu clic a `New Investment`. Introduïu un `Name` i, si voleu, un `Code`, com ara el símbol de cotització.

Apareixen dos comptes: `Investments` (actiu) i `Investment gains (losses)` (ingressos).

## Comprar

Registreu un pagament.

1. Activeu la columna de quantitat: marqueu `Column` → `Qty`.
2. A la línia trieu el compte `Investments` i després la inversió.
3. Introduïu la `Qty` comprada i el preu.

## Vendre

Registreu un rebut de la mateixa manera: el compte `Investments`, la inversió, la `Qty` venuda i el preu. Introduïu la quantitat com a xifra positiva. Un pagament afegeix unitats a la vostra cartera i un rebut en treu.

## Corretatge i altres comissions

Una comissió sobre una venda redueix els diners que rebeu. Afegiu-la al rebut com a segona línia, a un compte de despesa com ara «Comissions de corretatge», amb un import **negatiu**.

::: example
Veneu 10 accions a 75.00 i l'intermediari es queda 15.00. El rebut té una línia de 10 accions a 75.00 al compte `Investments`, i una línia de −15.00 a «Comissions de corretatge». El total, 735.00, és el que arriba al vostre compte bancari.
:::

Una comissió sobre una compra és una segona línia, positiva, al pagament. Que vagi a un compte de despesa o que s'afegeixi al cost de la inversió, anotant-la a `Investments` → la inversió, depèn de la vostra normativa fiscal i comptable. Pregunteu-ho al vostre comptable.

## Preus de mercat

Aneu a `Settings` → `Investment Market Prices` i feu clic a `New Investment Market Price`. Introduïu la `Date`, la `Investment` i el preu per unitat. Si el preu cotitza en una moneda estrangera, trieu la moneda.

Afegiu un preu sempre que vulgueu actualitzar la valoració: a cada final de mes o d'exercici, per exemple.

## Com es valoren les inversions

El balanç general mostra cada inversió a **quantitat × l'últim preu de mercat** amb data igual o anterior a la data de l'informe.

La diferència entre aquest valor i el que vau pagar va a `Investment gains (losses)`, al compte de pèrdues i guanys. Com passa amb les monedes estrangeres, Manager ho calcula cada vegada que es genera un informe. No heu de comptabilitzar mai cap revaloració.

La pestanya `Investments` mostra `Qty`, `Market price` i `Market value` de cadascuna.

::: example
Compreu 100 accions a 20.00: cost 2,000. Al tancament de l'exercici el preu de mercat és de 23.00.

- Balanç general: `Investments` 2,300.
- Pèrdues i guanys: `Investment gains (losses)` 300.

L'any següent veneu totes les 100 a 22.00 i rebeu 2,200. Aquell any mostra una pèrdua de 100. En el conjunt dels dos anys el guany és de 200, que és el que realment heu guanyat.
:::

`Reports` → `Realized investment gains (losses)` mostra la part dels guanys que prové de vendes efectives.

Mentre no existeixi un preu de mercat d'una inversió amb data igual o anterior a la data de l'informe, la inversió figura pel que en vau pagar.

## Dividends i interessos

Registreu un rebut a un compte d'ingressos com ara «Ingressos per dividends». No modifica la quantitat ni el valor de la inversió.
