---
title: "Pagaments retornats i anul·lats"
navTitle: "Pagaments retornats"
description: "Què cal fer quan el xec d'un client es retorna impagat o el banc retira un ingrés que ja havíeu registrat."
sourceHash: "15e4fd83a520"
---
Heu registrat un rebut d'un client. Després, el xec es retorna impagat o el banc anul·la l'ingrés. El client encara us deu els diners, i els vostres llibres ho han de reflectir.

Quina de les tres solucions cal fer servir depèn d'una pregunta: **els diners van arribar a aparèixer a l'extracte bancari?**

| Què ha passat al banc | Què cal fer a Manager |
|---|---|
| Encara res. El xec es tornarà a presentar | Deixeu el rebut pendent |
| Res. El xec no val res i no ha arribat mai a l'extracte | Suprimiu el rebut |
| L'ingrés va aparèixer a l'extracte i després es va retirar | Registreu l'anul·lació com un pagament |

## Deixar-lo pendent

Feu-ho quan el problema és temporal i el banc tornarà a acceptar el xec.

Editeu el rebut, poseu `Cleared` a `On a later date` i deixeu la data buida. Ara el rebut consta com a `Pending`. Quan el xec finalment es cobri, introduïu-hi la data.

Això només funciona en un compte bancari que tingui marcada la casella `Can have pending transactions`. Vegeu [Comptes bancaris i d'efectiu](/banking/bank-accounts/).

## Suprimir el rebut

Un xec que no s'ha arribat a pagar és el mateix que no haver cobrat res. Si no ha aparegut mai a l'extracte bancari, suprimiu el rebut. La factura torna a quedar impagada.

::: warning No ho feu amb una venda al comptat
Si el rebut era una venda al comptat, sense cap factura de venda al darrere, el rebut és l'únic registre de la venda i de les existències que han sortit. Si el suprimiu, suprimiu la venda. En aquest cas, anul·leu-lo tal com es descriu més avall.
:::

## Registrar l'anul·lació

Si el banc va registrar l'ingrés i després el va retirar, l'extracte mostra dues línies: diners que entren i diners que surten. Als vostres llibres hi calen totes dues; si no, el compte no es podrà [conciliar](/banking/reconciliation/).

Conserveu el rebut original. Registreu un pagament pels diners que han sortit:

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Date` | La data en què el banc va anul·lar l'ingrés |
| `Paid from` | El compte bancari |
| `Payee` | `Customer`, i trieu el client |
| `Account` | `Accounts receivable`, després el client i després la mateixa factura a la qual es va aplicar el rebut |
| Import | L'import del xec |
| `Description` | Per exemple «Xec 1234 retornat impagat» |

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per cobrar (el client) | 550.00 | |
| Efectiu i equivalents d'efectiu (el compte bancari) | | 550.00 |

La factura torna a estar impagada i es mostra com a vençuda si la data de venciment ja ha passat.

Si importeu extractes bancaris, l'anul·lació arriba sola com un pagament sense categoritzar. Categoritzeu-lo de la mateixa manera.

### Si no hi havia factura

En una venda al comptat no hi ha cap factura per reobrir i potser tampoc cap fitxa de client. Creeu el client i després registreu el pagament a `Accounts receivable` i al client, sense factura. La venda i el moviment d'existències queden tal com estaven, i ara el client us deu els diners.

Quan pagui com cal, registreu un rebut a `Accounts receivable` i al client. Si no ho fa mai, doneu de baixa el saldo com a crèdit incobrable: vegeu [Assentaments comptables](/accountants/journal-entries/#write-off-a-bad-debt).

## La comissió del banc

La comissió que el banc us cobra pel xec retornat és un pagament a part: `Payee` el banc, i com a compte, el vostre compte de despeses bancàries.

Si repercutiu la comissió al client, emeteu una factura de venda a part per aquest import. No l'afegiu a l'anul·lació.
