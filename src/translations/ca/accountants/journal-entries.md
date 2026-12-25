---
title: "Assentaments comptables"
description: "Quan cal fer servir un assentament comptable i quan no, com omplir el formulari i els ajustos més habituals amb exemples pràctics."
sourceHash: "f523927e0799"
---
Un assentament comptable és l'únic lloc de Manager on introduïu vosaltres mateixos els imports al deure i a l'haver. Serveix per als ajustos que cap altre document no cobreix.

## Quan fer-ne servir un i quan no

Feu servir la pestanya específica sempre que n'hi hagi una. Us dona numeració, estats, extractes de compte i informes que un assentament comptable no dona.

| No feu servir un assentament comptable per a | Feu servir |
|---|---|
| Diners cobrats o pagats | `Receipts`, `Payments` |
| Moure diners entre els vostres comptes | `Inter Account Transfers` |
| Vendes i compres a crèdit | `Sales Invoices`, `Purchase Invoices` |
| Sous | `Payslips` |
| Depreciació | `Depreciation Entries` |
| Pèrdues d'existències | `Inventory Write-offs` |
| Saldos inicials | `Settings` → `Starting Balances` |

Feu servir un assentament comptable per a:

- Despeses meritades i pagaments anticipats al tancament del període
- Corregir un import que es va posar al compte equivocat, quan no podeu editar el document original
- Assignar el benefici als comptes de capital dels socis
- Acordar un dividend
- Registrar els interessos que s'afegeixen a un préstec
- Donar de baixa un deute incobrable
- Reclassificar entre comptes de balanç

## Ompliu el formulari

Obriu la pestanya `Journal Entries` i feu clic a `New Journal Entry`.

| Camp | Què s'hi introdueix |
|---|---|
| `Date` | La data a què correspon l'ajust |
| `Reference` | Un número. Marqueu la casella `Automatic reference` perquè Manager numeri els assentaments per vosaltres |
| `Narration` | Per què es fa l'assentament. Escriviu-ho pensant en la persona que el llegirà d'aquí a dos anys |
| `Currency` | Només si l'assentament és en moneda estrangera |

Cada línia té:

| Columna | Què s'hi introdueix |
|---|---|
| `Account` | El compte. Els comptes de control demanen el client, el proveïdor, el treballador, l'actiu, etcètera |
| `Description` | Detall opcional de la línia |
| `Debit` o `Credit` | L'import, només en un dels dos costats |
| `Tax Code` | Només si la línia ha de sortir als informes d'impostos. Vegeu [Línies amb codi d'impost](#lines-with-a-tax-code) |
| `Project`, `Division` | Si en feu servir i el compte ho permet |

Feu clic a `Add line` per tenir més línies. Un assentament en necessita almenys dues.

**El deure ha de ser igual a l'haver.** Mentre treballeu, Manager mostra la diferència a `Out of balance`. A la llista, una columna `Status` mostra `Balanced` o `Unbalanced`. Qualsevol diferència d'un assentament descompensat es porta a `Suspense`, de manera que la comptabilitat en conjunt continuï quadrant.

Opcions sota les línies:

- `Column` → `Item`, `Description`, `Qty`: columnes addicionals, per als assentaments que mouen articles d'inventari, com ara [donar d'alta existències que trobeu](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: si les línies amb codi d'impost compten com a vendes o com a compres als informes d'impostos.
- `Cash transaction for cash flow statement purposes`: marqueu-la si l'assentament representa un moviment d'efectiu.

### Línies amb codi d'impost

En un assentament comptable, un import amb codi d'impost és sempre l'import amb l'impost **inclòs**. Manager el divideix: la part neta va al compte de la línia i la part de l'impost va al compte de l'impost, al mateix costat. Les línies sense codi d'impost s'anoten senceres.

Quan alguna línia té codi d'impost, apareix l'opció `For tax purposes, this is`. Trieu `sale or sale adjustment` o `purchase or purchase adjustment` perquè l'impost vagi a parar al costat correcte dels vostres informes d'impostos.

::: example Passar una despesa amb impost a un actiu fix
Un suport de càrrega per a un camió nou va costar 100.00, amb un 10% d'impost inclòs, i es va registrar com a despesa de vehicles amb l'impost deduït. El vostre comptable decideix que tots els 100.00, impost inclòs, formen part del cost del camió i que l'impost no es pot deduir.

| Compte | Codi d'impost | Dèbit | Crèdit |
|---|---|--:|--:|
| Actius fixos, a cost → el camió | | 100.00 | |
| Despeses de vehicles | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. El cost del camió augmenta en 100.00. La despesa baixa en 90.91, que és el que s'hi va anotar al principi, i els 9.09 d'impost deduït s'anul·len.
:::

## Exemples pràctics

Els imports són exemples. Els noms de compte que no són els predefinits de Manager són comptes que hauríeu de crear vosaltres.

### Meritar una despesa

L'electricitat consumida al desembre, 400, es facturarà al gener.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Electricitat | 400.00 | |
| Despeses meritades | | 400.00 |

Amb data 31 de desembre. Quan arribi la factura al gener, introduïu la factura de compra contra «Despeses meritades» i no contra el compte `Electricity`.

### Registrar un pagament anticipat

L'1 d'octubre vau pagar 1,200 per l'assegurança d'un any i vau registrar el pagament contra «Despeses anticipades». El 31 de desembre ja se n'han consumit tres mesos.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Assegurances | 300.00 | |
| Despeses anticipades | | 300.00 |

### Donar de baixa un deute incobrable

Un client no pagarà mai la factura 1042, de 950.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Deutes incobrables | 950.00 | |
| Comptes per cobrar → el client → factura 1042 | | 950.00 |

La factura es mostra aleshores com a pagada. L'ingrés es queda on es va registrar al principi, de manera que les xifres de vendes continuen mostrant la venda, i la despesa de «Deutes incobrables» la compensa.

Una baixa és per a diners que no podeu cobrar. Les devolucions de mercaderies, les rebaixes de preu i els reemborsaments per garantia són [notes de crèdit](/sales/credit-notes/), no deutes incobrables.

**Si la factura incloïa impost**, l'assentament depèn de la vostra normativa fiscal. Pregunteu al vostre comptable quin cas s'aplica. Posem una factura de 350.00 més un 10% d'impost, 385.00 en total.

*L'impost s'ha de pagar igualment encara que no hàgiu cobrat mai.* Doneu de baixa els 385.00 sencers sense codi d'impost. Els 35.00 d'impost passen a formar part de la vostra pèrdua.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Deutes incobrables | 385.00 | |
| Comptes per cobrar → el client → la factura | | 385.00 |

*L'impost es pot recuperar.* Introduïu els mateixos imports, poseu el codi d'impost de la factura a la línia de «Deutes incobrables» i trieu `sale or sale adjustment` a l'opció `For tax purposes, this is`. Manager anota 350.00 a «Deutes incobrables» i resta 35.00 de `Tax payable`.

| Compte | Codi d'impost | Dèbit | Crèdit |
|---|---|--:|--:|
| Deutes incobrables | 10% | 385.00 | |
| Comptes per cobrar → el client → la factura | | | 385.00 |

**Si al final el client paga**, no elimineu la baixa. Feu l'assentament contrari el dia que ho sapigueu: carregueu el compte `Accounts receivable` per al client i la factura i aboneu «Deutes incobrables», amb el mateix codi d'impost si en vau fer servir un. La factura torna a estar impagada i hi registreu el rebut de la manera habitual.

### Compensar el que us deu un client amb el que li deveu

Una empresa és alhora client i proveïdor vostre. Us deu 1,000 per una factura de venda i vosaltres li deveu 200 per una factura de compra. Acordeu compensar l'una amb l'altra.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Comptes per pagar → el proveïdor → la factura de compra | 200.00 | |
| Comptes per cobrar → el client → la factura de venda | | 200.00 |

L'import és el més petit dels dos saldos. La factura de compra es mostra com a pagada i a la factura de venda li queden 800 per cobrar.

Si hi ha diverses factures implicades, deixeu el camp `Invoice` en `Automatic` a totes dues línies. Manager aplica l'import primer a les factures que vencen abans.

Un assentament comptable és un registre intern que no comporta enviar res a l'altra part, així que acordeu la compensació amb ella per escrit. Si preferiu intercanviar documents, emeteu-li una [nota de crèdit](/sales/credit-notes/) com a client i introduïu una [nota de dèbit](/purchases/debit-notes/) com a proveïdor, cadascuna per l'import que es compensa.

### Afegir interessos a un préstec

El banc ha afegit 85 d'interessos al saldo del vostre préstec.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Despeses per interessos | 85.00 | |
| Préstec bancari | | 85.00 |

### Repartir el benefici entre socis

El benefici de l'exercici, de 60,000, es reparteix a parts iguals entre dos socis.

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Resultats acumulats | 60,000.00 | |
| Comptes de capital → Soci A → Participació en el benefici | | 30,000.00 |
| Comptes de capital → Soci B → Participació en el benefici | | 30,000.00 |

Vegeu [Comptes de capital](/assets/capital-accounts/).

### Acordar un dividend

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Resultats acumulats | 10,000.00 | |
| Dividends a pagar | | 10,000.00 |

Pagar-lo més endavant és un pagament contra «Dividends a pagar».

## Assentaments comptables recurrents

Per a un assentament que feu cada mes, com ara la imputació d'un pagament anticipat, configureu un assentament comptable recurrent a `Settings` → `Recurring Transactions`. Vegeu [Transaccions recurrents](/customize/recurring-transactions/).

## Anul·lar un assentament

Manager no té cap botó d'«anul·lar». Per anul·lar una meritació en el període següent, obriu l'assentament amb `View`, feu clic a `Clone`, canvieu la data i intercanvieu els imports del deure i de l'haver.
