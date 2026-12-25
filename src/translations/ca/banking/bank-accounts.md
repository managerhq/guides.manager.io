---
title: "Comptes bancaris i d'efectiu"
description: "Afegiu els comptes bancaris, les caixes i les targetes de crèdit, i enteneu els saldos que Manager mostra per a cadascun."
sourceHash: "cf1b30d7cb99"
---
A Manager, un compte bancari o d'efectiu és qualsevol lloc on l'empresa guarda diners: un compte corrent, un compte d'estalvi, una caixa, la caixa menuda, un servei de pagament com ara PayPal o una targeta de crèdit. Manager els tracta tots de la mateixa manera.

Activeu la pestanya `Bank and Cash Accounts` amb `Customize` si encara no ho heu fet.

## Afegir un compte

1. Obriu `Bank and Cash Accounts` i feu clic a `New Bank or Cash Account`.
2. Ompliu el formulari i feu clic a `Create`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Name` | El nom que doneu al compte, per exemple «Compte d'empresa ANZ» o «Caixa de la botiga» |
| `Code` | Codi curt opcional |
| `Currency` | Només es mostra si teniu monedes estrangeres. Deixeu-lo buit per a la moneda base |
| `Division` | Només es mostra si feu servir divisions |
| `Control account` | Només es mostra si heu creat comptes de control personalitzats per als comptes bancaris. Feu-lo servir per mostrar una targeta de crèdit com a passiu: vegeu [Comptes de control](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Marqueu la casella per registrar l'IBAN |
| `Can have pending transactions` | Marqueu la casella en els comptes en què un pagament es pot registrar abans que el banc el processi. S'explica més avall |
| `Credit limit` | Marqueu la casella per registrar el límit d'un descobert o d'una targeta |
| `Inactive` | Amaga de les llistes un compte tancat |

Un compte nou té saldo zero. Per introduir els diners que ja hi ha, aneu a `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Vegeu [Saldos inicials](/accountants/starting-balances/).

::: note Afegiu només els comptes que pertanyen a l'empresa
No afegiu un compte bancari personal ni una targeta personal que només es fa servir per a l'empresa de tant en tant. El que s'hagi comprat amb aquests mitjans, registreu-ho com una [declaració de despeses](/purchases/expense-claims/).
:::

Quan afegiu el primer compte, es creen dos comptes al pla de comptes: `Cash & cash equivalents`, que suma al balanç general tots els comptes bancaris i d'efectiu, i `Inter Account Transfers`, que s'explica a [Transferències entre comptes](/banking/transfers/).

## Diners que entren, diners que surten

Hi ha tres pestanyes que registren els moviments d'un compte bancari o d'efectiu:

| Pestanya | Què registra |
|---|---|
| `Receipts` | Diners rebuts |
| `Payments` | Diners pagats |
| `Inter Account Transfers` | Diners que passen d'un dels vostres comptes a un altre |

Vegeu [Rebuts i pagaments](/banking/receipts-and-payments/).

## Les columnes

| Columna | Significat |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Transaccions importades a les quals encara cal assignar un compte. Feu clic al nombre per ocupar-vos-en |
| `Cleared balance` | El total de les transaccions que el banc ha processat. Hauria de coincidir amb l'extracte bancari |
| `Pending deposits` | Diners que heu registrat com a rebuts i que el banc encara no ha processat |
| `Pending withdrawals` | Pagaments que heu registrat i que el banc encara no ha processat |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. El que hi haurà al compte quan tot s'hagi processat. És el saldo dels vostres llibres |
| `Last Bank Reconciliation` | La data de l'última conciliació del compte |

Feu servir `Edit columns` per triar quines es mostren.

## Pendents i liquidades

Algunes transaccions triguen. Esteneu un xec el dia 28 i el proveïdor l'ingressa el dia 4. Cobreu amb targeta el divendres i els diners arriben al compte el dilluns.

Si la casella `Can have pending transactions` està marcada al compte, cada rebut, pagament i transferència d'aquest compte té un camp `Cleared`, que indica quan s'ha liquidat la transacció, és a dir, quan l'ha processada el banc:

| Opció | Significat |
|---|---|
| `On the same date` | El banc l'ha processada en la data de la transacció |
| `On a later date` | Introduïu la data en què ha aparegut a l'extracte bancari. Deixeu la data buida mentre encara espereu: aleshores la transacció consta com a `Pending` |

Als vostres llibres, la transacció compta des de la seva pròpia data. A l'hora de quadrar amb l'extracte bancari, compta des de la data de liquidació. Aquesta diferència és el que fa que la [conciliació bancària](/banking/reconciliation/) funcioni.

Per a una caixa, deixeu `Can have pending transactions` sense marcar. L'efectiu no està mai pendent. També podeu deixar-la sense marcar en un compte bancari que només ompliu important extractes: les transaccions importades sempre es liquiden en la seva pròpia data.

### Quan una transacció pendent es liquida

A la pestanya `Bank and Cash Accounts`, feu clic a la xifra del compte que hi ha a `Pending deposits` o a `Pending withdrawals`. Manager mostra les transaccions que encara estan en espera. Feu clic a `Edit` a la que ja ha arribat al banc i introduïu la data de l'extracte.

## Comptes d'efectiu

Creeu un compte d'efectiu per a cada lloc on tingueu diners en metàl·lic: «Caixa de la botiga», «Caixa menuda». Registreu les vendes al comptat com a rebuts a la caixa, i l'ingrés de la recaptació al banc com una transferència entre comptes de la caixa al compte bancari.

Compteu l'efectiu amb regularitat i compareu-lo amb el saldo de Manager. Si no coincideixen, registreu un pagament (falten diners) o un rebut (en sobren) contra un compte com ara «Diferències de caixa».

## Targetes de crèdit

Una targeta de crèdit que pertany a l'empresa és un compte bancari amb saldo negatiu. Les compres són pagaments fets amb la targeta, de manera que el saldo baixa. Les devolucions i el pagament de la liquidació de la targeta el tornen a fer pujar.

1. Afegiu la targeta com a compte bancari. Marqueu `Credit limit` per registrar el límit de la targeta.
2. Registreu cada compra com un pagament des de la targeta.
3. Registreu el pagament de la liquidació de la targeta com una transferència entre comptes del compte bancari a la targeta.

Si ja devíeu diners a la targeta quan vau començar a fer servir Manager, introduïu-ne el saldo inicial com un import negatiu.

Podeu mostrar la targeta al balanç general de dues maneres. Totes dues són correctes.

| On es mostra la targeta | Com | És útil per |
|---|---|---|
| Dins de `Cash & cash equivalents`, restant-ne | No feu res. És el comportament per defecte | Veure d'un cop d'ull quants diners us queden un cop pagada la targeta |
| Com a passiu | Creeu, dins dels passius, un compte de control personalitzat per als comptes bancaris, anomenat per exemple «Targetes de crèdit», i trieu-lo a `Control account` a la targeta. Vegeu [Comptes de control](/accountants/control-accounts/) | Veure per separat el que teniu i el que deveu. És millor si no liquideu la targeta cada mes |

A la pestanya `Bank and Cash Accounts` el saldo de la targeta és negatiu en tots dos casos. Dins dels passius, a la pestanya `Summary`, el mateix saldo es mostra com un import positiu que deveu.

## Importar extractes en lloc d'escriure

Si el vostre banc us permet descarregar extractes, podeu importar-los i categoritzar-ne les línies, en lloc d'introduir a mà cada rebut i cada pagament. Vegeu [Importar extractes bancaris](/banking/import-bank-statements/).
