---
title: "Saldi iniziali"
description: "Come portare in Manager un'azienda già esistente. Scegliere una data di inizio e inserire ciò che si possedeva e si doveva in quel giorno."
sourceHash: "54928ee58f72"
---
Un'azienda appena nata non ha nulla da riportare: questa guida si può saltare. Un'azienda che esiste già ha saldi bancari, fatture non pagate, merci in magazzino, attrezzature e debiti nel giorno in cui inizia a usare Manager. Questi sono i suoi saldi iniziali.

## Scegliere una data di inizio

Scegliere il giorno a partire dal quale ogni transazione verrà inserita in Manager. Il primo giorno di un esercizio è la scelta più semplice, perché i dati si possono prendere dallo stato patrimoniale di chiusura dell'anno precedente. Va bene anche il primo giorno di un mese qualsiasi.

I saldi iniziali sono i saldi **alla fine del giorno precedente**.

Manager non ha un campo per la data di inizio. I saldi iniziali vengono semplicemente collocati prima di ogni transazione datata. La data di inizio si rispetta non inserendo transazioni ordinarie con data anteriore.

## Dove si inseriscono i saldi iniziali

Andare in `Settings` → `Starting Balances`. La schermata elenca una sezione per ogni tipo di conto che può averne uno. Aprire una sezione e fare clic su `New Starting Balance`.

| Sezione | Che cosa si inserisce |
|---|---|
| `Bank and Cash Accounts` | Il conto e il suo `Cleared balance`: il saldo dell'estratto conto bancario all'inizio |
| `Sales Invoices` | Per una fattura pagata in parte prima dell'inizio: la fattura e il `Partial payment` |
| `Purchase Invoices` | Lo stesso, per le fatture dei fornitori |
| `Inventory Items` | Le quantità e il `Average cost` di ogni articolo |
| `Fixed Assets` | `Acquisition cost` e `Accumulated depreciation` di ogni immobilizzazione |
| `Intangible Assets` | Costo di acquisizione e ammortamento cumulato |
| `Investments` | La quantità e il `Market price` |
| `Employees` | Se il saldo è in `Debit` o in `Credit`, e l'importo |
| `Capital Accounts` | `Debit` o `Credit`, e l'importo |
| `Special Accounts` | `Debit` o `Credit`, e l'importo |
| `Balance Sheet Accounts` | Per i conti creati dall'utente: `Debit` o `Credit`, e l'importo |
| `Exchange Rates` | Il tasso di ogni valuta estera all'inizio |

I conti di ricavo e di costo non hanno saldi iniziali. Partono da zero.

::: tip Dare o avere?
Le attività sono in dare. Le passività e il patrimonio netto sono in avere. Quindi un finanziamento da rimborsare è in avere. Le retribuzioni dovute a un dipendente sono in avere. Il denaro che un dipendente deve all'azienda è in dare.
:::

## Conti bancari

Inserire in `Cleared balance` il saldo riportato dall'estratto conto bancario alla fine del giorno precedente la data di inizio.

Se assegni emessi o versamenti effettuati non comparivano ancora nell'estratto conto, inserire ciascuno come un normale pagamento o incasso, con la data in cui è stato emesso, e lasciarlo in sospeso. Vedere [Riconciliazione bancaria](/banking/reconciliation/).

Per verificare, guardare la scheda `Bank and Cash Accounts`. `Cleared balance` deve essere uguale all'estratto conto e `Actual balance` deve essere uguale al saldo della vecchia contabilità; la differenza è data da `Pending deposits` e `Pending withdrawals`.

## Clienti e fornitori

Per un cliente non esiste un unico «saldo iniziale». Manager deve sapere quali fatture non sono pagate, in modo che i pagamenti possano essere abbinati e che gli estratti conto e gli scadenzari siano corretti.

1. Per ogni fattura non pagata all'inizio, crearla nella scheda `Sales Invoices` con la data di emissione, la data di scadenza e il riferimento **originali**.
2. Se una fattura era stata pagata in parte, andare in `Settings` → `Starting Balances` → `Sales Invoices`, fare clic su `New Starting Balance`, scegliere la fattura e inserire in `Partial payment` l'importo già incassato.

Fare lo stesso per i fornitori con `Purchase Invoices`.

Un cliente che aveva pagato in anticipo, o al quale si doveva un rimborso, si inserisce come nota di credito.

::: warning Vecchie fatture e utile di quest'anno
Una fattura con data anteriore alla data di inizio porta il proprio ricavo a quella data. Se la scheda `Summary` mostra l'intero storico, quel ricavo è incluso nell'utile. Per escluderlo, impostare il periodo del Sommario sull'esercizio in corso: nella scheda `Summary` fare clic su `Edit`, spuntare `Show balances for specified period` e impostare le date. Vedere [La scheda Sommario](/reports/summary/).
:::

## Inventario

Per ogni articolo, in `Settings` → `Starting Balances` → `Inventory Items`:

1. Scegliere l'articolo nel campo `Inventory Item`.
2. Spuntare `Qty on hand` e inserire la quantità in ogni posizione.
3. Se era stata acquistata merce non ancora arrivata, spuntare `Qty to receive` e inserirla per fornitore. Se era stata venduta merce non ancora consegnata, spuntare `Qty to deliver` e inserirla per cliente.
4. Inserire in `Average cost` il costo per unità. Manager mostra `Qty owned` e `Total cost`.

Aggiungere poi un costo unitario per l'articolo, in modo che le prime vendite abbiano un costo: vedere [Valorizzazione dell'inventario](/inventory/costing/).

::: warning Anche le vecchie fatture movimentano il magazzino
Una fattura non pagata inserita con la data originale conteggia comunque i suoi articoli di inventario. Una vecchia fattura di vendita scarica le sue unità dal magazzino e una vecchia fattura d'acquisto vi carica le sue, in aggiunta al saldo iniziale. Quindi la quantità iniziale di un articolo è la quantità **prima** di quelle fatture:

- aggiungere a quanto contato le unità delle vecchie fatture di vendita non pagate, e
- escludere le unità delle vecchie fatture d'acquisto non pagate.

Se la merce era già stata consegnata o ricevuta, spuntare `Also acts as delivery note` o `Also acts as goods receipt` nella vecchia fattura. Verificare poi che `Qty on hand` nella scheda `Inventory Items` corrisponda a ciò che era realmente sullo scaffale alla data di inizio.
:::

## Immobilizzazioni

Creare prima ogni immobilizzazione nella scheda `Fixed Assets`. Poi, in `Starting Balances` → `Fixed Assets`, inserire il suo `Acquisition cost` originario e il valore di `Accumulated depreciation` fino alla data di inizio. La differenza è il suo valore contabile.

## Tutto il resto dello stato patrimoniale

Finanziamenti, imposte dovute, ratei passivi, risconti attivi: creare il conto nel piano dei conti, poi inserirne il saldo in `Balance Sheet Accounts`.

Per il conto `Tax payable`, la soluzione più semplice è inserire in avere su quel conto quanto si doveva all'erario all'inizio.

## Come quadra

Ogni saldo iniziale registra automaticamente la propria contropartita nel conto `Retained earnings`. Non si inserisce mai un importo di quadratura e nulla risulta «sbilanciato» mentre il lavoro è a metà.

Quando tutto è stato inserito, il conto `Retained earnings` è pari alle attività meno le passività meno il capitale dei titolari all'inizio, come deve essere.

## Verificare il lavoro

1. Aprire `Reports` → `Balance Sheet` e creare un rendiconto con la data del giorno precedente la data di inizio.
2. Confrontarlo riga per riga con lo stato patrimoniale di chiusura del vecchio sistema.
3. Confrontare il totale del conto `Accounts receivable` con il vecchio elenco delle fatture clienti non pagate, e quello del conto `Accounts payable` con le fatture fornitori non pagate.

Se il conto `Retained earnings` differisce dal vecchio sistema, qualcosa manca o è stato inserito dal lato sbagliato, oppure il vecchio stato patrimoniale non quadrava. Trovare la causa e correggere quel saldo iniziale. Non registrare una rettifica sul conto `Retained earnings` per far tornare i conti a forza: l'errore resta nascosto e un altro conto rimane sbagliato.

## Se il vecchio sistema può esportare un bilancio di verifica

Usarlo come lista di controllo. Ogni sua riga di stato patrimoniale deve arrivare in Manager attraverso una delle sezioni viste sopra. Le righe di conto economico di un bilancio di verifica di fine esercizio sono già comprese negli utili non distribuiti e non si inseriscono.

Se si inizia a esercizio in corso e si vogliono in Manager i ricavi e i costi dell'anno fino a quel momento, inserire le transazioni dall'inizio dell'esercizio, oppure registrare un'unica scrittura contabile con la data del giorno precedente la data di inizio, con i totali progressivi di ogni conto di ricavo e di costo e con contropartita il conto `Retained earnings`.
