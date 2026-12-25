---
title: "Importare gli estratti conto"
description: "Come scaricare dalla banca il file dell'estratto conto, importarlo e trasformarne le righe in incassi e pagamenti categorizzati."
sourceHash: "620e975c6a2b"
---
Invece di digitare ogni incasso e ogni pagamento, è possibile scaricare un file dalla banca e lasciare che sia Manager a crearli. Resta poi da indicare a Manager a che cosa si riferiva ciascuno.

## 1. Scaricare un file dalla banca

Nell'home banking, cercare «esporta» o «scarica movimenti». Scegliere uno di questi formati, se disponibile:

| Formato | Estensione del file | Note |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Affidabile |
| QIF | `.qif` | Affidabile |
| MT940 | `.sta`, `.swi`, `.940` | Affidabile |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Affidabile |
| IIF | `.iif` | Affidabile |
| CSV | `.csv` | Funziona se il file ha una riga di intestazione. Vedere sotto |

Gli estratti conto in PDF non possono essere importati.

### Se si usa il CSV

Un file CSV è una semplice tabella, e ogni banca imposta la propria in modo diverso. A Manager servono:

- Una prima riga con le intestazioni delle colonne.
- Una colonna con la data, intestata per esempio ``Date`` o ``Transaction Date``.
- Una colonna con l'importo, intestata per esempio ``Amount``. Oppure due colonne, ``Debit`` e ``Credit``.
- Facoltativamente ``Description``, ``Payee`` e ``Reference``.

Se il file della banca ha intestazioni diverse, aprirlo in un foglio di calcolo, rinominare le intestazioni e salvarlo di nuovo come CSV.

Un file CSV non dice se 03/04 è il 3 aprile o il 4 marzo. Manager lo deduce dall'insieme delle date presenti nel file. Un file che copre solo i primi dodici giorni di un mese non gli offre alcun appiglio, quindi dopo averlo importato conviene controllare le date. Usare il CSV solo se la banca non offre nessuno degli altri formati.

## 2. Importare

1. Aprire `Bank and Cash Accounts`.
2. Fare clic su `Import bank statement`.
3. Scegliere il conto bancario e il file. Fare clic su `Next`.
4. Manager mostra un riepilogo: il saldo prima e dopo, quante transazioni saranno importate e quante ne ha riconosciute come già importate.
5. Fare clic su `Import`.

Si può partire anche dall'interno di un conto: fare clic sul relativo `Cleared balance`, poi su `Import bank statement`. In questo caso il conto è già selezionato.

Il denaro in entrata diventa un incasso. Il denaro in uscita diventa un pagamento. Ciascuno viene creato senza conto, quindi è **non categorizzato**.

Ciascuno riporta la data, la descrizione e il riferimento dell'estratto conto, e risulta contabilizzato dalla banca nella propria data. Chi ha pagato, o chi è stato pagato, resta vuoto, perché un estratto conto non dice se un nome è un cliente, un fornitore o nessuno dei due. Impostare `Paid by` o `Payee` con una regola bancaria, oppure modificando la transazione.

### Gli estratti conto sovrapposti non creano problemi

Se una riga del file ha la stessa data e lo stesso importo di una transazione contabilizzata già presente in quel conto bancario, Manager la considera già importata e la salta. Si possono quindi scaricare «gli ultimi 30 giorni» ogni settimana senza creare duplicati.

Lo stesso controllo può, raramente, saltare una riga che non è un duplicato. Se due transazioni diverse dello stesso importo sono state contabilizzate lo stesso giorno e una delle due era già stata inserita a mano, Manager non può sapere a quale delle due corrispondano le righe del file. Controllare il numero di transazioni riconosciute come già importate prima di fare clic su `Import`, e confrontare poi `Cleared balance` con l'estratto conto.

### Data di chiusura

Le righe con data uguale o anteriore alla [data di chiusura](/accountants/lock-date/) vengono saltate.

## 3. Categorizzare

Dopo un'importazione, la scheda `Bank and Cash Accounts` mostra i conteggi sotto `Uncategorized Receipts` e `Uncategorized Payments`. Finché non vengono sistemati, i relativi importi restano nel conto `Suspense`.

Fare clic su un conteggio. Manager elenca le transazioni non categorizzate di quel conto.

Per ogni riga ci sono tre possibilità:

| Situazione | Che cosa fare |
|---|---|
| Corrisponde una regola bancaria | Manager mostra il conto suggerito dalla regola. Spuntare la riga |
| Non corrisponde alcuna regola e questo tipo di transazione si ripeterà | Creare una regola a partire dalla riga. Viene già compilata con la descrizione della riga. Vedere [Regole bancarie](/banking/bank-rules/) |
| Un caso isolato | Aprire la transazione con `Edit` e scegliere il conto |

Dopo aver spuntato le righe i cui suggerimenti sono corretti, fare clic su `Batch Update`. Manager applica i conti suggeriti a tutte in una volta.

Ripetere per i pagamenti.

## 4. Gestire le righe particolari

Alcune righe non sono semplici ricavi o costi.

| Riga dell'estratto conto | Come categorizzarla |
|---|---|
| Un cliente che paga una fattura | `Accounts receivable` → il cliente. Lasciare la fattura su automatico, oppure sceglierla |
| Il pagamento della fattura di un fornitore | `Accounts payable` → il fornitore |
| Un trasferimento verso o da un altro conto dell'azienda | `Inter Account Transfers`. Vedere [Trasferimenti tra conti](/banking/transfers/) |
| Stipendi pagati | `Employee clearing account` → il dipendente |
| Prelievi o apporti del titolare | `Capital Accounts` → il titolare |
| Un unico versamento che copre più fatture | Modificare l'incasso e aggiungere una riga per ogni fattura |

::: warning Non registrare due volte
Se per il pagamento di un cliente è già stato inserito a mano un incasso, e lo stesso pagamento arriva poi in un'importazione con una data diversa, risulterà due volte. Per un dato conto, o si inseriscono i pagamenti a mano o ci si affida alle importazioni. Se si fanno entrambe le cose, assicurarsi che la data di contabilizzazione e l'importo della transazione inserita a mano corrispondano all'estratto conto, così Manager riconosce la riga come già importata.
:::

::: tip Importare fa risparmiare la digitazione, non il controllo
Rileggere ciò che è stato importato e come è stato categorizzato. Una regola può riconoscere una transazione a cui non si era pensato quando la si è scritta.
:::

## 5. Controllare il saldo

Dopo la categorizzazione, confrontare `Cleared balance` del conto con il saldo finale dell'estratto conto. Devono essere uguali. Formalizzare poi il controllo con una [riconciliazione bancaria](/banking/reconciliation/).

## Annullare un'importazione

Se è stato importato il file sbagliato o nel conto sbagliato, aprire `History` in alto a destra nell'azienda e annullare l'importazione da lì. Oppure usare `Batch Delete` nelle schede `Receipts` e `Payments` per rimuovere le transazioni che ha creato.
