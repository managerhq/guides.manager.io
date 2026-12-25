---
title: "Conciliació bancària"
description: "Demostreu que els vostres registres quadren amb l'extracte bancari i trobeu la diferència quan no quadren."
sourceHash: "27eb22e19144"
---
Conciliar vol dir comprovar que el saldo de Manager coincideix amb el saldo de l'extracte bancari en la mateixa data. Així es detecten transaccions que falten, duplicats, imports erronis i transaccions al compte equivocat. Feu-ho per a cada compte, cada vegada que arriba un extracte.

## La idea

Els vostres llibres i els registres del banc descriuen el mateix compte, amb una diferència: **el moment**. Vosaltres registreu un pagament el dia que el feu. El banc el registra el dia que el processa.

Manager ho resol amb la data de liquidació de cada transacció (vegeu [Comptes bancaris i d'efectiu](/banking/bank-accounts/)):

- **Saldo liquidat en una data** = tot el que el banc havia processat fins a aquella data. És la xifra que ha de ser igual a la de l'extracte.
- Les transaccions **pendents** són als vostres llibres però encara no en cap extracte.

Practiqueu amb l'exemple següent. Comença amb una cosa incorrecta als llibres. Un cop l'hàgiu corregit, feu servir el botó «+ Afegeix» de la part superior per provar un import mal teclejat i, després, un xec que el banc encara no ha processat.

<div data-widget="reconciliation"></div>

## Conciliar un compte

Activeu la pestanya `Bank Reconciliations` amb `Customize`.

1. Obriu `Bank Reconciliations` i feu clic a `New Bank Reconciliation`.
2. Introduïu:
   - `Date`: la data de tancament de l'extracte bancari.
   - `Bank account`: el compte.
   - `Statement balance`: el saldo final imprès a l'extracte.
3. Feu clic a `Create`.

Manager compara el saldo de l'extracte amb el total de totes les transaccions del compte que s'havien liquidat en aquella data o abans.

| `Status` | Significat |
|---|---|
| `Reconciled` | Tots dos coincideixen. Ja heu acabat |
| `Not reconciled` | No coincideixen. La columna `Discrepancy` mostra de quant és la diferència |

No s'han de puntejar les línies una per una. Si els totals coincideixen en la data de l'extracte, el compte està conciliat.

Feu clic a `View` en una conciliació per veure'n el càlcul, que podeu imprimir per als vostres arxius:

| Línia | Significat |
|---|---|
| `Closing balance as per bank statement` | La xifra que heu introduït |
| `Pending deposit`, `Pending withdrawal` | Una línia per cada transacció que en aquella data ja era als vostres llibres i que el banc encara no havia processat |
| `Adjusted closing balance as per bank statement` | El saldo de l'extracte després d'aquestes partides pendents |
| `Closing balance as per balance sheet` | El saldo del compte als vostres llibres en aquella data |
| `Discrepancy` | La diferència entre les dues últimes. És zero quan el compte està conciliat |

## Trobar una discrepància

Feu clic a l'import de `Discrepancy`. Manager us guia per la comprovació:

1. Mostra el saldo final que heu introduït i el de la conciliació anterior, si n'hi ha. Assegureu-vos que els heu escrit bé.
2. Mostra les transaccions que encara estan pendents. Comproveu si alguna, de fet, ja havia arribat al banc en la data de l'extracte. Si és així, feu clic a `Edit` i introduïu-hi la data de liquidació.
3. Mostra les transaccions liquidades des de la conciliació anterior, amb els botons `New Receipt` i `New Payment` per a les línies que falten. El moviment net d'aquestes transaccions ha de ser igual a la diferència entre els dos saldos finals.

Compareu la llista amb l'extracte.

| Què trobeu | Solució |
|---|---|
| Una línia de l'extracte que no és a Manager | Introduïu el rebut o el pagament que falta. Les comissions i els interessos bancaris són els sospitosos habituals |
| Una transacció de Manager que no és a l'extracte | Si encara no ha arribat al banc, editeu-la i poseu `Cleared` a `On a later date` sense data, perquè quedi pendent. Si no hauria d'existir, suprimiu-la |
| La mateixa transacció dues vegades | Suprimiu-ne una |
| Un import diferent | Corregiu l'import a Manager |
| L'import és correcte, però el compte no | Editeu la transacció i trieu el compte bancari correcte |
| Una data de liquidació posterior a la data de l'extracte, o anterior, quan l'extracte diu una altra cosa | Corregiu la data de liquidació |

Trucs útils:

- **La discrepància és igual a l'import d'una transacció:** aquesta transacció falta o està duplicada.
- **La discrepància és el doble de l'import d'una transacció:** un rebut s'ha introduït com a pagament, o a l'inrevés.
- **La discrepància és divisible per 9:** s'han intercanviat dues xifres, per exemple 540 teclejat com a 450.
- **La llista és llarga:** Manager us ofereix introduir un saldo final per a una data a mig període. Busqueu el saldo d'aquell dia a l'extracte i introduïu-lo. La meitat que quadra ja està conciliada, i només heu de revisar l'altra meitat. Repetiu-ho i aviat tindreu al davant uns quants dies en lloc d'un mes.
- **La discrepància ja existia en un extracte anterior:** concilieu primer la data anterior. Avanceu a partir de l'última data que va quedar conciliada.

Un cop hàgiu corregit la causa, l'estat canvia sol a `Reconciled`. No cal que editeu la conciliació.

## Xecs i ingressos en trànsit

Un xec estès el 28 de juny que el banc processa el 3 de juliol és correcte als dos llocs:

- Als vostres llibres, els diners van sortir el 28 de juny. El compte de pèrdues i guanys de juny i el balanç general a 30 de juny l'inclouen.
- A l'extracte de 30 de juny no hi apareix. La data de liquidació és el 3 de juliol, de manera que la conciliació de 30 de juny el deixa fora.

Per això el compte ha de tenir marcada la casella `Can have pending transactions`: dona a cada transacció una data de liquidació diferent de la seva pròpia data.

## Amb quina freqüència

Com a mínim cada mes, per a cada compte bancari i cada targeta de crèdit. Si importeu extractes cada setmana, comparar `Cleared balance` amb el saldo del banc és qüestió de segons cada vegada.

## Després de conciliar

La pestanya `Bank and Cash Accounts` mostra la data a `Last Bank Reconciliation`. Quan tot un període estigui conciliat i revisat, plantegeu-vos establir la [data de bloqueig](/accountants/lock-date/) («Dia de tancament» a Manager).
