---
title: "Comptes de capital"
description: "Controleu què ha aportat cada propietari a l'empresa, què n'ha retirat i què hi ha guanyat."
sourceHash: "7187821dab87"
---
Un compte de capital registra la participació d'un propietari en l'empresa. Feu-lo servir per a empresaris individuals, socis i membres d'empreses semblants gestionades pels seus propietaris.

::: owner
L'empresa i el seu propietari estan separats en els llibres, encara que la llei els tracti com un de sol. Quan passeu diners vostres al compte bancari de l'empresa, l'empresa no els ha guanyat: us els deu. Quan retireu diners per a vosaltres, l'empresa no els ha gastat: us ha tornat una part de la vostra participació. El compte de capital és on es registren totes dues coses.
:::

## Configuració

1. Activeu `Capital Accounts` amb `Customize`.
2. Feu clic a `New Capital Account` i introduïu el nom del propietari. Afegiu-ne un per a cada propietari.

Tots els comptes de capital se sumen a la línia `Capital Accounts`, dins del patrimoni net del balanç general. El saldo de cadascun és a la pestanya `Capital Accounts`.

Quants en necessiteu depèn de l'empresa: un per a un empresari individual, un per a cada soci d'una societat, un per a cada beneficiari d'un fideïcomís, un per a cada partícip d'un fons.

Podeu canviar el nom de la línia del balanç, per exemple a «Patrimoni net del propietari» per a un empresari individual. Editeu el compte a `Settings` → `Chart of Accounts`.

Quan un propietari se'n va, el seu compte de capital no es pot suprimir, perquè hi ha transaccions que hi fan referència. Editeu-lo i marqueu `Inactive`.

## Registrar les operacions del propietari

| Què ha passat | Què es registra | Línia |
|---|---|---|
| El propietari aporta diners a l'empresa | Rebut | `Capital Accounts` → el propietari |
| El propietari retira diners | Pagament | `Capital Accounts` → el propietari |
| L'empresa paga una factura particular del propietari | Pagament | `Capital Accounts` → el propietari |
| El propietari paga de la seva butxaca una despesa de l'empresa | [Declaració de despeses](/purchases/expense-claims/) amb el propietari a `Paid by` | El compte de despesa |
| El propietari s'emporta existències per a ell mateix | [Baixa d'inventari](/inventory/locations-and-write-offs/) | Compte: `Capital Accounts` → el propietari |
| Un pagament és en part particular, com ara una factura de telèfon | Pagament amb dues línies | El compte de despesa per la part de l'empresa, `Capital Accounts` → el propietari per la resta |

Cap d'aquestes operacions és un ingrés ni una despesa, de manera que cap modifica el benefici.

## Subcomptes: veure de què es compon el saldo

El saldo d'un compte de capital és una sola xifra. Per veure com es compon, feu servir subcomptes. Aneu a `Settings` → `Capital subaccounts` i creeu, per exemple:

- Aportacions
- Retirades
- Participació en beneficis

Els mateixos subcomptes s'apliquen a tots els comptes de capital. Quan feu una anotació a `Capital Accounts`, trieu llavors el propietari i el subcompte.

`Reports` → `Capital Accounts Summary` mostra el saldo inicial de cada propietari, els moviments per subcompte i el saldo final.

## Benefici

El benefici no s'afegeix automàticament als comptes de capital. S'acumula a `Retained earnings`.

- **Empresari individual:** el podeu deixar allà. El patrimoni net és `Capital Accounts` més `Retained earnings`, i totes dues partides són vostres.
- **Societat de socis:** al tancament de l'exercici, repartiu el benefici entre els socis amb un assentament comptable. Així s'evita que el benefici s'acumuli a `Retained earnings` any rere any, i es veu quina part pertany ara a cada soci.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Resultats acumulats | 60,000.00 | |
| Comptes de capital → Soci A → Participació en beneficis | | 36,000.00 |
| Comptes de capital → Soci B → Participació en beneficis | | 24,000.00 |

Vegeu [Tancament de l'exercici](/accountants/year-end/).

## El sou del propietari

En molts països, un empresari individual o un soci no pot ser treballador de la seva pròpia empresa, i els diners que retira són retirades, no salari. Registreu-los al seu compte de capital. L'administrador d'una societat que és a la nòmina és un [treballador](/payroll/employees/). Pregunteu al vostre comptable quin és el vostre cas.

## Societats de capital

El patrimoni net d'una societat de capital sol estar format per capital social i resultats acumulats, no per comptes de capital. Creeu un compte «Capital social» sota `Equity` al pla de comptes. Per al compte de préstec d'un administrador o d'un accionista, feu servir un [compte especial](/assets/special-accounts/) o un compte de passiu.
