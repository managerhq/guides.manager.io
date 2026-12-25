---
title: "Rebuts i pagaments"
description: "Registreu els diners que entren i els que surten. Tots els camps dels formularis, amb els casos més habituals resolts pas a pas."
sourceHash: "1afc8d0c0824"
---
Un **rebut** registra diners que arriben a un compte bancari o d'efectiu. Un **pagament** registra diners que en surten. Entre tots dos cobreixen la major part del que registra una empresa petita.

Els dos formularis són simètrics, de manera que aquesta guia descriu el rebut i indica en què es diferencia el pagament.

## Registrar un rebut

Obriu `Receipts` i feu clic a `New Receipt`.

| Camp | Què s'hi ha d'introduir |
|---|---|
| `Date` | El dia en què s'han rebut els diners |
| `Reference` | Opcional: un número de rebut o la referència de l'extracte bancari |
| `Paid by` | Qui ha pagat: `Customer`, `Supplier` o `Other`. Amb `Other` podeu escriure qualsevol nom |
| `Received in` | El compte bancari o d'efectiu on han entrat els diners |
| `Cleared` | Només en els comptes que poden tenir transaccions pendents. Vegeu [Comptes bancaris i d'efectiu](/banking/bank-accounts/) |
| `Description` | Resum opcional de tot el rebut |

Després venen les línies. Cada línia diu a què corresponia una part dels diners.

| Columna | Què s'hi ha d'introduir |
|---|---|
| `Item` | Opcional. Un article d'inventari o un article fora d'inventari. Omple la resta de la línia |
| `Account` | A què corresponien els diners |
| `Description` | Detall opcional |
| `Qty`, `Unit price` | Es mostren si activeu aquestes columnes. Si no, hi ha un únic camp `Amount` |
| `Tax Code` | Es mostra quan ja teniu codis d'impost |
| `Project`, `Division` | Es mostren si en feu servir i el compte els admet |

Feu clic a `Add line` per repartir un rebut entre diversos comptes. Quan hàgiu acabat, feu clic a `Create`.

En un **pagament**, `Paid by` passa a ser `Payee` i `Received in` passa a ser `Paid from`. Tota la resta és igual.

## Triar el compte

El compte respon a la pregunta «a què corresponien aquests diners?».

| Situació | Compte que cal triar |
|---|---|
| Una venda al comptat | El vostre compte d'ingressos per vendes, o bé trieu l'article d'inventari |
| Un client que paga una factura | `Accounts receivable`, després el client i després la factura |
| El pagament de la factura d'un proveïdor | `Accounts payable`, després el proveïdor i després la factura |
| El pagament d'una despesa que no heu introduït mai com a factura | El compte de despeses: lloguer, electricitat, combustible |
| El propietari que aporta diners o en retira | `Capital Accounts` i després el propietari |
| El pagament del sou d'un treballador | `Employee clearing account` i després el treballador |
| La compra d'equipament | `Fixed assets, at cost` i després l'actiu |
| El pagament d'impostos a l'Administració | `Tax payable` |
| Un préstec rebut o retornat | El compte del préstec |
| Interessos bancaris cobrats, comissions bancàries pagades | Un compte d'ingressos, un compte de despeses |

Si no teniu clar si una cosa és realment un ingrés o una despesa, llegiu [Coses que no són ingressos ni despeses](/concepts/not-income-not-expense/).

Si deixeu `Account` buit, l'import va a `Suspense` fins que torneu i en trieu un.

## Impostos en rebuts i pagaments

Els imports dels rebuts i dels pagaments es consideren amb impostos **inclosos**, tret que indiqueu el contrari. Si heu rebut 110 i el codi d'impost és del 10%, introduïu 110 i Manager calcula que 100 són ingressos i 10 són impost.

Marqueu `Amounts are tax exclusive` si els imports que escriviu són abans d'impostos.

És el contrari del que passa a les factures, on els imports no inclouen impostos tret que marqueu `Amounts are tax inclusive`. Vegeu [Impostos a les transaccions](/tax/tax-on-transactions/).

## Opcions de sota les línies

| Opció | Què fa |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Afegeix aquestes columnes a les línies |
| `Amounts are tax exclusive` | L'impost se suma als imports |
| `Fixed total` | Introduïu el total que realment s'ha mogut al banc. Si les línies sumen una altra xifra, la diferència va a `Suspense`. És útil quan sabeu el total però encara no heu calculat com es reparteix |
| `Custom title` | Canvia el títol del document imprès |
| `Footers` | Afegeix text al peu del document imprès |

## Exemples pràctics

### Una venda al comptat

Un client compra mercaderia per 55.00, amb un impost del 10% inclòs, i paga en efectiu.

- `Received in`: Caixa de la botiga. `Paid by`: `Other`.
- Línia: `Account` Vendes, `Tax Code` 10%, import 55.00.

Manager registra 50.00 de vendes i 5.00 d'impost a pagar.

Una venda al comptat no s'ha de pagar necessàriament amb bitllets i monedes. És qualsevol venda en què el client paga al moment, de manera que no cal cap factura. Una botiga amb moltes vendes petites pot introduir un sol rebut per la recaptació de tot el dia en lloc d'un per venda.

::: note Què queda fora en una venda al comptat
Un rebut que va directament a un compte d'ingressos o a un article no passa mai per `Accounts receivable`. Per tant, no consumeix cap saldo a favor que el client tingui amb vosaltres i no apareix a l'extracte de compte del client, encara que trieu el client a `Paid by`. Si necessiteu qualsevol de les dues coses, emeteu una factura de venda i registreu el rebut contra aquesta factura. El mateix val quan compreu a un proveïdor amb un simple pagament.
:::

### Un client paga una factura

La manera ràpida: obriu la factura, feu clic a `Copy to` → `New Receipt`, trieu el compte bancari i feu clic a `Create`. Vegeu [Cobrar](/sales/getting-paid/).

### Un pagament que cobreix diverses coses

Pagueu 1,340 a una ferreteria: 900 de materials per a un encàrrec, 240 d'eines i 200 de productes de neteja.

- Tres línies, cadascuna amb el seu compte i el seu import.

L'extracte bancari mostra una sola retirada de 1,340, i Manager també, mentre que les despeses queden repartides correctament.

### Una devolució d'un proveïdor

- `Paid by`: `Supplier`, i trieu el proveïdor.
- Línia: el mateix compte de despeses on va anar la compra original. La devolució redueix aquesta despesa.

Si la compra original era una factura de compra amb una nota de dèbit, feu servir `Accounts payable` i el proveïdor. Vegeu [Notes de dèbit](/purchases/debit-notes/).

### Un pagament que es retorna

El xec d'un client es retorna impagat, o el banc retira un ingrés. Vegeu [Pagaments retornats i anul·lats](/banking/bounced-payments/).

## Les llistes

Les llistes `Receipts` i `Payments` mostren la data, quan es va liquidar la transacció, la referència, qui ha pagat o a qui s'ha pagat, el compte bancari, la descripció, els comptes utilitzats i l'import. Feu servir `Search` per trobar una transacció per import, nom o referència.

Les transferències entre comptes no surten en aquestes llistes. Tenen la seva pròpia pestanya. Els tres tipus apareixen junts quan feu clic al saldo d'un compte a la pestanya `Bank and Cash Accounts`.

## Passar moltes línies a un altre compte

`Find & recode`, a la part inferior de les pestanyes `Receipts` i `Payments`, canvia el compte o el codi d'impost de moltes línies alhora.

1. Feu clic a `Find & recode`. Manager mostra les línies dels rebuts (o dels pagaments), una fila per línia, de manera que es pot canviar una línia d'una transacció repartida sense tocar les altres.
2. Escriviu al quadre de cerca per reduir la llista. Cerca a la data, el compte bancari, la descripció, el compte i el codi d'impost.
3. Marqueu les línies que voleu canviar.
4. A la part inferior, trieu el nou `Account`, el nou codi d'impost o totes dues coses. El que deixeu buit es queda com està.
5. Feu clic a `Bulk Update`.

Les línies amb un article no surten a la llista, perquè és l'article el que en determina el compte.

::: example Dividir un compte d'ingressos en tres
Una empresària de càtering ha registrat totes les vendes en un únic compte «Vendes». Ara vol veure per separat els casaments i els esdeveniments privats. Canvia el nom de «Vendes» per «Càtering per a empreses», afegeix dos comptes d'ingressos, busca els rebuts dels casaments a `Find & recode`, els marca i els passa a «Casaments». Després fa el mateix amb els esdeveniments privats.
:::

També és la solució ràpida quan una [regla bancària](/banking/bank-rules/) ha enviat línies importades a un compte equivocat, o quan el vostre comptable decideix a final d'any que tot un grup de pagaments ha d'anar a un altre compte de despeses.

## Rebuts i pagaments que no heu d'escriure

- **Els extractes bancaris importats** creen rebuts i pagaments per vosaltres. Vegeu [Importar extractes bancaris](/banking/import-bank-statements/).
- Els rebuts i pagaments **recurrents**, com ara el lloguer, es poden configurar una sola vegada. Vegeu [Transaccions recurrents](/customize/recurring-transactions/).
- **Copiar a**, des d'una factura, omple un rebut o un pagament per a aquesta factura.
