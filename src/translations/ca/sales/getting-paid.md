---
title: "Cobrar"
description: "Registreu el pagament d'un client contra una factura. Pagaments parcials, un sol pagament per a diverses factures, bestretes, i com Manager assigna els pagaments tot sol."
sourceHash: "1d26f8855b38"
---
Quan un client paga una factura, registreu un rebut. El rebut va a `Accounts receivable`, no a un compte de vendes: la venda ja es va comptar quan vau emetre la factura. Si el registréssiu una altra vegada com a venda, la comptaríeu dues vegades.

## El camí ràpid

1. Obriu la factura amb `View`.
2. Feu clic a `Copy to` → `New Receipt`.
3. Manager omple el client, el compte, la factura i el saldo pendent. Indiqueu la data al camp `Date`, trieu el compte a `Received in` i canvieu l'import si és un pagament parcial.
4. Feu clic a `Create`.

## El camí llarg

En un rebut nou:

1. `Paid by`: `Customer`, i trieu el client.
2. A la línia, `Account`: `Accounts receivable`.
3. Apareixen dos camps més. `Customer`: trieu-lo. `Invoice`: trieu la factura, o deixeu-hi el valor `Automatic`.
4. Introduïu l'import.

## Com afecta els vostres comptes

| Compte | Dèbit | Crèdit |
|---|--:|--:|
| Efectiu i equivalents d'efectiu (el compte bancari) | 1,100.00 | |
| Comptes per cobrar (el client) | | 1,100.00 |

El benefici no en queda afectat.

## Pagaments parcials

Introduïu l'import realment rebut. La factura continua amb l'estat `Coming due` o `Overdue`, amb un valor més petit a `Balance due`. Registreu el pagament següent de la mateixa manera.

## Un sol pagament per a diverses factures

Teniu dues opcions:

- afegiu una línia per a cada factura, cadascuna amb `Accounts receivable`, el client, la factura i l'import d'aquesta factura; o bé
- feu servir una sola línia, deixeu el camp `Invoice` en `Automatic` i deixeu que Manager reparteixi els diners.

Des d'un informe `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` crea un rebut amb una línia per a cada factura impagada.

## Assignació automàtica

Quan s'abonen diners a un client sense indicar cap factura, Manager els aplica per vosaltres:

1. Agafa les factures impagades del client per ordre de **data de venciment**, començant per la més antiga. Les factures que vencen el mateix dia van per ordre de referència.
2. Liquida la primera i després passa el que queda a la següent.
3. El que sobri quan totes les factures estiguin pagades es queda al compte del client com a saldo a favor, i el fa servir la seva pròxima factura.

Si indiqueu una factura a la línia, això preval sobre aquesta regla per a aquell import.

Proveu-ho. El client de sota té tres factures impagades. Introduïu un import rebut i mireu on va a parar. Després feu servir el botó «+ Afegeix» de la part superior per indicar una factura a la línia del rebut.

<div data-widget="allocation"></div>

La mateixa assignació s'aplica a les notes de crèdit sense cap factura triada i, al costat de les compres, als pagaments que feu als proveïdors.

::: tip Quan cal indicar la factura
Deixeu-ho en automàtic quan el client simplement paga el que deu, començant pel més antic. Indiqueu la factura quan el client us diu quina està pagant, sobretot si en discuteix una de més antiga.
:::

## Bestretes i pagaments per avançat

Un client paga abans que li hàgiu facturat.

1. Registreu el rebut a `Accounts receivable` → el client. No hi ha cap factura per triar.
2. El valor de `Status` del client passa a ser `Overpaid` i el seu saldo és negatiu: li deveu mercaderia o la devolució dels diners.
3. Quan emeteu la factura, la bestreta s'hi aplica automàticament.

Fins aleshores els diners no són un ingrés. Són al vostre compte bancari, però els deveu al client.

Coses que cal vigilar:

- **No trieu cap valor al camp `Item`** de la línia de la bestreta, encara que la bestreta sigui per mercaderia. Un article registraria una venda. La venda es registra més endavant, amb la factura.
- **Impost.** Una bestreta normalment no porta cap `Tax Code`, perquè encara no s'ha subministrat res. Algunes administracions tributàries sí que graven les bestretes en el moment de cobrar-les. Comproveu la norma que s'aplica al vostre territori.
- **La bestreta la paga algú altre.** Poseu el camp `Paid by` a `Other` i escriviu-hi el nom del pagador. A la línia de `Accounts receivable` podreu triar aleshores qualsevol client.
- **La bestreta només la fa servir una factura.** Si més endavant registreu la venda com un simple rebut en un compte d'ingressos, la bestreta es queda intacta al compte del client. Emeteu una factura per la venda i registreu-hi un rebut per la part que la bestreta no cobria.
- **El client té factures impagades més antigues.** Una bestreta registrada d'aquesta manera s'aplica primer a aquestes factures, començant per la de venciment més antic, i potser no és el que havíeu acordat. Per evitar-ho, mantingueu la bestreta fora de `Accounts receivable` tal com es descriu a continuació.

### Mantenir una bestreta a part

Si una bestreta no ha de quedar absorbida per altres factures, o voleu que les bestretes apareguin com una xifra pròpia al balanç general, guardeu-la en un [compte especial](/assets/special-accounts/).

1. Creeu un compte especial per a la bestreta del client, en un compte de control del passiu com ara «Bestretes de clients».
2. Registreu el rebut en aquest compte especial en lloc de `Accounts receivable`. Les factures del client continuen impagades i el compte especial mostra el que teniu en dipòsit.
3. Quan factureu l'encàrrec, afegiu a la factura una línia per al mateix compte especial amb la bestreta com a import negatiu. El total de la factura és el que el client encara ha de pagar, i el compte especial torna a zero.

::: example
Un client amb dues factures impagades paga 5,000 com a bestreta d'una comanda nova. Registrats a `Accounts receivable`, els 5,000 liquidarien les dues factures antigues. Registrats al compte especial, les factures antigues continuen pendents. Més endavant la comanda es factura per 12,000 amb una segona línia de −5,000 al compte especial, de manera que la factura reclama 7,000.
:::

Això és opcional. Per a la majoria d'empreses n'hi ha prou amb la manera senzilla descrita més amunt.

## Pagaments en excés

Si un client paga més del que deu, registreu el que heu rebut. L'excedent es queda com a saldo a favor al seu compte. Deixeu-lo per a la pròxima factura o bé [reemborseu-lo](/sales/credit-notes/).

## Quan l'assignació us sorprèn

### Una factura nova ja està pagada en part

Creeu una factura i el seu `Balance due` és inferior al total des del primer moment. El client tenia un saldo a favor al seu compte, i Manager l'ha fet servir. Normalment això és correcte: no heu de demanar a un client uns diners que ja teniu.

Si no esperàveu cap saldo a favor, esbrineu d'on ha sortit:

1. Feu clic al valor de `Balance due` de la factura. La llista mostra quin rebut o quina nota de crèdit s'hi ha aplicat.
2. Per tenir-ne la visió completa, feu clic a la xifra de `Accounts receivable` del client a la pestanya `Customers`, o creeu-li un informe `Customer Statements (Transactions)`.

Les causes habituals:

| Causa | Solució |
|---|---|
| El client realment ha pagat de més o per avançat | Cap. És correcte |
| Un rebut s'ha registrat al client equivocat | Editeu el rebut i trieu el client correcte |
| Un rebut o una nota de crèdit destinats a una factura concreta s'han deixat en `Automatic`, i aquella factura no era la més antiga | Editeu-lo i trieu la factura |

### Una factura mostra `Overpaid`

S'ha aplicat a la factura més que el seu total, de manera que el seu `Balance due` és negatiu. Feu clic al valor de `Balance due` per veure tot el que s'hi ha aplicat, i després editeu la transacció que és incorrecta.

| Causa | Solució |
|---|---|
| El client ha pagat més que l'import de la factura | Editeu el rebut i dividiu-lo en dues línies: l'import de la factura amb la factura triada, i la resta amb el camp `Invoice` en `Automatic`. La resta va a les seves altres factures impagades o es queda com a saldo a favor |
| Un rebut indica la factura equivocada | Editeu el rebut i trieu la correcta |
| Una nota de crèdit indica una factura que ja estava pagada | El saldo del client no té res d'incorrecte. Perquè l'abonament pugui passar a altres factures, editeu la nota de crèdit i buideu el camp `Sales Invoice` |
| Heu indicat una factura en un rebut i el client es referia a una altra | Vegeu l'exemple |

::: example Indicar la factura equivocada
Un client té dues factures impagades: una de més antiga de 5,000 i una de més recent de 150.

1. Paga 150 sense dir a què corresponen. Ho registreu contra la factura més antiga, que ara mostra 4,850 pendents.
2. Paga 5,000 i diu que són per a la factura més antiga. Ho registreu així.

La factura més antiga té ara l'estat `Overpaid`, amb 150 de més, i la més recent encara mostra 150 pendents, tot i que el client no deu res. L'error era el primer rebut. Editeu-lo i buideu el camp `Invoice`. Manager passa els 150 a la factura que encara els necessita, i totes dues mostren `Paid in full`.
:::

Una factura amb l'estat `Overpaid` no vol dir que el total del client sigui incorrecte. El valor de `Accounts receivable` del client és el mateix en tots dos casos. Vol dir que els diners estan aplicats al document equivocat. Resoleu aquests casos abans d'enviar estats de compte.

## Pagament amb alguna cosa que no són diners

| Situació | Com es registra |
|---|---|
| El client ha tornat mercaderia o heu acordat una rebaixa | Una [nota de crèdit](/sales/credit-notes/) |
| El client ha retingut impost del pagament | [Retenció d'impostos](/tax/withholding-tax/) |
| Deveu diners a la mateixa part com a proveïdor i acordeu compensar-ho | Un assentament comptable: al deure, `Accounts payable` → proveïdor; a l'haver, `Accounts receivable` → client |
| El deute no es cobrarà mai | Doneu-lo de baixa com a incobrable: vegeu [Assentaments comptables](/accountants/journal-entries/) |
| El banc ha descomptat una comissió del pagament | Dues línies al rebut: `Accounts receivable` per l'import total de la factura, i una línia negativa en un compte de despeses bancàries per la comissió |

## Pagaments que arriben en una importació bancària

Quan importeu un extracte bancari, el pagament d'un client arriba com un rebut sense categoria. Categoritzeu-lo a `Accounts receivable` → el client. Una [regla bancària](/banking/bank-rules/) ho pot fer per als clients que paguen amb regularitat.

## Comprovar qui ha pagat

- Pestanya `Sales Invoices`: ordeneu per `Status` o per `Days overdue`.
- Pestanya `Customers`: la columna `Accounts receivable`.
- `Reports` → `Aged Receivables`.
