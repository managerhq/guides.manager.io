---
title: "Declaracions de despeses"
description: "Registreu les despeses de l'empresa que algú ha pagat amb els seus propis diners i torneu-los-hi."
sourceHash: "c3de8b983313"
---
Un treballador compra paper per a la impressora amb la seva pròpia targeta. El propietari paga en efectiu, de la seva butxaca, un dinar de feina. L'empresa no ha pagat, de manera que no hi ha cap pagament per registrar, però sí que hi ha una despesa, i ara l'empresa deu diners a aquesta persona.

Una declaració de despeses registra totes dues coses.

Feu-ne servir una també per a una despesa de l'empresa carregada a una targeta de crèdit personal. No configureu la targeta personal com a compte bancari.

Les declaracions de despeses també serveixen per a les dietes: un import per quilòmetre per l'ús d'un cotxe particular, o una dieta diària de manutenció. No s'ha pagat a cap botiga, però l'empresa té una despesa i deu diners a la persona. Descriviu la dieta a `Payee` o a `Description`, per exemple «Quilometratge», i introduïu la quantitat i l'import unitari a la línia.

Activeu `Expense Claims` amb `Customize`.

## Qui pot ser el pagador

| Pagador | On es configura | L'empresa li deu els diners a través de |
|---|---|---|
| Un treballador | Pestanya `Employees` | `Employee clearing account` |
| Un propietari | Pestanya `Capital Accounts` | El seu compte de capital |
| Qualsevol altra persona | `Settings` → `Expense Claim Payers` | `Expense claims` |

Una persona pot estar configurada en més d'un d'aquests llocs. Un soci, per exemple, es pot afegir també com a pagador de despeses per mantenir les declaracions del dia a dia fora del seu compte de capital. Llavors apareix dues vegades a la llista `Paid by`, de manera que convé donar als dos registres noms que pugueu distingir.

## Introduir una declaració

Obriu `Expense Claims` i feu clic a `New Expense Claim`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Date` | La data del tiquet o justificant |
| `Reference` | Opcional |
| `Paid by` | La persona que ha pagat |
| `Payee` | La botiga o el proveïdor que ha rebut els diners |
| `Description` | Opcional |
| Línies | `Account` (la despesa), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Marqueu-ho si els imports del tiquet inclouen l'impost, com sol passar |

Adjunteu una foto del tiquet després de desar.

Si la despesa s'ha de repercutir a un client, trieu `Billable expenses` com a compte i després el client. Vegeu [Temps i despeses facturables](/sales/billable-time/).

## Què fa

Una declaració d'un treballador per 66.00 de material d'oficina, amb un 10% d'impost inclòs:

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Material d'oficina | 60.00 | |
| Impost a pagar | 6.00 | |
| Compte compensacions per a salaris (el treballador) | | 66.00 |

## Tornar els diners a la persona

Registreu un pagament contra el mateix compte on la declaració va fer l'abonament:

| El pagador era | Línia del pagament |
|---|---|
| Un treballador | `Employee clearing account` → el treballador. O afegiu l'import al seu pròxim pagament de salari: la declaració ja forma part del seu saldo |
| Un propietari | Sovint, res. La declaració ha augmentat el que l'empresa deu al propietari, com una aportació. Si de tota manera li pagueu: `Capital Accounts` → el propietari |
| Un pagador de despeses | `Expense claims` → el pagador |

Pot ser que un administrador o un empresari individual configurat com a pagador de despeses no vulgui recuperar els diners. En aquest cas, saldeu la declaració amb un [assentament comptable](/accountants/journal-entries/): càrrec a `Expense claims` → el pagador, abonament al compte de préstec de l'administrador o al compte de patrimoni net del propietari.

## Declaració de despeses o pagament?

| Qui ha pagat | Feu servir |
|---|---|
| L'empresa, des del seu compte bancari, targeta o caixa | Un pagament |
| Una persona, amb els seus propis diners | Una declaració de despeses |
| Un proveïdor a crèdit | Una factura de compra |

`Reports` → `Expense Claims Summary` mostra les declaracions, els reemborsaments i el saldo pendent de cada pagador de despeses. No inclou les declaracions dels treballadors, que són al saldo de cada treballador a la pestanya `Employees`, ni les dels propietaris, que són als seus comptes de capital. Si voleu les declaracions de tothom en un sol informe, configureu tothom com a pagador de despeses.
