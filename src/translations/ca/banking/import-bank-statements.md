---
title: "Importar extractes bancaris"
description: "Descarregueu un fitxer d'extracte del vostre banc, importeu-lo i convertiu-ne les línies en rebuts i pagaments categoritzats."
sourceHash: "620e975c6a2b"
---
En lloc d'escriure cada rebut i cada pagament, podeu descarregar un fitxer del vostre banc i deixar que Manager els creï. Després indiqueu a Manager a què corresponia cadascun.

## 1. Descarregar un fitxer del banc

A la banca en línia, busqueu «exportar» o «descarregar moviments». Trieu un d'aquests formats si us l'ofereixen:

| Format | Extensió del fitxer | Notes |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fiable |
| QIF | `.qif` | Fiable |
| MT940 | `.sta`, `.swi`, `.940` | Fiable |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fiable |
| IIF | `.iif` | Fiable |
| CSV | `.csv` | Funciona si el fitxer té una fila de capçaleres. Vegeu més avall |

Els extractes en PDF no es poden importar.

### Si feu servir CSV

Un fitxer CSV és una taula senzilla, i cada banc l'organitza a la seva manera. Manager necessita:

- Una primera fila amb les capçaleres de les columnes.
- Una columna de data, amb una capçalera com ara ``Date`` o ``Transaction Date``.
- Una columna d'import, amb una capçalera com ara ``Amount``. O bé dues columnes, ``Debit`` i ``Credit``.
- Opcionalment, ``Description``, ``Payee`` i ``Reference``.

Si el fitxer del vostre banc té unes altres capçaleres, obriu-lo en un full de càlcul, canvieu-ne el nom i torneu-lo a desar com a CSV.

Un fitxer CSV no diu si 03/04 és el 3 d'abril o el 4 de març. Manager ho dedueix a partir de totes les dates del fitxer. Un fitxer que només cobreix els dotze primers dies d'un mes no li dona cap pista, de manera que, després d'importar-ne un, comproveu les dates. Feu servir CSV només si el vostre banc no ofereix cap dels altres formats.

## 2. Importar

1. Obriu `Bank and Cash Accounts`.
2. Feu clic a `Import bank statement`.
3. Trieu el compte bancari i el fitxer. Feu clic a `Next`.
4. Manager mostra un resum: el saldo abans i després, quantes transaccions s'importaran i quantes n'ha reconegut com a ja importades.
5. Feu clic a `Import`.

També podeu començar des de dins d'un compte: feu clic al seu `Cleared balance` i després a `Import bank statement`. Així el compte ja està triat.

Els diners que entren es converteixen en un rebut. Els diners que surten es converteixen en un pagament. Cadascun es crea sense compte, de manera que queda **sense categoritzar**.

Cadascun porta la data, la descripció i la referència de l'extracte, i es liquida en la seva pròpia data. Qui ha pagat, o a qui s'ha pagat, es deixa buit, perquè un extracte no diu si un nom és un client, un proveïdor o cap de les dues coses. Establiu `Paid by` o `Payee` amb una regla bancària o editant la transacció.

### Els extractes que se solapen no són cap problema

Si una línia del fitxer té la mateixa data i el mateix import que una transacció liquidada que ja hi ha en aquest compte bancari, Manager la considera ja importada i l'omet. Així podeu descarregar «els últims 30 dies» cada setmana sense crear duplicats.

Aquesta mateixa comprovació pot ometre, rarament, una línia que no és un duplicat. Si dues transaccions diferents del mateix import s'han liquidat el mateix dia i ja n'havíeu introduït una a mà, Manager no pot saber a quina de les dues corresponen les línies del fitxer. Comproveu el nombre de transaccions reconegudes com a ja importades abans de fer clic a `Import`, i després compareu `Cleared balance` amb l'extracte.

### Data de bloqueig

Les línies amb una data igual o anterior a la [data de bloqueig](/accountants/lock-date/) («Dia de tancament» a Manager) s'ometen.

## 3. Categoritzar

Després d'una importació, la pestanya `Bank and Cash Accounts` mostra recomptes a `Uncategorized Receipts` i a `Uncategorized Payments`. Fins que no us n'ocupeu, els imports queden al compte `Suspense`.

Feu clic en un recompte. Manager mostra les transaccions sense categoritzar d'aquell compte.

Per a cada línia hi ha tres possibilitats:

| Situació | Què cal fer |
|---|---|
| Hi coincideix una regla bancària | Manager mostra el compte que suggereix la regla. Marqueu la fila |
| No hi coincideix cap regla i aquest tipus de transacció es repetirà | Creeu una regla a partir de la fila. Ja ve omplerta amb la descripció de la línia. Vegeu [Regles bancàries](/banking/bank-rules/) |
| Un cas únic | Obriu la transacció amb `Edit` i trieu el compte |

Quan hàgiu marcat les files amb suggeriments correctes, feu clic a `Batch Update`. Manager aplica els comptes suggerits a totes alhora.

Repetiu-ho amb els pagaments.

## 4. Ocupar-se de les línies especials

Algunes línies no són simples ingressos o despeses.

| Línia de l'extracte | Com es categoritza |
|---|---|
| Un client que paga una factura | `Accounts receivable` → el client. Deixeu la factura en automàtic o trieu-la |
| Pagueu la factura d'un proveïdor | `Accounts payable` → el proveïdor |
| Una transferència cap a un altre dels vostres comptes o des d'un altre | `Inter Account Transfers`. Vegeu [Transferències entre comptes](/banking/transfers/) |
| Sous pagats | `Employee clearing account` → el treballador |
| Retirades o aportacions del propietari | `Capital Accounts` → el propietari |
| Un sol ingrés que cobreix diverses factures | Editeu el rebut i afegiu-hi una línia per factura |

::: warning No ho registreu dues vegades
Si ja havíeu introduït a mà un rebut pel pagament d'un client i després el mateix pagament arriba en una importació amb una data diferent, el tindreu dues vegades. En un compte determinat, o bé introduïu els pagaments a mà o bé confieu en les importacions. Si feu totes dues coses, assegureu-vos que la data de liquidació i l'import del que heu introduït a mà coincideixen amb l'extracte, perquè Manager reconegui la línia com a ja importada.
:::

::: tip Importar estalvia escriure, no revisar
Repasseu què s'ha importat i com s'ha categoritzat. Una regla pot coincidir amb una transacció en què no pensàveu quan la vau escriure.
:::

## 5. Comprovar el saldo

Després de categoritzar, compareu el `Cleared balance` del compte amb el saldo final de l'extracte bancari. Han de ser iguals. Després, deixeu-ne constància formal amb una [conciliació bancària](/banking/reconciliation/).

## Desfer una importació

Si heu importat un fitxer equivocat o ho heu fet al compte equivocat, obriu `History` a la part superior dreta de l'empresa i desfeu la importació des d'allà. O bé feu servir `Batch Delete` a les pestanyes `Receipts` i `Payments` per eliminar les transaccions que ha creat.
