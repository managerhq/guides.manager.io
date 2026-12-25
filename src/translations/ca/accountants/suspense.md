---
title: "El compte «Sense classificar»"
description: "Què és el compte «Sense classificar», què hi porta imports i com buidar-lo."
sourceHash: "a7119c5a9774"
---
`Suspense` és on Manager posa un import quan no sap on pertoca. Us permet desar una feina inacabada sense que la comptabilitat deixi de quadrar.

Apareix a la pestanya `Summary`, sota `Equity`, només quan té saldo. **Una comptabilitat acabada no té cap línia «Sense classificar».**

No podeu crear, reanomenar, moure ni eliminar el compte `Suspense`, i no surt al pla de comptes. Allà on un formulari mostra `Suspense` en gris en un camp de compte buit, és on anirà l'import fins que trieu alguna cosa.

## Què porta imports a «Sense classificar»

| Causa | Com es corregeix |
|---|---|
| Una línia d'un rebut, d'un pagament o d'una factura no té res al camp `Account` ni al camp `Item` | Obriu el document i trieu el compte |
| Transaccions bancàries importades que encara no s'han categoritzat | Categoritzeu-les: vegeu [Importar extractes bancaris](/banking/import-bank-statements/) |
| Una línia fa servir un compte de control però hi falta el subcompte, per exemple `Accounts receivable` sense client o `Fixed assets, at cost` sense actiu | Trieu el client, el proveïdor, l'actiu, el treballador o el subcompte que correspongui |
| Un assentament comptable en què el deure i l'haver no coincideixen | Corregiu l'assentament |
| Un rebut o un pagament amb la casella `Fixed total` marcada, en què les línies no sumen el total | Corregiu les línies o el total |
| Un rebut o un pagament sense cap compte bancari triat | Trieu el compte |
| Un article no inventariat que no té cap compte definit | Definiu el compte a l'article, a `Settings` → `Non-inventory Items` |
| Un ítem de nòmina que no té cap compte definit | Definiu el compte a `Settings` → `Payslip Items` |
| Una declaració de despeses sense res triat al camp `Paid by` | Obriu la declaració de despeses i trieu qui ha pagat |

## Buideu-lo

1. A la pestanya `Summary`, feu clic al saldo del compte `Suspense`.
2. Manager mostra totes les transaccions que hi contribueixen.
3. Obriu cadascuna amb `Edit` i completeu-la.

Quan l'última està corregida, la línia desapareix.

::: warning No buideu «Sense classificar» amb un assentament comptable
Un assentament que porta el saldo a un altre lloc fa desaparèixer la línia i deixa totes les transaccions defectuoses tal com estaven. Aleshores tant el balanç general com el compte de pèrdues i guanys són erronis, i els problemes són molt més difícils de trobar. Corregiu les transaccions mateixes.
:::

::: tip Moltes de cop
Si hi ha dotzenes de transaccions a «Sense classificar» pel mateix motiu, per exemple centenars de línies bancàries importades, no les corregiu d'una en una. Feu servir [regles bancàries](/banking/bank-rules/) per a les línies importades, o `Batch Update` per a tota la resta. Vegeu [Llistes i eines massives](/customize/lists-and-bulk-tools/).
:::

## He de fer mai un apunt a «Sense classificar» expressament?

De vegades, per poc temps. Si arriben diners i encara no sabeu a què corresponen, registrar-los sense compte és millor que endevinar: es quedaran a `Suspense`, on no us en podreu oblidar. Torneu-hi i corregiu-ho quan ho sapigueu.

No el feu servir com a lloc permanent per a res, i buideu-lo abans de generar informes per a una declaració d'impostos o per al vostre comptable.
