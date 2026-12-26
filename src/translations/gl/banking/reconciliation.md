---
title: "Conciliación bancaria"
description: "Demostra que os teus rexistros coinciden co extracto bancario e atopa a diferenza cando non coinciden."
sourceHash: "27eb22e19144"
---
Conciliar significa comprobar que o saldo de Manager coincide co saldo do teu extracto bancario na mesma data. Así detéctanse transaccións que faltan, duplicados, importes incorrectos e transaccións na conta equivocada. Faino en todas as contas, cada vez que chegue un extracto.

## A idea

Os teus libros e os rexistros do banco describen a mesma conta, cunha diferenza: **o momento**. Ti rexistras un pagamento o día que o fas. O banco rexístrao o día que o procesa.

Manager resólveo coa data de liquidación de cada transacción (consulta [Contas bancarias e de efectivo](/banking/bank-accounts/)):

- **Saldo liquidado nunha data** = todo o que o banco tiña procesado ata esa data. Esta é a cifra que ten que ser igual á do extracto.
- As transaccións **pendentes** están nos teus libros pero aínda non nun extracto.

Practica co exemplo de abaixo. Comeza cunha cousa mal nos libros. Cando a teñas arranxada, usa o botón «+ Engadir» da parte superior para probar cun importe mal tecleado e despois cun cheque que o banco aínda non procesou.

<div data-widget="reconciliation"></div>

## Conciliar unha conta

Activa a pestana `Bank Reconciliations` con `Customize`.

1. Abre `Bank Reconciliations` e fai clic en `New Bank Reconciliation`.
2. Introduce:
   - `Date`: a data de peche do extracto bancario.
   - `Bank account`: a conta.
   - `Statement balance`: o saldo final impreso no extracto.
3. Fai clic en `Create`.

Manager compara o saldo do extracto co total de todas as transaccións da conta que estaban liquidadas nesa data ou antes.

| `Status` | Significado |
|---|---|
| `Reconciled` | Os dous coinciden. Xa remataches |
| `Not reconciled` | Son distintos. A columna `Discrepancy` mostra en canto |

Non hai que ir puntuando as liñas unha por unha. Se os totais coinciden na data do extracto, a conta está conciliada.

Fai clic en `View` nunha conciliación para ver o cálculo, que podes imprimir para os teus arquivos:

| Liña | Significado |
|---|---|
| `Closing balance as per bank statement` | A cifra que introduciches |
| `Pending deposit`, `Pending withdrawal` | Unha liña por cada transacción que estaba nos teus libros nesa data e que o banco aínda non procesara |
| `Adjusted closing balance as per bank statement` | O saldo do extracto despois deses movementos pendentes |
| `Closing balance as per balance sheet` | O saldo da conta nos teus libros nesa data |
| `Discrepancy` | A diferenza entre os dous últimos. Cero cando está conciliada |

## Atopar unha discrepancia

Fai clic no importe de `Discrepancy`. Manager guíate pola comprobación:

1. Mostra o saldo final que introduciches e o da conciliación anterior, se a hai. Asegúrate de que os tecleaches ben.
2. Lista as transaccións que seguen pendentes. Comproba se algunha delas xa chegara en realidade ao banco na data do extracto. Se é así, fai clic en `Edit` e introduce a data de liquidación.
3. Lista as transaccións liquidadas desde a conciliación anterior, con botóns `New Receipt` e `New Payment` para as liñas que faltan. O movemento neto destas transaccións ten que ser igual á diferenza entre os dous saldos finais.

Compara a lista co extracto.

| Que atopas | Solución |
|---|---|
| Unha liña do extracto que non está en Manager | Introduce o recibo ou o pagamento que falta. As comisións e os xuros bancarios son os sospeitosos habituais |
| Unha transacción de Manager que non está no extracto | Se aínda non chegou ao banco, edítaa e pon `Cleared` en `On a later date` sen data, para que quede pendente. Se non debería existir, elimínaa |
| A mesma transacción dúas veces | Elimina unha |
| Un importe distinto | Corrixe o importe en Manager |
| Importe correcto, conta equivocada | Edita a transacción e escolle a conta bancaria correcta |
| Unha data de liquidación posterior á data do extracto, ou anterior, cando o extracto di outra cousa | Corrixe a data de liquidación |

Trucos útiles:

- **A discrepancia é igual ao importe dunha transacción:** esa transacción falta ou está duplicada.
- **A discrepancia é o dobre do importe dunha transacción:** introduciuse un recibo como pagamento ou ao revés.
- **A discrepancia é divisible entre 9:** trocáronse dúas cifras, por exemplo 540 tecleado como 450.
- **A lista é longa:** Manager ofréceche introducir un saldo final para unha data do medio do período. Mira no teu extracto o saldo dese día e introdúceo. A metade que coincide xa queda conciliada, e só tes que comprobar a outra metade. Repíteo, e axiña estarás mirando uns poucos días en vez dun mes.
- **A discrepancia existe desde un extracto anterior:** concilia primeiro a data anterior. Avanza a partir da última data que quedou conciliada.

Cando teñas arranxada a causa, o estado cambia só a `Reconciled`. Non necesitas editar a conciliación.

## Cheques e ingresos en tránsito

Un cheque estendido o 28 de xuño que o banco procesa o 3 de xullo é correcto nos dous sitios:

- Nos teus libros o diñeiro saíu o 28 de xuño. A conta de perdas e ganancias de xuño e o balance de situación do 30 de xuño inclúeno.
- No extracto do 30 de xuño non aparece. A súa data de liquidación é o 3 de xullo, así que a conciliación do 30 de xuño déixao fóra.

Por iso a conta necesita ter marcado `Can have pending transactions`: dálle a cada transacción unha data de liquidación distinta da súa propia data.

## Con que frecuencia

Como mínimo cada mes, en todas as contas bancarias e tarxetas de crédito. Se importas extractos todas as semanas, comprobar `Cleared balance` co saldo do banco leva uns segundos cada vez.

## Despois de conciliar

A pestana `Bank and Cash Accounts` mostra a data en `Last Bank Reconciliation`. Cando todo un período estea conciliado e comprobado, valora establecer a [data de bloqueo](/accountants/lock-date/).
