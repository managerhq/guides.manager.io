---
title: "Prospetti di bilancio"
description: "Come creare conto economico, stato patrimoniale, stato dei flussi di cassa e prospetto delle variazioni del patrimonio netto, con colonne comparative."
sourceHash: "3a6493047119"
---
I prospetti di bilancio sono i rendiconti da consegnare a titolari, banche e autorità fiscali. Si trovano nella scheda `Reports`, sotto `Financial Statements`.

## Come funzionano i rendiconti in Manager

I rendiconti vengono salvati, come i documenti.

1. Fare clic sul nome di un rendiconto. Compaiono i rendiconti di quel tipo già creati in precedenza.
2. Fare clic su `New Report`.
3. Compilare il modulo e fare clic su `Create`.

Il rendiconto viene ricalcolato ogni volta che lo si apre, quindi rispecchia sempre i dati correnti. Per preparare la versione di quest'anno, aprire quella dell'anno scorso, fare clic su `Clone` e cambiare le date.

Ciò che Manager salva è la definizione del rendiconto: date, titolo, colonne e opzioni. Non salva le cifre. Ne derivano due conseguenze:

- Eliminando un rendiconto salvato non si perde nulla. Lo si può creare di nuovo e ottenere le stesse cifre, perché le transazioni restano intatte.
- Un rendiconto si può impostare per l'intero anno già il primo giorno dell'anno. Ogni volta che lo si apre, mostra l'anno fino a quel momento.

Su ogni cifra di un rendiconto si può fare clic per vedere le transazioni che la compongono. Da un rendiconto si può usare `Print` per stampare, `PDF` per creare un PDF, `Email` per inviarlo per email oppure `Copy to clipboard` per incollarlo in un foglio di calcolo.

## Opzioni comuni alla maggior parte dei rendiconti

| Opzione | Che cosa fa |
|---|---|
| `Title`, `Description` | L'intestazione del rendiconto |
| Colonne | Uno o più periodi. Vedere più avanti |
| `Accounting method` | `Accrual basis` oppure `Cash basis`. Vedere [L'utile non è la cassa](/concepts/profit-vs-cash/) |
| `Rounding` | Arrotonda le cifre, per esempio alle unità o alle migliaia |
| `Groups to collapse` | Mostra un gruppo di conti su una sola riga |
| `Show account codes` | Mostra i codici accanto ai nomi dei conti |
| `Exclude zero balances` | Tralascia i conti vuoti |
| `Footer` | Testo in fondo alla pagina |

## Colonne comparative

Un rendiconto può avere più colonne. Ogni colonna ha le proprie date e, in alcuni rendiconti, la propria divisione.

Per aggiungerne una, fare clic su `Add comparative column`. Alcuni usi:

| Che cosa serve | Colonne |
|---|---|
| Quest'anno a confronto con l'anno scorso | Due colonne, ciascuna con le date del proprio anno |
| Mese per mese | Dodici colonne, una per mese |
| Filiale per filiale | Una colonna per ogni [divisione](/accountants/divisions-and-projects/), con le stesse date |
| Valori del periodo e valori cumulati | Una colonna per il mese, una per l'anno fino a oggi |

## Conto Economico

Ricavi meno costi in un periodo. Ogni colonna ha le date `From` e `To`, un nome facoltativo e una divisione facoltativa.

La sua struttura, compresi i subtotali come l'utile lordo, deriva dal lato del conto economico del [piano dei conti](/accountants/chart-of-accounts/).

Come leggerlo:

| Riga | Domanda a cui risponde |
|---|---|
| Vendite meno costo del venduto = utile lordo | Si vende a un prezzo superiore al costo della merce? |
| Utile lordo meno costi operativi | Quel margine copre i costi di gestione dell'azienda? |
| `Net profit (loss)` | Che cosa resta |

`Profit and Loss Statement by Group` mostra il dettaglio di un solo gruppo, utile quando nel rendiconto principale quel gruppo è compresso.

## Stato Patrimoniale

Attivo, passivo e patrimonio netto a una certa data. Ogni colonna ha un solo campo `Date`.

`Layout` determina la disposizione:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

La voce `Retained earnings` comprende tutto l'utile fino alla data del rendiconto. Non esiste una riga separata per l'«utile dell'esercizio in corso»: per questa suddivisione usare la Nota integrativa del Patrimonio Netto.

`Balance Sheet by Group` mostra il dettaglio di un solo gruppo.

## Stato dei flussi di cassa

Spiega perché il saldo bancario è cambiato in un periodo, in tre sezioni:

| Sezione | Contenuto tipico |
|---|---|
| Attività operativa | Denaro incassato dai clienti, denaro pagato a fornitori e personale, imposte |
| Attività di investimento | Acquisto e vendita di attrezzature e investimenti |
| Attività di finanziamento | Prestiti ricevuti e rimborsati, apporti e prelievi dei titolari |

Esiste in due forme: `Direct method`, che elenca il denaro incassato e pagato, e `Indirect method`, che parte dall'utile e lo rettifica per le voci che non sono movimenti di cassa.

La sezione in cui ricadono i movimenti di un conto si imposta sul conto stesso, nel campo `Cash Flow Statement`. I gruppi di questo prospetto si creano in `Settings` → `Cash Flow Statement Groups`.

## Nota integrativa del Patrimonio Netto

Per ogni conto di patrimonio netto, in un periodo: saldo iniziale, movimenti, saldo finale. Per `Retained earnings` mostra l'utile o la perdita del periodo su una riga a sé. È qui che l'utile dell'anno si vede separato da quello degli anni precedenti.

## Bilancio di Verifica e libro mastro

Sotto `General Ledger`:

| Rendiconto | Che cosa mostra |
|---|---|
| `Trial Balance` | Ogni conto con il suo saldo in dare o in avere. Il totale del dare è uguale al totale dell'avere |
| `General Ledger Summary` | Per ogni conto: saldo d'apertura, movimenti in dare, movimenti in avere, saldo finale |
| `General Ledger Transactions` | Ogni registrazione, per tutti i conti o per uno solo |

Sono i rendiconti che un commercialista o un revisore chiederà.

## Prospetti a partire da cifre già disponibili

A volte serve un prospetto per un periodo che non è mai stato inserito in Manager: una banca chiede il conto economico dell'anno scorso, oppure si vogliono gli anni precedenti come colonne comparative. Se i totali sono noti, per esempio da un foglio di calcolo, non occorre inserire ogni transazione.

1. Creare una sola scrittura contabile con data dell'ultimo giorno del periodo.
2. Registrare in avere ogni conto di ricavo con il suo totale del periodo e in dare ogni conto di costo con il suo totale.
3. Far quadrare la scrittura con `Retained earnings`: in dare, se il periodo ha chiuso in utile.
4. Creare il rendiconto `Profit and Loss Statement` per quel periodo. Ripetere per ogni periodo precedente e aggiungerli come colonne comparative.

Lo stato patrimoniale non cambia, perché l'utile fa comunque parte di `Retained earnings`. Vedere [Scritture contabili](/accountants/journal-entries/).

## Budget e previsioni

Sotto `Forecasts`, nella scheda `Reports`, ci sono due rendiconti. Funzionano in modo diverso.

### Budget

Un budget è un piano per un periodo, da confrontare con ciò che è accaduto davvero. Lo si digita direttamente nel rendiconto.

1. Fare clic su `Profit and Loss Statement (Actual vs Budget)`, poi su `New Report`.
2. Compilare `From` e `To`, scegliere l'opzione di `Accounting method` e, se il budget riguarda una sola divisione, una voce in `Division`.
3. Aggiungere una riga per ogni conto di ricavo e di costo da inserire nel budget, con il relativo valore del periodo in `Amount`. I ricavi vanno inseriti come numeri positivi, i costi come numeri negativi.
4. Se serve, spuntare `Exclude zero balances` e `Round decimals`. Fare clic su `Create`.

Il rendiconto mostra affiancate le cifre effettive e quelle di budget per quel periodo. Un rendiconto contiene un solo budget. Per avere un budget per ogni mese, creare il primo, poi usare `Clone` per ciascuno dei mesi successivi e cambiare date e importi.

Prima conviene costruire il [piano dei conti](/accountants/chart-of-accounts/): si può preparare un budget solo per conti che esistono.

### Previsione

Una previsione proietta ricavi e costi nel futuro a partire da un importo iniziale e da un tasso di crescita.

1. Andare in `Settings` → `Forecasts` e fare clic su `New Forecast`.
2. Inserire in `Date` la data del primo importo previsto e scegliere in `Repeat` la frequenza con cui si ripete, da `Every day` a `Every year`, oppure `Never` per un importo unico.
3. Se si ripete, compilare `Growth`: la percentuale di cui ogni importo supera il precedente. Per una diminuzione usare un valore negativo.
4. Aggiungere una riga per ogni conto, con il suo valore iniziale in `Amount`. I ricavi sono positivi, i costi negativi.
5. Andare in `Reports` → `Forecast Profit & Loss Statement` → `New Report` e aggiungere una colonna per ogni periodo da visualizzare. Questo rendiconto compare quando esiste almeno una previsione.

::: example
Una previsione con data 1 aprile, `Every month`, `Growth` 5%, con vendite pari a 10,000, dà 10,000 in aprile, 10,500 in maggio e 11,025 in giugno.
:::

Da sapere:

- **Ogni previsione conta in ogni rendiconto di previsione.** Non si può scegliere quali previsioni usa un rendiconto. Per escluderne una, spuntare `Inactive` nella previsione.
- Questo si può sfruttare a proprio vantaggio. Creando una previsione per i ricavi in crescita del 5% e un'altra per i costi in crescita del 2%, il rendiconto le combina.
- L'opzione scelta in `Repeat` deve corrispondere alle colonne che si intende usare nel rendiconto. Per colonne mensili, inserire importi mensili che si ripetono con `Every month`.

Quando una previsione è soddisfacente, digitarne le cifre in un rendiconto di budget per confrontarle con i risultati effettivi.

## Condividere i prospetti

Dare ai rendiconti titoli chiari e indicare il periodo. Se ogni mese si invia lo stesso insieme di rendiconti, tenere un rendiconto salvato per ogni tipo e clonarlo ogni mese.
