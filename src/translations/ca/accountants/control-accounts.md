---
title: "Comptes de control"
description: "Les línies del balanç que totalitzen els vostres clients, proveïdors, comptes bancaris i altres llibres auxiliars, i com dividir-les."
sourceHash: "9ddcd3f29660"
---
Un compte de control és una sola línia del balanç que representa molts saldos individuals.

::: owner
La línia `Accounts receivable` del vostre balanç general diu que els clients us deuen 12,400 en total. No diu qui. Això ho diu la pestanya `Customers`: cada client té el seu saldo, i els saldos sumen 12,400. La línia del balanç és el compte de control. La llista de clients que hi ha al darrere s'anomena llibre auxiliar.
:::

## Els comptes de control que crea Manager

| Llibre auxiliar (pestanya) | Compte de control per defecte | On se situa |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Actius |
| `Customers` | `Accounts receivable` | Actius |
| `Suppliers` | `Accounts payable` | Passius |
| `Inventory Items` | `Inventory on hand` | Actius |
| `Fixed Assets` | `Fixed assets, at cost` i `Fixed assets, accumulated depreciation` | Actius |
| `Intangible Assets` | `Intangible assets, at cost` i `Intangible assets, accumulated amortization` | Actius |
| `Investments` | `Investments` | Actius |
| `Employees` | `Employee clearing account` | Passius |
| `Capital Accounts` | `Capital Accounts` | Patrimoni |
| `Special Accounts` | `Special Accounts` | Actius |

Cadascun apareix quan afegiu el primer registre a la seva pestanya.

## Fer servir un compte de control en una transacció

Quan trieu un compte de control en una línia, Manager us demana a quin subcompte us referiu:

- El compte `Accounts receivable` demana el camp `Customer` i, opcionalment, el camp `Invoice`.
- El compte `Accounts payable` demana el camp `Supplier` i, opcionalment, el camp `Invoice`.
- El compte `Fixed assets, at cost` demana el camp `Fixed asset`.
- El compte `Capital Accounts` demana el compte de capital.
- El compte `Employee clearing account` demana el camp `Employee`.

Si deixeu el subcompte buit, Manager no pot saber de qui és el saldo que ha de canviar i porta l'import a `Suspense`.

## Per què en podeu voler més d'un

Per defecte teniu una línia per llibre auxiliar. De vegades no n'hi ha prou:

| Situació | Comptes de control personalitzats que cal crear |
|---|---|
| Una targeta de crèdit és un deute, no un actiu | Un compte de control de passiu «Targetes de crèdit» per a comptes bancaris |
| Voleu que cada banc surti en una línia pròpia | Un compte de control per banc |
| Préstecs a parts vinculades i de parts vinculades, portats com a comptes especials | «Préstecs per cobrar» a l'actiu i «Préstecs per pagar» al passiu |
| Vehicles i maquinària per separat | «Vehicles, a cost», «Maquinària, a cost» i els comptes de depreciació acumulada corresponents |
| Matèries primeres i productes acabats per separat | Dos comptes de control d'inventari |
| Comptes per cobrar comercials i no comercials | Dos comptes de control de clients |
| Sous per pagar i préstecs al personal | Dos comptes de control de treballadors |

## Crear un compte de control personalitzat

1. Aneu a `Settings` → `Control Accounts`.
2. Trieu la mena de llibre auxiliar a què correspon.
3. Feu clic a `New Control Account`.
4. Introduïu un nom al camp `Name`, opcionalment un codi al camp `Code`, i trieu al camp `Group` el grup del balanç on ha d'anar. Feu clic a `Create`.

## Assignar-hi registres

Quan hi ha almenys un compte de control personalitzat per a un llibre auxiliar, tots els registres d'aquell llibre auxiliar tenen un camp `Control account` al formulari.

1. Obriu el registre amb `Edit`: el compte bancari, el client, l'actiu fix, etcètera.
2. Trieu el compte de control al camp `Control account`.
3. Feu clic a `Update`.

Si deixeu el camp buit, el registre es queda al compte de control per defecte. Els actius fixos tenen dos camps, un per al cost i un altre per a la depreciació acumulada.

Totes les transaccions del registre, passades i futures, passen de cop al nou compte de control. Si ja no hi ha cap registre que faci servir el compte de control per defecte, aquest desapareix del pla de comptes. Continua sent el compte per defecte: un registre nou amb el camp `Control account` buit el fa tornar.

::: example Actius fixos per categoria
Una empresa vol tenir els terrenys i edificis, els vehicles i el mobiliari en línies separades, cadascuna amb la seva depreciació acumulada.

1. A `Settings` → `Control Accounts`, creeu tres comptes de control per als actius fixos a cost: «Terrenys i edificis», «Vehicles» i «Mobiliari».
2. Creeu-ne tres més per a la depreciació acumulada: «Terrenys i edificis, depreciació acumulada» i el mateix per als altres dos.
3. Poseu tots sis al mateix grup del balanç, de manera que cada línia de cost quedi al costat de la seva línia de depreciació.
4. Editeu cada actiu a la pestanya `Fixed Assets` i trieu-ne els dos comptes de control.
:::

::: example Una targeta de crèdit
1. `Settings` → `Control Accounts`, mena comptes bancaris, `New Control Account`, nom «Targetes de crèdit», grup `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, nom «Visa d'empresa», `Control account` «Targetes de crèdit».
3. Registreu les compres amb la targeta com a pagaments des de «Visa d'empresa». Registreu la liquidació de la targeta com una transferència entre comptes del vostre compte bancari a «Visa d'empresa».

El saldo de la targeta apareix ara dins dels passius.
:::

## Quan ja no en necessiteu un

Obriu el compte de control amb `Edit` i marqueu la casella `Inactive`. Queda amagat de les llistes de selecció i conserva l'historial. Només es poden desactivar els comptes de control que heu creat vosaltres, no els predefinits.
