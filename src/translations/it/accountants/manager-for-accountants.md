---
title: "Manager per commercialisti e contabili"
description: "Che cosa cambia in Manager per chi conosce già la partita doppia. Il libro mastro, i conti di controllo, la fine dell'esercizio e gli aspetti che possono sorprendere."
sourceHash: "4dc3ee6ed1d7"
---
Per chi ha già usato altri programmi di contabilità, gran parte di Manager risulterà familiare. Alcune scelte di progettazione sono però abbastanza diverse da meritare di essere conosciute prima di iniziare. Questa pagina le elenca e rimanda agli approfondimenti.

## Il libro mastro è derivato, non memorizzato

Manager memorizza documenti: incassi, pagamenti, fatture, buste paga, scritture contabili. Non memorizza le registrazioni del libro mastro. Il libro mastro viene generato dai documenti ogni volta che serve un dato.

Conseguenze:

- **Nessuna fase di contabilizzazione, nessun lotto, nessuno stato «non contabilizzato».** Un documento salvato è nel libro mastro.
- **Le modifiche riscrivono lo storico.** Cambiare una vecchia fattura, il conto associato a un articolo di inventario, il conto di controllo di un cliente o la percentuale di un codice di tassazione modifica il libro mastro per tutte le transazioni interessate, alle date originali.
- **L'eliminazione non lascia alcuna scrittura di storno.** La traccia di controllo è la schermata `History`, che registra ogni creazione, modifica ed eliminazione con i valori precedenti e successivi, non una catena di storni.
- **L'integrità dei periodi è compito dell'utente.** Usare la [data di chiusura](/accountants/lock-date/) una volta che i dati di un periodo sono stati comunicati.

## Non esiste la chiusura dell'esercizio

I conti del conto economico non vengono mai chiusi a patrimonio netto. Ogni registrazione su un conto del conto economico viene conteggiata, nello stesso momento, nel conto `Retained earnings` dello stato patrimoniale. Uno stato patrimoniale a qualsiasi data mostra quindi gli utili non distribuiti comprensivi del risultato fino a quella data, e quadra sempre.

Un conto economico somma semplicemente i conti di ricavo e di costo tra due date. Un nuovo esercizio parte da zero perché si scelgono nuove date. Vedere [Fine dell'esercizio](/accountants/year-end/).

## I partitari sono conti di controllo, in automatico

Clienti, fornitori, conti bancari, dipendenti, articoli di inventario, immobilizzazioni, investimenti, conti capitale e conti speciali sono partitari. Ciascuno confluisce in un conto di controllo che Manager crea quando viene aggiunto il primo record: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand` e così via.

- Non è possibile registrare su un conto di controllo senza indicare il sottoconto. Una riga sul conto `Accounts receivable` richiede il cliente. Se il sottoconto manca, l'importo finisce nel conto `Suspense`.
- Il partitario concorda sempre con il suo conto di controllo, perché si tratta degli stessi dati.
- È possibile creare altri conti di controllo e assegnarvi singoli clienti, conti bancari o immobilizzazioni, ad esempio per esporre una carta di credito tra le passività. Vedere [Conti di controllo](/accountants/control-accounts/).

## Il piano dei conti parte quasi vuoto

Non esiste un piano dei conti predefinito né un campo «tipo» di conto. La natura di un conto dipende da dove lo si colloca: dal lato dello stato patrimoniale sotto `Assets`, `Liabilities` o `Equity`, oppure dal lato del conto economico in un gruppo di ricavi o di costi. La struttura del conto economico si costruisce da sé con gruppi e subtotali. Vedere [Piano dei conti](/accountants/chart-of-accounts/).

I codici dei conti sono facoltativi.

## Il conto Sospeso al posto degli errori di convalida

Manager preferisce salvare un documento incompleto e segnalarlo, anziché rifiutarsi di salvarlo. Una riga senza conto, una scrittura contabile che non quadra o un movimento bancario importato e non categorizzato registrano l'importo non spiegato nel conto `Suspense`, che compare nella scheda `Summary` solo quando ha un saldo. Vedere [Il conto Sospeso](/accountants/suspense/).

## Contabilità per competenza, principio di cassa a richiesta

La contabilità è sempre tenuta per competenza. Il principio di cassa è un'opzione dei rendiconti (`Accounting method`) disponibile nei prospetti di bilancio e nei rendiconti fiscali, calcolata al momento rilevando ogni fattura in proporzione all'importo pagato. Un'unica contabilità fornisce entrambe le viste. Vedere [L'utile non è la cassa](/concepts/profit-vs-cash/).

## I pagamenti vengono abbinati automaticamente, salvo diversa indicazione

Un incasso registrato sul conto `Accounts receivable` per un cliente, senza alcuna fattura selezionata, viene applicato alle fatture di quel cliente a partire da quella con la scadenza più vicina. Lo stesso vale per i fornitori. Per decidere diversamente, selezionare una fattura sulla riga. Vedere [Incassare i pagamenti](/sales/getting-paid/).

## La valuta estera è rivalutata nei rendiconti, mai con una scrittura

I saldi in valuta estera (conti bancari, clienti, fornitori, dipendenti, conti speciali) vengono rideterminati all'ultimo tasso di cambio disponibile alla data del rendiconto o anteriore, ogni volta che un rendiconto viene elaborato. La differenza va nel conto `Foreign exchange gains (losses)`. Non si registra mai una scrittura di rivalutazione. Nel conto economico gli importi realizzati e non realizzati non sono separati; un rendiconto a parte fornisce la parte realizzata. Vedere [Utili e perdite su cambi](/currencies/gains-and-losses/).

## Inventario: permanente, con una fase di valorizzazione da eseguire

L'inventario è permanente. Gli acquisti vanno in dare del conto `Inventory on hand`. Le vendite registrano il costo del venduto alla data della fattura usando un costo unitario con data. Questi costi unitari non vengono aggiornati automaticamente: occorre eseguire `Inventory Cost Correction`, che calcola un costo medio ponderato mobile dallo storico delle transazioni e li aggiorna. Fino a quel momento, le vendite di un articolo privo di costo unitario registrano un costo pari a zero. Vedere [Valorizzazione dell'inventario](/inventory/costing/).

Le quantità sono seguite in due dimensioni, la proprietà e l'ubicazione fisica, così che la merce fatturata ma non consegnata resti visibile. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/).

## L'ammortamento si inserisce, non si pianifica

Non esiste un calcolo automatico dell'ammortamento. Un rendiconto di lavoro calcola gli importi con il metodo a quote decrescenti e può creare la registrazione; in tutti gli altri casi si inserisce direttamente l'importo. Vedere [Immobilizzazioni e ammortamento](/assets/fixed-assets/).

## I saldi iniziali non hanno data

I saldi iniziali si inseriscono in `Settings` → `Starting Balances`. Si collocano prima di ogni transazione datata e ciascuno ha come contropartita il conto `Retained earnings`, quindi non c'è alcuna scrittura di apertura da far quadrare. Crediti e debiti si riportano come singole fatture non pagate. Vedere [Saldi iniziali](/accountants/starting-balances/).

## Lavorare con i clienti

- Un cliente che usa l'edizione desktop può inviare un file di backup. Lo si importa, si lavora e gli si rimanda un backup. Solo una delle due parti alla volta deve inserire dati.
- Con l'edizione server o cloud, il cliente aggiunge il professionista come utente. Vedere [Utenti e permessi](/admin/users-and-permissions/).
- Le modifiche in blocco si fanno copiando un elenco in un foglio di calcolo, modificandolo e incollandolo di nuovo. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).

## Riferimento rapido

| Che cosa si vuole fare | Dove andare |
|---|---|
| Vedere il bilancio di verifica | `Reports` → `Trial Balance` |
| Vedere il libro mastro di un conto | Fare clic sul suo saldo in `Summary`, oppure `Reports` → `General Ledger Transactions` |
| Registrare una rettifica | `Journal Entries` |
| Vedere che cosa registra un documento | [Che cosa registra ogni transazione](/reference/postings/) |
| Bloccare un periodo | `Settings` → `Lock Date` |
| Vedere chi ha modificato che cosa | `History`, in alto a destra all'interno dell'azienda |
