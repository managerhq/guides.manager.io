---
title: "Riconciliazione bancaria"
description: "Come dimostrare che le registrazioni concordano con l'estratto conto e trovare la differenza quando non concordano."
sourceHash: "27eb22e19144"
---
Riconciliare significa verificare che il saldo in Manager concordi con il saldo dell'estratto conto alla stessa data. Così emergono transazioni mancanti, duplicati, importi sbagliati e transazioni registrate nel conto sbagliato. Va fatto per ogni conto, ogni volta che arriva un estratto conto.

## L'idea

La contabilità dell'azienda e le registrazioni della banca descrivono lo stesso conto, con una sola differenza: **i tempi**. L'azienda registra un pagamento il giorno in cui lo effettua. La banca lo registra il giorno in cui lo contabilizza.

Manager gestisce la cosa con la data di contabilizzazione in banca di ogni transazione (vedere [Conti bancari e in contanti](/banking/bank-accounts/)):

- **Saldo contabilizzato a una data** = tutto ciò che la banca aveva contabilizzato entro quella data. È il numero che deve essere uguale a quello dell'estratto conto.
- Le transazioni **in sospeso** sono in contabilità ma non ancora su un estratto conto.

Ci si può esercitare con l'esempio qui sotto. All'inizio in contabilità c'è una cosa sbagliata. Dopo averla corretta, usare il pulsante «+ Aggiungi» in alto per provare un importo digitato male, e poi un assegno che la banca non ha ancora contabilizzato.

<div data-widget="reconciliation"></div>

## Riconciliare un conto

Attivare la scheda `Bank Reconciliations` con `Customize`.

1. Aprire `Bank Reconciliations` e fare clic su `New Bank Reconciliation`.
2. Inserire:
   - `Date`: la data di chiusura dell'estratto conto.
   - `Bank account`: il conto.
   - `Statement balance`: il saldo finale stampato sull'estratto conto.
3. Fare clic su `Create`.

Manager confronta il saldo dell'estratto conto con il totale di tutte le transazioni del conto contabilizzate dalla banca entro quella data.

| `Status` | Significato |
|---|---|
| `Reconciled` | I due saldi concordano. Non c'è altro da fare |
| `Not reconciled` | I due saldi sono diversi. La colonna `Discrepancy` mostra di quanto |

Non occorre spuntare le singole righe. Se alla data dell'estratto conto i totali concordano, il conto è riconciliato.

Fare clic su `View` in una riconciliazione per vedere il prospetto di calcolo, che si può stampare e conservare:

| Riga | Significato |
|---|---|
| `Closing balance as per bank statement` | La cifra inserita |
| `Pending deposit`, `Pending withdrawal` | Una riga per ogni transazione presente in contabilità a quella data che la banca non aveva ancora contabilizzato |
| `Adjusted closing balance as per bank statement` | Il saldo dell'estratto conto dopo queste partite in sospeso |
| `Closing balance as per balance sheet` | Il saldo del conto in contabilità a quella data |
| `Discrepancy` | La differenza tra le ultime due. Zero quando il conto è riconciliato |

## Trovare una discrepanza

Fare clic sull'importo in `Discrepancy`. Manager guida nella verifica:

1. Mostra il saldo finale inserito e quello della riconciliazione precedente, se esiste. Assicurarsi di averli digitati correttamente.
2. Elenca le transazioni ancora in sospeso. Verificare se qualcuna era in realtà già arrivata in banca alla data dell'estratto conto. In tal caso, fare clic su `Edit` e inserire la data di contabilizzazione.
3. Elenca le transazioni contabilizzate dopo la riconciliazione precedente, con i pulsanti `New Receipt` e `New Payment` per le righe mancanti. Il movimento netto di queste transazioni deve essere uguale alla differenza tra i due saldi finali.

Confrontare l'elenco con l'estratto conto.

| Che cosa si trova | Rimedio |
|---|---|
| Una riga dell'estratto conto che non è in Manager | Inserire l'incasso o il pagamento mancante. Commissioni e interessi bancari sono i soliti sospetti |
| Una transazione in Manager che non è sull'estratto conto | Se non è ancora arrivata in banca, modificarla e impostare `Cleared` su `On a later date` senza data, in modo che resti in sospeso. Se non dovrebbe esistere, eliminarla |
| La stessa transazione due volte | Eliminarne una |
| Un importo diverso | Correggere l'importo in Manager |
| Importo giusto, conto sbagliato | Modificare la transazione e scegliere il conto bancario giusto |
| Una data di contabilizzazione successiva alla data dell'estratto conto, o anteriore, quando l'estratto conto dice il contrario | Correggere la data di contabilizzazione |

Trucchi utili:

- **La discrepanza è uguale all'importo di una transazione:** quella transazione manca o è duplicata.
- **La discrepanza è il doppio dell'importo di una transazione:** un incasso è stato inserito come pagamento o viceversa.
- **La discrepanza è divisibile per 9:** sono state scambiate due cifre, per esempio 540 digitato come 450.
- **L'elenco è lungo:** Manager propone di inserire un saldo finale per una data a metà del periodo. Leggere sull'estratto conto il saldo di quel giorno e inserirlo. La metà che concorda è ora riconciliata e resta da controllare solo l'altra. Ripetendo l'operazione, in breve ci si ritrova a esaminare pochi giorni invece di un mese.
- **La discrepanza esiste da un estratto conto precedente:** riconciliare prima la data precedente. Procedere in avanti dall'ultima data riconciliata.

Una volta corretta la causa, lo stato passa da solo a `Reconciled`. Non occorre modificare la riconciliazione.

## Assegni e versamenti in transito

Un assegno emesso il 28 giugno che la banca contabilizza il 3 luglio è corretto in entrambi i posti:

- In contabilità il denaro è uscito il 28 giugno. Il conto economico di giugno e lo stato patrimoniale al 30 giugno lo comprendono.
- Sull'estratto conto al 30 giugno non compare. La sua data di contabilizzazione è il 3 luglio, quindi la riconciliazione al 30 giugno lo esclude.

Ecco perché nel conto deve essere spuntata l'opzione `Can have pending transactions`: assegna a ogni transazione una data di contabilizzazione in banca distinta dalla data della transazione.

## Con quale frequenza

Almeno una volta al mese, per ogni conto bancario e carta di credito. Se gli estratti conto vengono importati ogni settimana, confrontare ogni volta `Cleared balance` con il saldo della banca richiede pochi secondi.

## Dopo la riconciliazione

La scheda `Bank and Cash Accounts` mostra la data in `Last Bank Reconciliation`. Quando un intero periodo è riconciliato e verificato, valutare se impostare la [data di chiusura](/accountants/lock-date/).
