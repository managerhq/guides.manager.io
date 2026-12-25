---
title: "Transferències entre comptes"
description: "Moveu diners entre els vostres propis comptes bancaris i d'efectiu sense que semblin un ingrés o una despesa."
sourceHash: "5e8de1d3eefe"
---
Passar diners d'un dels vostres comptes a un altre no fa l'empresa ni més rica ni més pobra. No ha d'aparèixer com un ingrés en un compte i com una despesa en l'altre. Manager té un document per a això: la transferència entre comptes.

Transferències típiques:

- Ingressar al banc l'efectiu de la caixa
- Reposar la caixa menuda
- Passar diners a un compte d'estalvi
- Pagar la liquidació d'una targeta de crèdit
- Moure fons entre un compte en moneda estrangera i el compte principal

## Registrar una transferència

Activeu `Inter Account Transfers` amb `Customize`. Obriu la pestanya i feu clic a `New Inter Account Transfer`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Date` | El dia en què es van moure els diners |
| `Reference` | Opcional |
| `Description` | Opcional |
| `Paid from` | El compte d'on van sortir els diners |
| `Amount` | L'import |
| `Received in` | El compte on van anar a parar els diners |

Si algun dels dos comptes pot tenir transaccions pendents, cada costat té el seu propi camp `Cleared`, perquè els diners poden sortir d'un banc el dilluns i arribar a l'altre el dimecres.

Feu clic a `Create`. Un compte baixa i l'altre puja pel mateix import.

Una transferència no apareix a les pestanyes `Receipts` ni `Payments`. La veieu a la pestanya `Inter Account Transfers` i a les transaccions de cadascun dels dos comptes.

Registrar una transferència no mou diners. Encara heu de fer la transferència al banc, o portar-hi l'efectiu.

## Transferències entre monedes

Si els dos comptes són en monedes diferents, apareix un segon camp `Amount` al costat de `Received in`. Introduïu el que ha sortit del primer compte i el que ha arribat al segon. El tipus de canvi que us ha aplicat el banc es dedueix dels dos imports.

Si tots dos comptes són en monedes estrangeres, diferents l'una de l'altra, també apareix un camp `Exchange rate` perquè Manager pugui valorar la transferència en la vostra moneda base. Vegeu [Transaccions en moneda estrangera](/currencies/transactions/).

## Transferències i extractes bancaris importats

Quan importeu extractes dels dos comptes, una transferència apareix dues vegades: com a pagament a l'extracte d'un compte i com a rebut a l'extracte de l'altre. Si en categoritzéssiu un com a despesa i l'altre com a ingrés, tots dos estarien malament.

Categoritzeu-los tots dos al compte `Inter Account Transfers` i, en cadascun, trieu l'altre compte bancari:

| Línia importada | Compte | Després trieu |
|---|---|---|
| Pagament de 2,000 des del compte principal | `Inter Account Transfers` | Compte d'estalvi |
| Rebut de 2,000 al compte d'estalvi | `Inter Account Transfers` | Compte principal |

Tots dos es compensen. `Inter Account Transfers` és un compte transitori: els diners hi passen i ha d'acabar a zero.

Si només importeu extractes d'un dels dos comptes, registreu la transferència a mà com una transferència entre comptes i ometeu la línia importada; si no, l'altre compte no rebrà mai la seva part.

::: warning Un saldo a Transferències entre comptes
Si `Inter Account Transfers` mostra un saldo a la pestanya `Summary`, falta un dels costats d'una transferència: s'hi ha categoritzat un pagament però no el rebut corresponent, o bé els imports són diferents. Feu clic al saldo per veure les transaccions i trobar la que no té parella.
:::

Una [regla bancària](/banking/bank-rules/) ho pot fer per vosaltres. Per exemple: la descripció conté `TRANSFER TO SAVINGS`, compte `Inter Account Transfers`.
